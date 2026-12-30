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

/** One test that failed, or that passed only on a retry. */
export type Failure = {
  title: string;
  /** Top-level folder under `scenarios/`, used to group failures. */
  section: string;
  file: string;
  line: number;
  project: string;
  error: string;
  /** What the backend did at that time, when the page recorded something useful. */
  cause?: string;
  /** True when the test failed first, then passed on a retry. */
  flaky?: boolean;
};

/** A test that passed, with a campaign that took longer than expected. */
export type SlowRun = { title: string; file: string; note: string };

/**
 * Matches a recorded cause that is a deployment problem: a service that did not answer or answered
 * 5xx, a redeploy during the test, or a crashed tab.
 *
 * A failed task is not included, because that is the platform's own code failing.
 */
const BACKEND_CAUSE =
  /did not answer|had not answered|answered 5\d\d|redeployed|crashed|net::ERR_|ChunkLoadError|still waiting on the backend/;

/**
 * Matches a test error that is a deployment problem.
 *
 * Narrower than `BACKEND_CAUSE`: `clickUntil` also says "the page did not answer", but that means
 * the app ignored a click, which is an app problem. A campaign that the suite stopped following
 * has no result yet, so it counts as a backend problem.
 */
const BACKEND_ERROR = new RegExp(
  `net::ERR_|ChunkLoadError|crashed|still waiting on the backend|^Error: ${NOT_FINISHED}:`
);

/** Matches the cause of a failed task. Its text comes from the task log, so it can say anything. */
const TASK_FAILED = /^The task failed/;

/** Returns true when the backend or the deployment caused the failure, and not the app. */
export function isBackend(failure: Failure): boolean {
  const cause = failure.cause ?? '';
  return (
    (!TASK_FAILED.test(cause) && BACKEND_CAUSE.test(cause)) || BACKEND_ERROR.test(failure.error)
  );
}

/** Identifies a test across runs by project, file and title (with its `describe` titles). */
export function testId(failure: Pick<Failure, 'project' | 'file' | 'title'>): string {
  return `${failure.project} › ${failure.file} › ${failure.title}`;
}

/** Health of one backend service, as the health check recorded it. */
export type ServiceSummary = {
  key: string;
  label: string;
  version?: string;
  /** The day this version was released, as `2026-12-23`. */
  released?: string;
  status: 'healthy' | 'down' | 'skipped';
  problem?: string;
};

/** Test counts of one scenario folder. */
export type Feature = {
  name: string;
  section: string;
  passed: number;
  failed: number;
  flaky: number;
  skipped: number;
  durationMs: number;
};

/** Test counts of one top-level folder under `scenarios/`, with its features. */
export type Section = {
  name: string;
  passed: number;
  failed: number;
  flaky: number;
  skipped: number;
  durationMs: number;
  features: Feature[];
};

/** The result of one run, as written to `summary.json`. */
export type Summary = {
  passed: number;
  failed: number;
  flaky: number;
  skipped: number;
  durationMs: number;
  /** Uses E2E_ENVIRONMENT first, because the config reports a preview run as staging. */
  environment: string;
  baseUrl: string;
  browser: string;
  /** Name of the suite, `Regular` or `Slow`. teams-card.ts sets it; summary.json does not have it. */
  suite?: string;
  /** Commit of the tests that ran. On staging this is `release`, while GITHUB_SHA is `main`. */
  commit: string;
  runUrl: string;
  reportUrl: string;
  trigger: string;
  failures: Failure[];
  totalFailures: number;
  /**
   * Ids (`testId`) of all tests that failed because of the app. The next run uses this list to
   * find its new failures; `failures` holds only a few per section.
   *
   * Backend failures are left out. Otherwise a test that the app breaks later would be reported as
   * already failing.
   */
  failedIds?: string[];
  /** Ids of all tests that failed because of the backend (`isBackend`). */
  backendIds?: string[];
  /** Tests that passed with a slow campaign. Absent when there are none. */
  slowRuns?: SlowRun[];
  /** Test filter of a manual run. Such a run is not used for comparison: it ran only some tests. */
  grep?: string;
  services: ServiceSummary[];
  features: Feature[];
  credits?: CreditReport;
  /** True when the run wrote no report. The counts are then unknown, not zero. */
  noResults?: boolean;
};

const FAILED = new Set(['failed', 'timedOut', 'interrupted']);

// oxlint-disable-next-line no-control-regex -- matching the ANSI escape prefix is the point
const ANSI = /\u001B\[[0-9;]*m/g;

/** Returns the first line of an error message, without terminal colour codes. */
export function firstLine(message: string): string {
  return (message.replace(ANSI, '').split('\n')[0] ?? '').trim();
}

/** Matches a call log whose last line asks the page about an element. */
const UNANSWERED = /- waiting for element to be visible, enabled and stable\s*(?:\n\s*\n|$)/;

/**
 * Returns the error on one line, with what the test expected and what the page showed.
 *
 * The first line of a Playwright error has neither: every missing element reads
 * "expect(locator).toBeVisible() failed". An error with a message of its own is not changed.
 */
export function errorLine(message: string): string {
  const plain = message.replace(ANSI, '');
  const first = firstLine(plain);
  const find = (pattern: RegExp) => pattern.exec(plain)?.[1]?.trim();

  // The browser itself died: Playwright only says that it was closed.
  if (first.includes('has been closed') && plain.includes('Received signal')) {
    return 'The browser crashed';
  }

  if (first.startsWith('TimeoutError: ')) {
    const target = find(/^\s*- waiting for (.+)$/m);
    // The log ends on a question that the page never answered, so its main thread was blocked.
    const busy = !plain.includes('retrying') && UNANSWERED.test(plain);
    const [, action, ms] = /^TimeoutError: (\w+): Timeout (\d+)ms/.exec(first) ?? [];
    if (busy && target && action) {
      // Only the last part of a chained locator, which names the element.
      const element = target.slice(target.lastIndexOf('getBy'));
      return `The page was too busy to ${action} within ${Number(ms) / 1000} s: ${element}`;
    }
    return target ? `${first} Waiting for ${target}` : first;
  }
  if (!first.startsWith('Error: expect(')) return first;

  const locator = find(/^Locator:(.+)$/m);
  if (locator && plain.includes('element(s) not found')) return `Not on the page: ${locator}`;

  const expected = find(/^Expected[^:\n]*:(.+)$/m);
  const received = find(/^Received[^:\n]*:(.+)$/m);
  if (!expected || !received) return locator ? `${first}: ${locator}` : first;
  return `Expected ${expected}, got ${received}${locator ? `: ${locator}` : ''}`;
}

/** Formats a duration in milliseconds as `45s` or `3m 20s`. */
export function formatDuration(ms: number): string {
  // Round before splitting into minutes, so the result is never "1m 60s".
  const total = Math.round(ms / 1000);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  if (minutes <= 0) return `${seconds}s`;
  return `${minutes}m ${seconds}s`;
}

/**
 * Describes what started the run.
 *
 * Reads E2E_EVENT first: e2e.yml starts the slow suite by a dispatch, so the slow suite's own event
 * is always `workflow_dispatch`. E2E_EVENT holds the event that started the whole run.
 */
export function detectTrigger(
  eventName = process.env.E2E_EVENT || process.env.GITHUB_EVENT_NAME,
  release = process.env.E2E_RELEASE
): string {
  switch (eventName) {
    case 'schedule':
      return 'Scheduled';
    case 'workflow_dispatch':
      // A run restarted on a new build has a version. A run started by hand does not.
      return release?.trim() ? 'Release' : 'Manual';
    case 'push':
      return 'On deploy';
    case 'repository_dispatch':
      // A core-web-app release has a tag. Other dispatches have none.
      return release?.trim() ? 'Release' : 'PR preview';
    case 'pull_request':
      return 'Pull request';
    default:
      return eventName || 'Local';
  }
}

type Counts = { passed: number; failed: number; flaky: number; skipped: number };

/** Returns the overall status of a group of tests. One failed test makes the group failed. */
export function featureStatus(counts: Counts): 'passed' | 'failed' | 'flaky' | 'skipped' {
  if (counts.failed > 0) return 'failed';
  if (counts.flaky > 0) return 'flaky';
  if (counts.passed === 0 && counts.skipped > 0) return 'skipped';
  return 'passed';
}

/** Returns the share of tests that passed at the first try, as `97%`, or `—` when none ran. */
export function passRate(counts: { passed: number; failed: number; flaky: number }): string {
  const total = counts.passed + counts.failed + counts.flaky;
  if (total === 0) return '—';
  return `${Math.round((counts.passed / total) * 100)}%`;
}

/** Groups features by section and adds up their counts. */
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
 * Returns the page problems attached to a failed attempt, one per line.
 *
 * Playwright's JSON reporter encodes attachments as base64. Plain text is returned unchanged.
 */
export function pageProblemLines(result: Result | undefined): string[] {
  const body = result?.attachments?.find((attachment) => attachment.name === PAGE_PROBLEMS)?.body;
  if (!body) return [];
  const text = /^[A-Za-z0-9+/=\s]+$/.test(body)
    ? Buffer.from(body, 'base64').toString('utf8')
    : body;
  return text.split('\n').filter(Boolean);
}

/** Collects every test with a failed attempt, including tests that passed on a retry. */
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
          error: errorLine(failed.at(-1)?.error?.message ?? 'No error message'),
          ...(cause ? { cause } : {}),
          ...(testCase.status === 'flaky' ? { flaky: true } : {}),
        });
      }
    }

    failures.push(...collectFailures(suite.suites, trail));
  }

  return failures;
}

/** Collects every test that passed with a slow campaign. */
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

/** Returns one entry per scenario folder, with its test counts. */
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

/** Returns the URL of the GitHub Actions run, or an empty string outside GitHub Actions. */
export function runUrl(env: NodeJS.ProcessEnv = process.env): string {
  return env.GITHUB_SERVER_URL && env.GITHUB_REPOSITORY && env.GITHUB_RUN_ID
    ? `${env.GITHUB_SERVER_URL}/${env.GITHUB_REPOSITORY}/actions/runs/${env.GITHUB_RUN_ID}`
    : '';
}

/** Maximum number of failures listed per section. The others are only counted. */
export const FAILURES_PER_SECTION = 5;

/**
 * Keeps the first `max` failures of each section.
 *
 * The limit is per section, so one broken section cannot hide the failures of another.
 */
export function capPerSection(failures: Failure[], max = FAILURES_PER_SECTION): Failure[] {
  const seen = new Map<string, number>();

  return failures.filter((failure) => {
    const count = seen.get(failure.section) ?? 0;
    seen.set(failure.section, count + 1);
    return count < max;
  });
}

/** Builds the summary of a run from Playwright's report and the environment. */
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

/** A project with this many credits or fewer counts as out of credits. */
const EXHAUSTED = 1;

/** Returns the credit warning for the summary, or null when there is nothing to report. */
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

/** A run with no report gets a warning icon, because its result is unknown. */
function headingIcon(summary: Summary): string {
  if (summary.noResults) return '⚠️';
  return summary.failed > 0 ? '❌' : '✅';
}

/** Renders the summary as Markdown, for `summary.md` and the GitHub job summary. */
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

/** Reads the credit report of the run, or returns undefined when there is none. */
export async function loadCredits(outDir: string): Promise<CreditReport | undefined> {
  const file = Bun.file(`${outDir}/credits.json`);
  if (!(await file.exists())) return undefined;
  return (await file.json()) as CreditReport;
}

/** Reads the service health of the run, or returns an empty list when there is none. */
export async function loadServices(outDir: string): Promise<ServiceSummary[]> {
  const file = Bun.file(`${outDir}/services.json`);
  if (!(await file.exists())) return [];
  const parsed = (await file.json()) as { services?: ServiceSummary[] };
  return parsed.services ?? [];
}

const RUNS_DIR = path.dirname(RUN_DIR);

/** Exits 1 when the report is older than the last run on this machine. */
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
 * Writes a summary that says the run produced no report.
 *
 * CI runs this script with `if: always()`, so there may be no report: the test step was skipped or
 * the job was killed. The script then exits 0, so the step that really failed stays visible as the
 * cause. The summary has the normal shape, so the steps that read it need no special case.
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
