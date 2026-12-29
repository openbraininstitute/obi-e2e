/**
 * Types and loaders for the files that CI publishes beside the page.
 *
 *   runs.json                     names of all run folders, newest first
 *   runs/<folder>/summary.json    summary of one run
 *   runs/<folder>/report/         its Playwright report, with the scenarios of failed tests
 *   runs/<folder>/slow/           the same two for the slow suite of that run
 *
 * See gh-web/README.md for how long each file is kept and what else is published.
 */

/** Health of a backend service. */

export type ServiceStatus = 'healthy' | 'down' | 'skipped';

/** Health and version of one backend service. */
export type ServiceSummary = {
  key: string;
  label: string;
  version?: string;
  status: ServiceStatus;
  problem?: string;
};

/** One failed test. */
export type Failure = {
  title: string;
  file: string;
  line: number;
  project: string;
  error: string;
  /** What the backend did at that time, when the run recorded something useful. */
  cause?: string;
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

/** Credits of the project that the run created. */
export type CreditReport = {
  labBalance?: number;
  required: number;
  assigned?: number;
  projectId?: string;
  remaining?: number;
  spent?: number;
  reversed?: 'ok' | 'failed' | 'nothing to return';
  returned?: number;
  removed?: 'ok' | 'failed';
  problem?: string;
};

/** The parts of `summary.json` that the page uses. */
export type Summary = {
  passed: number;
  failed: number;
  flaky: number;
  skipped: number;
  durationMs: number;
  environment: string;
  baseUrl: string;
  browser: string;
  commit: string;
  runUrl: string;
  reportUrl: string;
  trigger: string;
  failures: Failure[];
  totalFailures: number;
  services: ServiceSummary[];
  features: Feature[];
  /** Tests that passed with a campaign that took longer than expected. */
  slowRuns?: { title: string; note: string }[];
  credits?: CreditReport;
  /** True when the run wrote no report. The counts are then unknown, not zero. */
  noResults?: boolean;
};

/** Fetches JSON, or returns null when the file is missing or the request fails. */
async function json<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(path);
    return response.ok ? ((await response.json()) as T) : null;
  } catch {
    return null;
  }
}

/**
 * One of the two suites of a run.
 *
 * They run in separate workflows and finish at different times, so the slow one is often missing.
 * The loaders below then return null or an empty index.
 */
export type Suite = 'regular' | 'slow';

/** Returns the folder of a suite inside its run folder. */
export const suitePath = (run: string, suite: Suite) =>
  suite === 'slow' ? `runs/${run}/slow` : `runs/${run}`;

/** Returns the folder of the Playwright report of a suite. */
export const reportPath = (run: string, suite: Suite) => `${suitePath(run, suite)}/report`;

/** Loads the names of all run folders, newest first. */
export const loadRuns = () => json<string[]>('runs.json').then((r) => r ?? []);

/** Loads the summary of a suite, or null when it was not published. */
export const loadSummary = (run: string, suite: Suite = 'regular') =>
  json<Summary>(`${suitePath(run, suite)}/summary.json`);

/** Loads the index that maps each failed spec to its scenario file. */
export const loadScenarioIndex = (run: string, suite: Suite = 'regular') =>
  json<Record<string, string>>(`${reportPath(run, suite)}/scenarios.json`).then(
    (index) => index ?? {}
  );

/** Loads the Markdown of a scenario, or null when it was not published. */
export async function loadScenario(
  run: string,
  scenarioPath: string,
  suite: Suite = 'regular'
): Promise<string | null> {
  try {
    const response = await fetch(`${reportPath(run, suite)}/${scenarioPath}`);
    return response.ok ? await response.text() : null;
  } catch {
    return null;
  }
}

/** Returns the share of tests that passed at the first try, from 0 to 1. Ignores skipped tests. */
export function passRate(counts: { passed: number; failed: number; flaky: number }): number {
  const ran = counts.passed + counts.failed + counts.flaky;
  return ran === 0 ? 0 : counts.passed / ran;
}

/** Formats a share from 0 to 1 as a percentage. */
export const percent = new Intl.NumberFormat(undefined, {
  style: 'percent',
  maximumFractionDigits: 1,
});

/** Formats milliseconds as `45s` or `3m 20s`. */
export function duration(ms: number): string {
  // Round before splitting into minutes, so the result is never "1m 60s".
  const total = Math.round(ms / 1000);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return minutes === 0 ? `${seconds}s` : `${minutes}m ${seconds}s`;
}

/** Returns the day of a run, as `2026-09-18`: the first ten characters of its folder name. */
export const runDay = (run: string) => run.slice(0, 10);

/** Returns the time of a run in UTC, as `07:04`, or `—` when the folder name has no time. */
export const runTime = (run: string) => (run.split('-')[3] ?? '').replace('h', ':') || '—';

/** Returns the environment of a run. Old folder names have none, and those runs were on staging. */
export const runEnvironment = (run: string) => run.split('-')[4] ?? 'staging';

/** Formats a date such as `2026-09-17` as day and month, for example "17 Sep". */
export function shortDate(date: string): string {
  const parsed = new Date(`${date}T00:00:00Z`);
  return Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString(undefined, { day: 'numeric', month: 'short', timeZone: 'UTC' });
}
