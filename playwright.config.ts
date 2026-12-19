/**
 * Playwright configuration.
 *
 * Setup runs in order: health, sign-in, workspace, funding. Each scenario
 * project then picks its tests by tag, and skips the other deployment's.
 */

import { defineConfig, devices } from '@playwright/test';

import {
  authStatePath,
  baseURL,
  deploymentEnv,
  isCI,
  resolveBrowser,
  resolveWorkers,
  RUN_ID,
} from './fixtures/run/env';
import { STILL_WAITING } from './fixtures/run/page-problems';
import { excludedEnvironmentTag } from './fixtures/tags';

const ASSERTION_TIMEOUT = 30_000;
/** Video only on request: `bun run test:video` sets E2E_VIDEO. Scenarios only, never the sign-in. */
const RECORDING = Boolean(process.env.E2E_VIDEO);
const SCENARIO_USE = {
  reducedMotion: 'reduce' as const,
  video: RECORDING ? ('on' as const) : ('off' as const),
};

/**
 * Failures the app did not cause: the network, a deploy, a crash, or a step
 * whose clock ran out while the backend still had not answered. They get a
 * second retry; any other failure keeps the one it always had.
 */
const NOT_THE_APP = new RegExp(
  [
    'net::ERR_',
    'ChunkLoadError',
    'Target crashed',
    'worker process exited unexpectedly',
    STILL_WAITING,
  ].join('|')
);

/** Tags to skip: the other deployment's, plus any named here. */
function excluding(...also: RegExp[]): RegExp {
  const patterns = [excludedEnvironmentTag(deploymentEnv()), ...also];
  return new RegExp(patterns.map((pattern) => pattern.source).join('|'));
}

export default defineConfig({
  testIgnore: ['node_modules/**', 'test-results/**', 'playwright-report/**'],
  timeout: isCI ? 120_000 : 90_000,
  expect: { timeout: ASSERTION_TIMEOUT },

  metadata: { environment: deploymentEnv(), baseUrl: baseURL, runId: RUN_ID },

  /** Gives the project back on Ctrl+C, which never reaches the teardown project. */
  globalTeardown: './scripts/ci/teardown.ts',

  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? [{ count: 1 }, { count: 2, condition: NOT_THE_APP }] : 0,
  /*
   * A retry runs after every other test, alone. Most of our failures come from
   * a loaded runner or a slow backend; a retry squeezed back in among them only
   * measures the same load again.
   */
  retryStrategy: 'isolated',
  workers: resolveWorkers(),
  outputDir: 'test-results/artifacts',

  reporter: [
    ['./scripts/ci/banner.ts'],
    ['list'],
    ['html', { open: isCI ? 'never' : 'on-failure' }],
    // A film run reads its own copy (`scripts/video.ts`), so two runs never share one file.
    ['json', { outputFile: process.env.E2E_RESULTS_FILE ?? 'test-results/results.json' }],
    ...(isCI ? [['github'] as const] : []),
  ],

  use: {
    baseURL,
    actionTimeout: ASSERTION_TIMEOUT,
    navigationTimeout: isCI ? 90_000 : 60_000,
    /*
     * Nothing heavy on CI. Videos, traces and screenshots for twenty failures
     * and their retries came to a 1.5 GB artifact nobody could download. The
     * HTML report still carries the stack traces, and Playwright writes
     * `error-context.md` — the page at the moment it failed — whatever these
     * are set to. Locally they all stay on, where the weight costs nothing.
     *
     * The CI trace keeps the page as text (its aria snapshot) at every step,
     * with the network and the console, and no DOM copies or screenshots:
     * 49 KB where the full trace of the same three pages was 1.18 MB.
     */
    screenshot: isCI ? 'off' : 'only-on-failure',
    video: 'off',
    trace: isCI
      ? {
          mode: 'retain-on-failure',
          snapshots: { dom: false, aria: true, screen: false },
          screenshots: false,
        }
      : 'retain-on-failure',
    ...resolveBrowser(devices),
  },

  projects: [
    {
      name: 'health',
      testDir: './setup',
      testMatch: /health\.setup\.ts/,
    },
    {
      name: 'setup',
      testDir: './setup',
      testMatch: /auth\.setup\.ts/,
      dependencies: ['health'],
    },
    {
      name: 'workspace',
      testDir: './setup',
      testMatch: /workspace\.setup\.ts/,
      dependencies: ['setup'],
      teardown: 'workspace-teardown',
    },
    {
      name: 'workspace-teardown',
      testDir: './setup',
      testMatch: /workspace\.teardown\.ts/,
    },
    {
      name: 'funding',
      testDir: './setup',
      testMatch: /credits\.setup\.ts/,
      dependencies: ['workspace'],
    },
    {
      name: 'public',
      testDir: './scenarios',
      grep: /@public/,
      grepInvert: excluding(),
      dependencies: ['health'],
      use: SCENARIO_USE,
    },
    {
      name: 'private',
      testDir: './scenarios',
      grep: /@private/,
      grepInvert: excluding(/@credits/),
      dependencies: ['workspace'],
      use: { ...SCENARIO_USE, storageState: authStatePath('primary') },
    },
    {
      name: 'credits',
      testDir: './scenarios',
      grep: /@credits/,
      grepInvert: excluding(/@slow\b/),
      dependencies: ['funding'],
      // A launch spends the project's credits; a retry launches it again.
      retries: 0,
      use: { ...SCENARIO_USE, storageState: authStatePath('primary') },
    },
    /**
     * Runs that take longer than the nightly suite can hold: a microcircuit
     * simulation, a mesh skeletonisation. They are followed to the end, so this
     * project needs a job with hours rather than minutes — see
     * `.github/workflows/e2e-slow.yml`. Each test's own timeout comes from its
     * seed: `expect.completed.within` when the case names one, four hours when
     * it does not.
     *
     * Only `--project=slow` runs it (`default: false`), so a plain `bun run
     * test` — the regular CI job, a local run — never launches the slow
     * campaigns as well.
     */
    {
      name: 'slow',
      default: false,
      testDir: './scenarios',
      grep: /@slow/,
      grepInvert: excluding(),
      dependencies: ['funding'],
      retries: 0,
      use: { ...SCENARIO_USE, storageState: authStatePath('primary') },
    },
    /**
     * One scenario in one take: `scenarios/<section>/<name>/video-recording.ts`
     * walks the whole journey — hub, form, launch, results — in a single test,
     * so the video is one film rather than one clip per case. Each file sets
     * its own pace and picture size with `film()` from `@fixtures/recording`.
     * Only `bun run test:video` runs it (`default: false`): it launches what
     * the project pays for, and a plain `bun run test` must not pay twice.
     */
    {
      name: 'video',
      default: false,
      testDir: './scenarios',
      testMatch: /video-recording\.ts$/,
      dependencies: ['funding'],
      retries: 0,
      use: { ...SCENARIO_USE, storageState: authStatePath('primary') },
    },
    {
      name: 'onboarding',
      testDir: './scenarios',
      grep: /@onboarding/,
      grepInvert: excluding(),
      dependencies: ['setup'],
      teardown: 'onboarding-teardown',
      use: { ...SCENARIO_USE, storageState: authStatePath('onboarding') },
    },
    {
      name: 'onboarding-teardown',
      testDir: './setup',
      testMatch: /onboarding\.teardown\.ts/,
    },
  ],
});
