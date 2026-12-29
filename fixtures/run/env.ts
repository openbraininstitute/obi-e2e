/**
 * Reads all settings the run takes from environment variables and `.env` files.
 *
 * The `.env` files are loaded here because Playwright runs its config through Bun in node mode,
 * where Bun loads none. Highest priority first: the real environment, `.env.<deployment>.local`,
 * `.env.local`, `.env.<deployment>`, `.env`.
 */

import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';

function parseEnvFile(file: string): Map<string, string> {
  const values = new Map<string, string>();
  if (!fs.existsSync(file)) return values;

  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    if (line.trimStart().startsWith('#')) continue;

    const match = /^\s*(?:export\s+)?([\w.-]+)\s*=\s*(.*)$/.exec(line);
    const key = match?.[1];
    const rawValue = match?.[2];
    if (key === undefined || rawValue === undefined) continue;

    const quoted = /^(['"])([\s\S]*)\1\s*$/.exec(rawValue.trim());
    values.set(key, quoted ? (quoted[2] ?? '') : (rawValue.split('#')[0] ?? '').trim());
  }

  return values;
}

/**
 * Returns the deployment a URL belongs to, or `undefined` when the URL is missing or invalid.
 *
 * Every host except the production one counts as staging.
 */
export function envOfUrl(url: string | undefined): 'staging' | 'production' | undefined {
  if (!url) return undefined;

  try {
    const host = new URL(url).hostname;
    return host === 'openbraininstitute.org' || host === 'www.openbraininstitute.org'
      ? 'production'
      : 'staging';
  } catch {
    return undefined;
  }
}

/** Environment variable that lists the keys loaded from a file, separated by commas. */
const INJECTED_KEYS = 'E2E_ENV_KEYS_FROM_FILES';

const read = (name: string) => parseEnvFile(path.resolve(process.cwd(), name));

/**
 * Copies the values of the `.env` files into `process.env`, without replacing exported variables.
 */
function loadEnvFiles(): void {
  const shared = read('.env');

  const declared = process.env.E2E_ENV ?? shared.get('E2E_ENV');
  const deployment =
    declared === 'staging' || declared === 'production'
      ? declared
      : (envOfUrl(process.env.E2E_BASE_URL ?? shared.get('E2E_BASE_URL')) ?? 'staging');

  const layers = [
    read(`.env.${deployment}.local`),
    read('.env.local'),
    read(`.env.${deployment}`),
    shared,
  ];

  // The keys that this process, or the process that started it, loaded from a file.
  //
  // A worker inherits these values from its parent and cannot tell them from exported variables, so
  // the parent passes the list on. Do not compare a value with the files instead: that drops an
  // exported variable that happens to equal a value in one of them.
  const injected = new Set((process.env[INJECTED_KEYS] ?? '').split(',').filter(Boolean));

  for (const [index, layer] of layers.entries()) {
    for (const [key, value] of layer) {
      if (layers.slice(0, index).some((higher) => higher.has(key))) continue;

      const current = process.env[key];
      if (current === undefined || current === '' || injected.has(key)) {
        process.env[key] = value;
        injected.add(key);
      }
    }
  }

  process.env[INJECTED_KEYS] = [...injected].join(',');
}

loadEnvFiles();

/** True when the run is on CI. */
export const isCI = Boolean(process.env.CI);

/** URL of the app under test, from `E2E_BASE_URL`. Defaults to staging. */
export const baseURL = process.env.E2E_BASE_URL || 'https://staging.openbraininstitute.org';

/** The deployments a run can test. */
export const DEPLOYMENT_ENVS = ['staging', 'production'] as const;
/** One of {@link DEPLOYMENT_ENVS}. */
export type DeploymentEnv = (typeof DEPLOYMENT_ENVS)[number];

/**
 * Returns the deployment this run tests: `E2E_ENV` when set, else the one `baseURL` belongs to.
 *
 * @throws When `E2E_ENV` is not a known deployment.
 */
export function deploymentEnv(): DeploymentEnv {
  const declared = process.env.E2E_ENV;
  if (declared) {
    if (!DEPLOYMENT_ENVS.includes(declared as DeploymentEnv)) {
      throw new Error(`E2E_ENV must be one of ${DEPLOYMENT_ENVS.join(', ')}, got "${declared}".`);
    }
    return declared as DeploymentEnv;
  }

  const host = new URL(baseURL).hostname;
  return host === 'openbraininstitute.org' || host === 'www.openbraininstitute.org'
    ? 'production'
    : 'staging';
}

/** Returns the base URL of the backend API for this deployment. */
export function cellApiUrl(): string {
  return deploymentEnv() === 'production'
    ? 'https://www.openbraininstitute.org/api'
    : 'https://staging.cell-a.openbraininstitute.org/api';
}

/** Returns the base URL of the virtual lab manager API, without a trailing slash. */
export function virtualLabApiUrl(): string {
  const url = process.env.VIRTUAL_LAB_API_URL ?? `${cellApiUrl()}/virtual-lab-manager`;
  return url.replace(/\/$/, '');
}

/** Id of this run. Workers read the same id from the environment. */
export const RUN_ID = process.env.E2E_RUN_ID ?? `${Date.now()}-${process.pid}`;

process.env.E2E_RUN_ID = RUN_ID;

/** Start time of this run, in ISO 8601 format. Workers read the same value. */
export const RUN_STARTED_AT = process.env.E2E_RUN_STARTED_AT ?? new Date().toISOString();
process.env.E2E_RUN_STARTED_AT = RUN_STARTED_AT;

/** Returns the commit of this repository the run uses, or `unknown` when git cannot tell. */
export function commit(): string {
  const fromCI = process.env.GITHUB_SHA;
  if (fromCI) return fromCI;

  const result = Bun.spawnSync(['git', 'rev-parse', 'HEAD']);
  return result.success ? result.stdout.toString().trim() : 'unknown';
}

/** Folder where this run keeps its sign-in files and its workspace file. */
export const RUN_DIR = path.resolve(process.cwd(), '.e2e-runs', RUN_ID);

/**
 * The test users: `primary` works in the lab `LAB_ID` names, `onboarding` signs up and owns nothing
 * at first.
 */
export const ROLES = ['primary', 'onboarding'] as const;
/** One of {@link ROLES}. */
export type Role = (typeof ROLES)[number];

const CREDENTIAL_VARS = {
  primary: ['E2E_TEST_USERNAME', 'E2E_TEST_PASSWORD'],
  onboarding: ['E2E_ONBOARDING_USERNAME', 'E2E_ONBOARDING_PASSWORD'],
} as const satisfies Record<Role, readonly [string, string]>;

/** Returns the path of the user's saved cookies, in Playwright's storage state format. */
export function authStatePath(role: Role): string {
  return path.join(RUN_DIR, 'auth', `${role}.json`);
}

/** Returns the path of the access token saved when the user signed in. */
export function tokenPath(role: Role): string {
  return path.join(RUN_DIR, 'auth', `${role}.token`);
}

/** Whether both the username and the password of this user are set. */
export function hasCredentials(role: Role): boolean {
  return CREDENTIAL_VARS[role].every((name) => Boolean(process.env[name]));
}

/**
 * Returns the username and password of a user.
 *
 * @throws When one of them is not set.
 */
export function credentials(role: Role): { username: string; password: string } {
  const [usernameVar, passwordVar] = CREDENTIAL_VARS[role];
  const missing = CREDENTIAL_VARS[role].filter((name) => !process.env[name]);
  if (missing.length > 0) {
    throw new Error(
      `Missing credentials for the ${role} user: ${missing.join(', ')}. ` +
        'Copy .env.local.example to .env.staging.local and fill it in, or set them as CI secrets.'
    );
  }

  return {
    username: process.env[usernameVar] as string,
    password: process.env[passwordVar] as string,
  };
}

/**
 * Credits moved into the project when CI sets no amount. The teardown returns what is not spent.
 *
 * The amount must cover the most expensive single launch: the service refuses a launch with a 403
 * when the project holds less than its estimated cost.
 */
const DEFAULT_CREDITS = { regular: 2_000, slow: 500 } as const;

/** The environment variable that overrides the default amount of each suite. */
const CREDITS_VARIABLE = {
  regular: 'E2E_PROJECT_CREDITS',
  slow: 'E2E_SLOW_PROJECT_CREDITS',
} as const;

type Suite = keyof typeof DEFAULT_CREDITS;

/**
 * Environment variable that passes the suite to the workers.
 *
 * Do not use `E2E_SUITE`: the workflows set it to name the suite's Teams badge, and the Teams
 * script imports this file, which would overwrite it.
 */
const SUITE_VARIABLE = 'E2E_CREDITS_SUITE';

/** Returns the suite the command line selects: `slow` for `--project=slow`, else `regular`. */
export function suiteOf(argv: readonly string[]): Suite {
  const selected = argv.flatMap((arg, index) =>
    arg === '--project' ? [argv[index + 1]] : [arg.split('--project=')[1]]
  );

  return selected.includes('slow') ? 'slow' : 'regular';
}

/**
 * Returns the suite of this process.
 *
 * Playwright starts workers without the command line, so a worker reads the variable instead.
 */
export function resolveSuite(argv: readonly string[], env: NodeJS.ProcessEnv): Suite {
  const told = env[SUITE_VARIABLE];
  return told === 'slow' || told === 'regular' ? told : suiteOf(argv);
}

/**
 * Returns the credits a suite needs.
 *
 * @param raw - The value of the suite's environment variable. Unset or empty means the default.
 * @throws When `raw` is not a positive number.
 */
export function creditsFor(suite: Suite, raw: string | undefined): number {
  if (!raw) return DEFAULT_CREDITS[suite];

  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`${CREDITS_VARIABLE[suite]} must be a positive number, got "${raw}".`);
  }
  return parsed;
}

/** The suite of this run: `slow` only with `--project=slow`. */
export const SUITE = resolveSuite(process.argv, process.env);

// The config loads this file before any worker starts, so the workers inherit the value.
process.env[SUITE_VARIABLE] = SUITE;

/** Name of the environment variable that sets the credits for this suite. */
export const PROJECT_CREDITS_VARIABLE = CREDITS_VARIABLE[SUITE];

/** Number of credits this run moves into its project. */
export const PROJECT_CREDITS = creditsFor(SUITE, process.env[PROJECT_CREDITS_VARIABLE]);

/** Returns the path of the file that holds the ids of this run's lab and project. */
export function workspacePath(): string {
  return path.join(RUN_DIR, 'workspace.json');
}

type RequiredVar = 'LAB_ID';

/**
 * Reads required environment variables.
 *
 * @throws When any is missing. The message names all missing ones.
 */
export function requireEnv<T extends RequiredVar>(...keys: T[]): Record<T, string> {
  const missing = keys.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}. ` +
        'Copy .env.local.example to .env.staging.local and fill it in, or set them as CI secrets.'
    );
  }

  return Object.fromEntries(keys.map((key) => [key, process.env[key] as string])) as Record<
    T,
    string
  >;
}

/**
 * Returns the ids of the lab and the project this run works in.
 *
 * @throws When the workspace setup has not created a project yet.
 */
export function testWorkspace(): { labId: string; projectId: string } {
  const labId = requireEnv('LAB_ID').LAB_ID;

  const file = workspacePath();
  if (!fs.existsSync(file)) {
    throw new Error(
      `This run has no project: ${file} was never written. The workspace setup ` +
        'creates one, so run through the suite rather than a spec on its own — ' +
        '`bun run test <spec>` still sets it up first.'
    );
  }

  const workspace = JSON.parse(fs.readFileSync(file, 'utf8')) as { projectId?: string };
  if (!workspace.projectId) throw new Error(`${file} names no project.`);

  return { labId, projectId: workspace.projectId };
}

/** Memory to allow for each worker, in GB. */
const MEMORY_PER_WORKER_GB = 1.5;

/**
 * Maximum number of workers against a deployment.
 *
 * Eight workers overloaded the staging database (91 % CPU) and made listing tests fail.
 */
const MAX_WORKERS = 4;

/**
 * Maximum number of workers against a local server.
 *
 * A Next.js dev server is one process that compiles each route on its first request. With four
 * workers, pages load about ten times slower and tests time out.
 */
const MAX_WORKERS_AGAINST_A_LOCAL_SERVER = 2;

function servedLocally(): boolean {
  const host = URL.canParse(baseURL) ? new URL(baseURL).hostname : '';
  return host === 'localhost' || host === '127.0.0.1' || host === '[::1]';
}

/**
 * Returns the number of workers a machine can run: one per core and per 1.5 GB of memory, at least
 * one, up to the maximum.
 */
export function workersFor(machine: {
  cpus: number;
  memoryGB: number;
  servedLocally?: boolean;
}): number {
  const byMemory = Math.floor(machine.memoryGB / MEMORY_PER_WORKER_GB);
  const ceiling = machine.servedLocally ? MAX_WORKERS_AGAINST_A_LOCAL_SERVER : MAX_WORKERS;
  return Math.max(1, Math.min(machine.cpus, byMemory, ceiling));
}

/**
 * Returns the number of workers for this run. `PLAYWRIGHT_WORKERS` overrides the calculated number.
 */
export function resolveWorkers(): number {
  const explicit = Number.parseInt(process.env.PLAYWRIGHT_WORKERS ?? '', 10);
  if (Number.isInteger(explicit) && explicit > 0) return explicit;

  return workersFor({
    cpus: os.availableParallelism?.() ?? os.cpus().length,
    memoryGB: os.totalmem() / 1024 ** 3,
    servedLocally: servedLocally(),
  });
}

type Devices = Record<string, object>;

/**
 * Returns the Playwright device settings for the browser in `PLAYWRIGHT_BROWSER`.
 *
 * The default is Chrome, where `PLAYWRIGHT_BROWSER_CHANNEL` can select a channel.
 */
export function resolveBrowser(devices: Devices) {
  const channel = process.env.PLAYWRIGHT_BROWSER_CHANNEL;

  switch (process.env.PLAYWRIGHT_BROWSER) {
    case 'firefox':
      return devices['Desktop Firefox'];
    case 'webkit':
      return devices['Desktop Safari'];
    default:
      return { ...devices['Desktop Chrome'], ...(channel ? { channel } : {}) };
  }
}
