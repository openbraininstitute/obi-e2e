#!/usr/bin/env bun

/**
 * Turns Playwright's results.json into summary.md and summary.json.
 *
 * Usage: bun scripts/ci/summarize-results.ts <results.json> [outDir]
 */

import * as fs from 'node:fs';
import * as path from 'node:path';

import type { CreditReport } from '@fixtures/run/credit-report';
import { baseURL, deploymentEnv, RUN_DIR } from '@fixtures/run/env';
import { causeOf, PAGE_PROBLEMS } from '@fixtures/run/page-problems';
import { NOT_FINISHED, SLOW_RUN } from '@fixtures/run/verdicts';

type Attachment = { name?: string; body?: string };
type Result = {
  status?: string;
  duration?: number;
  error?: { message?: string };
  attachments?: Attachment[];
};
type Annotation = { type?: string; description?: string };
type TestCase = {
  status?: string;
  projectName?: string;
  annotations?: Annotation[];
  results?: Result[];
};
type Spec = { title?: string; file?: string; line?: number; tests?: TestCase[] };
type Suite = { title?: string; file?: string; specs?: Spec[]; suites?: Suite[] };
type Report = {
  suites?: Suite[];
  stats?: Record<string, number>;
  config?: { metadata?: { environment?: string; baseUrl?: string; runId?: string } };
};

export type Failure = {
  title: string;
  /** The scenario folder's parent, so a failure can be shown under its section. */
  section: string;
  file: string;
  line: number;
  project: string;
  error: string;
  /** What the backend did meanwhile, when the page recorded something telling. */
  cause?: string;
  /** Failed, then passed on a retry. */
  flaky?: boolean;
};

/** A test that passed on a campaign that took longer than expected. */
export type SlowRun = { title: string; file: string; note: string };

/**
 * A failure of the deployment, read from what the page recorded: a service that
 * did not answer or answered 5xx, a redeploy during the test, a crashed tab. A
 * failed task stays out, because it is the platform's own code failing.
 */
const BACKEND_CAUSE =
  /did not answer|had not answered|answered 5\d\d|redeployed|crashed|net::ERR_|ChunkLoadError|still waiting on the backend/;

/**
 * The same, read from the test's own error. Narrower: `clickUntil` says "the
 * page did not answer" about a click the app ignored, which is the app's fault.
 * A campaign the suite stopped following has no result yet, so it blames nobody
 * in the app.
 */
const BACKEND_ERROR = new RegExp(
  `net::ERR_|ChunkLoadError|crashed|still waiting on the backend|^Error: ${NOT_FINISHED}:`
);

/** A task's own error (`causeOf`'s "The task failed: …") is free text from its log. */
const TASK_FAILED = /^The task failed/;

export function isBackend(failure: Failure): boolean {
  const cause = failure.cause ?? '';
  return (
    (!TASK_FAILED.test(cause) && BACKEND_CAUSE.test(cause)) || BACKEND_ERROR.test(failure.error)
  );
}

/** One test across runs: the same file, describe trail and project. */
export function testId(failure: Pick<Failure, 'project' | 'file' | 'title'>): string {
  return `${failure.project} › ${failure.file} › ${failure.title}`;
}

export type ServiceSummary = {
  key: string;
  label: string;
  version?: string;
  status: 'healthy' | 'down' | 'skipped';
  problem?: string;
};

export type Feature = {
  name: string;
  section: string;
  passed: number;
  failed: number;
  flaky: number;
  skipped: number;
  durationMs: number;
};

export type Section = {
  name: string;
  passed: number;
  failed: number;
  flaky: number;
  skipped: number;
  durationMs: number;
  features: Feature[];
};

export type Summary = {
  passed: number;
  failed: number;
  flaky: number;
  skipped: number;
  durationMs: number;
  /** The run's own label wins: the config only knows staging or production, so a preview run would be filed as staging. */
  environment: string;
  baseUrl: string;
  browser: string;
  /** The tests that ran: staging checks out `release`, while GITHUB_SHA is `main`. */
  commit: string;
  runUrl: string;
  reportUrl: string;
  trigger: string;
  failures: Failure[];
  totalFailures: number;
  /**
   * Every test that ended red for the app's own reasons, uncapped, as `testId`:
   * `failures` keeps only a few per section, too few to tell the next run which
   * of its failures are new. A test that failed because the backend was down
   * stays out, so the next run does not call the same test, broken by the app,
   * "known".
   */
  failedIds?: string[];
  /** Every test that ended red because of the backend (`isBackend`), uncapped. */
  backendIds?: string[];
  /** Tests that passed on a slow campaign. Absent when there are none. */
  slowRuns?: SlowRun[];
  /** The test filter of a manual run; a run that ran only some tests is no baseline. */
  grep?: string;
  services: ServiceSummary[];
  features: Feature[];
  credits?: CreditReport;
  /** No report was written at all, so the zeros below mean "unknown", not "passed". */
  noResults?: boolean;
};

const FAILED = new Set(['failed', 'timedOut', 'interrupted']);

// oxlint-disable-next-line no-control-regex -- matching the ANSI escape prefix is the point
const ANSI = /\u001B\[[0-9;]*m/g;

export function firstLine(message: string): string {
  return (message.replace(ANSI, '').split('\n')[0] ?? '').trim();
}

export function formatDuration(ms: number): string {
  // Round before splitting into minutes, so the result is never "1m 60s".
  const total = Math.round(ms / 1000);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  if (minutes <= 0) return `${seconds}s`;
  return `${minutes}m ${seconds}s`;
}

/**
 * `E2E_EVENT` first: the slow suite is started by a dispatch from `e2e.yml`, so
 * its own event name is always `workflow_dispatch`, and the regular suite hands
 * over what really started the run.
 */
export function detectTrigger(
  eventName = process.env.E2E_EVENT || process.env.GITHUB_EVENT_NAME,
  release = process.env.E2E_RELEASE
): string {
  switch (eventName) {
    case 'schedule':
      return 'Scheduled';
    case 'workflow_dispatch':
      // A run restarted on a new build carries its version; one started by hand does not.
      return release?.trim() ? 'Release' : 'Manual';
    case 'push':
      return 'On deploy';
    case 'repository_dispatch':
      // Two repositories fire this one event name. A core-web-app release
      // carries its tag; the preview bridge carries a pull request instead.
      return release?.trim() ? 'Release' : 'PR preview';
    case 'pull_request':
      return 'Pull request';
    default:
      return eventName || 'Local';
  }
}

type Counts = { passed: number; failed: number; flaky: number; skipped: number };

export function featureStatus(counts: Counts): 'passed' | 'failed' | 'flaky' | 'skipped' {
  if (counts.failed > 0) return 'failed';
  if (counts.flaky > 0) return 'flaky';
  if (counts.passed === 0 && counts.skipped > 0) return 'skipped';
  return 'passed';
}

export function passRate(counts: { passed: number; failed: number; flaky: number }): string {
  const total = counts.passed + counts.failed + counts.flaky;
  if (total === 0) return '—';
  return `${Math.round((counts.passed / total) * 100)}%`;
}

export function collectSections(features: Feature[]): Section[] {
  const sections = new Map<string, Section>();

  for (const feature of features) {
    const section = sections.get(feature.section) ?? {
      name: feature.section,
      passed: 0,
      failed: 0,
      flaky: 0,
      skipped: 0,
      durationMs: 0,
      features: [],
    };

    section.passed += feature.passed;
    section.failed += feature.failed;
    section.flaky += feature.flaky;
    section.skipped += feature.skipped;
    section.durationMs += feature.durationMs;
    section.features.push(feature);
    sections.set(feature.section, section);
  }

  return [...sections.values()].toSorted((left, right) => left.name.localeCompare(right.name));
}

/**
 * What the page recorded under a failed attempt, line by line.
 *
 * The JSON reporter writes an attachment's body as base64; a body that is
 * already text is taken as it is.
 */
export function pageProblemLines(result: Result | undefined): string[] {
  const body = result?.attachments?.find((attachment) => attachment.name === PAGE_PROBLEMS)?.body;
  if (!body) return [];
  const text = /^[A-Za-z0-9+/=\s]+$/.test(body)
    ? Buffer.from(body, 'base64').toString('utf8')
    : body;
  return text.split('\n').filter(Boolean);
}

export function collectFailures(suites: Suite[] = [], parents: string[] = []): Failure[] {
  const failures: Failure[] = [];

  for (const suite of suites) {
    const trail = [...parents, suite.title].filter(Boolean) as string[];

    for (const spec of suite.specs ?? []) {
      for (const testCase of spec.tests ?? []) {
        const failed = (testCase.results ?? []).filter((r) => FAILED.has(r.status ?? ''));
        if (testCase.status !== 'unexpected' && failed.length === 0) continue;

        const cause = causeOf(pageProblemLines(failed.at(-1)));
        failures.push({
          title: [...trail, spec.title].filter(Boolean).join(' › '),
          section: scenarioFromFile(spec.file ?? suite.file ?? '')?.section ?? '',
          file: spec.file ?? 'unknown',
          line: spec.line ?? 0,
          project: testCase.projectName ?? '',
          error: firstLine(failed.at(-1)?.error?.message ?? 'No error message'),
          ...(cause ? { cause } : {}),
          ...(testCase.status === 'flaky' ? { flaky: true } : {}),
        });
      }
    }

    failures.push(...collectFailures(suite.suites, trail));
  }

  return failures;
}

/** Every test that passed with a slow campaign behind it. */
export function collectSlowRuns(suites: Suite[] = [], parents: string[] = []): SlowRun[] {
  return suites.flatMap((suite) => {
    const trail = [...parents, suite.title].filter(Boolean) as string[];
    const own = (suite.specs ?? []).flatMap((spec) =>
      (spec.tests ?? []).flatMap((testCase) => {
        if (testCase.status !== 'expected') return [];
        const notes = (testCase.annotations ?? [])
          .filter((annotation) => annotation.type === SLOW_RUN)
          .map((annotation) => annotation.description ?? '');
        if (notes.length === 0) return [];
        return {
          title: [...trail, spec.title].filter(Boolean).join(' › '),
          file: spec.file ?? 'unknown',
          note: [...new Set(notes)].join('; '),
        };
      })
    );
    return [...own, ...collectSlowRuns(suite.suites, trail)];
  });
}

function isFilename(title: string | undefined): boolean {
  return Boolean(title?.match(/\.(spec|test|setup)\.[cm]?[jt]sx?$/));
}

function scenarioFromFile(file: string): { section: string; folder: string } | undefined {
  const normalized = file.replaceAll('\\', '/');
  if (/(^|\/)setup\//.test(normalized)) return undefined;
  const match = normalized.match(/scenarios\/([^/]+)\/([^/]+)/);
  if (!match) return undefined;
  return { section: match[1] ?? '', folder: match[2] ?? '' };
}

function describeName(parents: string[], folder: string): string {
  for (let index = parents.length - 1; index >= 0; index -= 1) {
    const title = parents[index];
    if (title && !isFilename(title)) return title;
  }
  return folder.replaceAll('-', ' ');
}

function countTest(testCase: TestCase, feature: Feature): void {
  const last = testCase.results?.at(-1);
  feature.durationMs += last?.duration ?? 0;

  switch (testCase.status) {
    case 'unexpected':
      feature.failed += 1;
      break;
    case 'flaky':
      feature.flaky += 1;
      break;
    case 'skipped':
      feature.skipped += 1;
      break;
    default:
      if (last?.status === 'skipped') feature.skipped += 1;
      else feature.passed += 1;
  }
}

/** One row per scenario folder, with its test counts. */
export function collectFeatures(suites: Suite[] = [], parents: string[] = []): Feature[] {
  const features = new Map<string, Feature>();

  const walk = (nodes: Suite[] = [], trail: string[] = []): void => {
    for (const suite of nodes) {
      const next = [...trail, suite.title].filter(Boolean) as string[];

      for (const spec of suite.specs ?? []) {
        const scenario = scenarioFromFile(spec.file ?? suite.file ?? '');
        if (!scenario) continue;

        const key = `${scenario.section}/${scenario.folder}`;
        const feature = features.get(key) ?? {
          name: describeName(next, scenario.folder),
          section: scenario.section,
          passed: 0,
          failed: 0,
          flaky: 0,
          skipped: 0,
          durationMs: 0,
        };

        for (const testCase of spec.tests ?? []) countTest(testCase, feature);
        features.set(key, feature);
      }

      walk(suite.suites, next);
    }
  };

  walk(suites, parents);
  return [...features.values()].toSorted((left, right) =>
    `${left.section}/${left.name}`.localeCompare(`${right.section}/${right.name}`)
  );
}

/** The GitHub Actions run, when there is one. */
export function runUrl(env: NodeJS.ProcessEnv = process.env): string {
  return env.GITHUB_SERVER_URL && env.GITHUB_REPOSITORY && env.GITHUB_RUN_ID
    ? `${env.GITHUB_SERVER_URL}/${env.GITHUB_REPOSITORY}/actions/runs/${env.GITHUB_RUN_ID}`
    : '';
}

/** How many failures a section shows before it only counts the rest. */
export const FAILURES_PER_SECTION = 5;

/**
 * The first few failures of each section, rather than the first few of the run.
 *
 * One broken section used to fill the whole list and hide that a second one was
 * failing too. The counts beside each section still say how many there were.
 */
export function capPerSection(failures: Failure[], max = FAILURES_PER_SECTION): Failure[] {
  const seen = new Map<string, number>();

  return failures.filter((failure) => {
    const count = seen.get(failure.section) ?? 0;
    seen.set(failure.section, count + 1);
    return count < max;
  });
}

export function buildSummary(
  report: Report,
  services: ServiceSummary[] = [],
  env: NodeJS.ProcessEnv = process.env,
  credits?: CreditReport
): Summary {
  const failures = collectFailures(report.suites);
  const slowRuns = collectSlowRuns(report.suites);
  const stats = report.stats ?? {};

  return {
    passed: stats.expected ?? 0,
    failed: stats.unexpected ?? 0,
    flaky: stats.flaky ?? 0,
    skipped: stats.skipped ?? 0,
    durationMs: Math.round(stats.duration ?? 0),
    environment: env.E2E_ENVIRONMENT || report.config?.metadata?.environment || deploymentEnv(),
    baseUrl: report.config?.metadata?.baseUrl ?? env.E2E_BASE_URL ?? baseURL,
    browser: env.PLAYWRIGHT_BROWSER ?? 'chromium',
    commit: env.E2E_COMMIT || env.GITHUB_SHA || '',
    runUrl: runUrl(env),
    reportUrl: env.E2E_REPORT_URL ?? '',
    trigger: detectTrigger(env.E2E_EVENT || env.GITHUB_EVENT_NAME),
    failures: capPerSection(failures),
    totalFailures: failures.length,
    failedIds: failures.filter((failure) => !failure.flaky && !isBackend(failure)).map(testId),
    backendIds: failures.filter((failure) => !failure.flaky && isBackend(failure)).map(testId),
    ...(slowRuns.length > 0 ? { slowRuns } : {}),
    ...(env.E2E_GREP ? { grep: env.E2E_GREP } : {}),
    services,
    features: collectFeatures(report.suites),
    ...(credits ? { credits } : {}),
  };
}

const EXHAUSTED = 1;

/** The credit line for the summary, when there is something to say. */
export function creditNotice(credits: CreditReport | undefined, failed: number): string | null {
  if (!credits) return null;
  if (credits.problem) return credits.problem;

  if (failed > 0 && credits.remaining !== undefined && credits.remaining <= EXHAUSTED) {
    return (
      `The project ran out of credits: it was given ${credits.assigned ?? credits.required} and ` +
      `finished with ${credits.remaining}. Tests that needed to launch something would have ` +
      `failed for that reason. Raise ${credits.variable ?? 'E2E_PROJECT_CREDITS'}.`
    );
  }

  if (credits.removed === 'failed') {
    return (
      `Project ${credits.projectId ?? 'this run created'} could not be deleted. It counts ` +
      "against the lab's forty until someone removes it."
    );
  }

  return null;
}

/** A run that produced no report has not passed; it has not reported. */
function headingIcon(summary: Summary): string {
  if (summary.noResults) return '⚠️';
  return summary.failed > 0 ? '❌' : '✅';
}

export function renderMarkdown(summary: Summary): string {
  const lines = [
    `## ${headingIcon(summary)} E2E — ${summary.environment}`,
    '',
    `| Passed | Failed | Flaky | Skipped | Pass rate | Duration |`,
    `| --- | --- | --- | --- | --- | --- |`,
    `| ${summary.passed} | ${summary.failed} | ${summary.flaky} | ${summary.skipped} | ${passRate(summary)} | ${formatDuration(summary.durationMs)} |`,
  ];

  const notice = creditNotice(summary.credits, summary.failed);
  if (notice) lines.push('', `> **Credits** — ${notice}`);

  if (summary.credits?.assigned !== undefined) {
    const { assigned, spent, remaining } = summary.credits;
    lines.push(
      '',
      `### Credits`,
      '',
      `| Assigned | Spent | Left |`,
      `| --- | --- | --- |`,
      `| ${assigned} | ${spent ?? '—'} | ${remaining ?? '—'} |`
    );
  }

  if (summary.reportUrl) {
    lines.push('', `[Download the full Playwright report](${summary.reportUrl})`);
  }

  if (summary.services.length > 0) {
    lines.push(
      '',
      `### Services`,
      '',
      `| Service | Version | Status | Note |`,
      `| --- | --- | --- | --- |`
    );
    for (const endpoint of summary.services) {
      lines.push(
        `| ${endpoint.label} | ${endpoint.version ?? '—'} | ${endpoint.status} | ${endpoint.problem ?? ''} |`
      );
    }
  }

  if (summary.features.length > 0) {
    lines.push('', `### Features`);

    for (const section of collectSections(summary.features)) {
      lines.push(
        '',
        '<details>',
        `<summary><b>${section.name}</b> — ${featureStatus(section)} · ${passRate(section)} · ${formatDuration(section.durationMs)}</summary>`,
        '',
        `| Feature | Status | Pass rate | Duration |`,
        `| --- | --- | --- | --- |`
      );
      for (const feature of section.features) {
        lines.push(
          `| ${feature.name} | ${featureStatus(feature)} | ${passRate(feature)} | ${formatDuration(feature.durationMs)} |`
        );
      }
      lines.push('', '</details>');
    }
  }

  if (summary.totalFailures > 0) {
    lines.push('', `### Failing tests (${summary.totalFailures})`, '');
    for (const failure of summary.failures) {
      lines.push(
        `- **${failure.title}** — \`${failure.file}:${failure.line}\``,
        ...(failure.cause ? [`  > **Likely cause:** ${failure.cause}`] : []),
        `  > ${failure.error}`
      );
    }
    const hidden = summary.totalFailures - summary.failures.length;
    if (hidden > 0) {
      lines.push('', `…and ${hidden} more. See the HTML report.`);
    }
  }

  if (summary.slowRuns) {
    lines.push('', `### Passed, but slow (${summary.slowRuns.length})`, '');
    for (const run of summary.slowRuns) lines.push(`- **${run.title}** — ${run.note}`);
  }

  return lines.join('\n');
}

export async function loadCredits(outDir: string): Promise<CreditReport | undefined> {
  const file = Bun.file(`${outDir}/credits.json`);
  if (!(await file.exists())) return undefined;
  return (await file.json()) as CreditReport;
}

export async function loadServices(outDir: string): Promise<ServiceSummary[]> {
  const file = Bun.file(`${outDir}/services.json`);
  if (!(await file.exists())) return [];
  const parsed = (await file.json()) as { services?: ServiceSummary[] };
  return parsed.services ?? [];
}

const RUNS_DIR = path.dirname(RUN_DIR);

/** Stops when the report is older than the last run on this machine. */
function refuseIfStale(report: Report): void {
  const reported = report.config?.metadata?.runId;
  if (!reported || !fs.existsSync(RUNS_DIR)) return;

  const runs = fs
    .readdirSync(RUNS_DIR)
    .filter((name) => /^\d+-\d+$/.test(name))
    .toSorted(
      (left, right) =>
        fs.statSync(path.join(RUNS_DIR, right)).mtimeMs -
        fs.statSync(path.join(RUNS_DIR, left)).mtimeMs
    );

  const newest = runs[0];
  if (!newest || newest === reported) return;

  console.error(
    `This report is from run ${reported}, but the last run on this machine was ${newest}.\n` +
      'Nothing was summarised. A run started with `--reporter=line` writes no JSON report, ' +
      'because the flag replaces the reporters the config sets instead of adding to them. ' +
      'Run without it, or pass `--reporter=line,json,html`.'
  );
  process.exit(1);
}

/**
 * Says so when there is no report to summarise, rather than crashing on top of
 * whatever went wrong.
 *
 * The step runs with `if: always()`, so it also runs when the run never got
 * that far — a skipped test step, a killed job, a Playwright that gave up
 * before its reporters. An unhandled ENOENT here then became the loudest error
 * in the log and buried the failure that actually mattered. Exits clean: the
 * step that failed upstream is what should fail the job.
 *
 * The summary itself is a real one built from an empty report, so the card and
 * job-summary steps that read it need no special case.
 */
async function reportNothingRan(inputPath: string, outDir: string): Promise<void> {
  const summary: Summary = {
    ...buildSummary({} as Report, await loadServices(outDir), process.env),
    noResults: true,
  };
  const note =
    `\n> No results: \`${inputPath}\` was never written. Playwright writes it when a run ` +
    'finishes, so the run did not get that far — look at the step that failed before this one.\n';
  const markdown = `${renderMarkdown(summary)}\n${note}`;

  await Bun.write(`${outDir}/summary.md`, `${markdown}\n`);
  await Bun.write(`${outDir}/summary.json`, `${JSON.stringify(summary, null, 2)}\n`);

  console.error(markdown);
}

async function main(): Promise<void> {
  const [inputPath, outDir = 'test-results'] = Bun.argv.slice(2);
  if (!inputPath) {
    console.error('usage: bun scripts/ci/summarize-results.ts <results.json> [outDir]');
    process.exit(2);
  }

  if (!(await Bun.file(inputPath).exists())) {
    await reportNothingRan(inputPath, outDir);
    return;
  }

  const report = (await Bun.file(inputPath).json()) as Report;
  refuseIfStale(report);

  const summary = buildSummary(
    report,
    await loadServices(outDir),
    process.env,
    await loadCredits(outDir)
  );
  const markdown = renderMarkdown(summary);

  await Bun.write(`${outDir}/summary.md`, `${markdown}\n`);
  await Bun.write(`${outDir}/summary.json`, `${JSON.stringify(summary, null, 2)}\n`);

  console.log(markdown);
}

if (import.meta.main) {
  await main();
}
