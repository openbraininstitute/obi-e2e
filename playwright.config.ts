/**
 * Playwright configuration.
 *
 * Setup runs in this order: health, sign-in, workspace, funding. Each scenario project then selects
 * its tests by tag and skips those for the other deployment.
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
/**
 * Maximum time one click or fill can wait in a campaign test, in milliseconds.
 *
 * The 3D scene next to the form can freeze the page for longer than 30 s, and these tests have no
 * retry. A click waits for the page to come back, so a longer limit only changes how late a real
 * failure is reported.
 */
const CAMPAIGN_ACTION_TIMEOUT = 180_000;
/** Whether to record video. `bun run test:video` sets `E2E_VIDEO`. Setup projects never record. */
const RECORDING = Boolean(process.env.E2E_VIDEO);
const SCENARIO_USE = {
  reducedMotion: 'reduce' as const,
  video: RECORDING ? ('on' as const) : ('off' as const),
};

/**
 * Errors that the app did not cause: the network, a deploy, a crash, or a backend that had not
 * answered when the step timed out. On CI these get a second retry; other failures get one.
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

/** Builds the pattern of tags to skip: the other deployment's tag, plus the ones given. */
function excluding(...also: RegExp[]): RegExp {
  const patterns = [excludedEnvironmentTag(deploymentEnv()), ...also];
  return new RegExp(patterns.map((pattern) => pattern.source).join('|'));
}

export default defineConfig({
  testIgnore: ['node_modules/**', 'test-results/**', 'playwright-report/**'],
  timeout: isCI ? 120_000 : 90_000,
  expect: { timeout: ASSERTION_TIMEOUT },

  metadata: { environment: deploymentEnv(), baseUrl: baseURL, runId: RUN_ID },

  /** Deletes the run's project on Ctrl+C, when the teardown project does not run. */
  globalTeardown: './scripts/ci/teardown.ts',

  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? [{ count: 1 }, { count: 2, condition: NOT_THE_APP }] : 0,
  // Retries run alone, after all other tests. Most failures come from a loaded runner or a slow
  // backend, so a retry during the run would meet the same load.
  retryStrategy: 'isolated',
  workers: resolveWorkers(),
  outputDir: 'test-results/artifacts',

  reporter: [
    ['./scripts/ci/banner.ts'],
    ['list'],
    ['html', { open: isCI ? 'never' : 'on-failure' }],
    // A video run writes its own results file (`scripts/video.ts`), so two runs never share one.
    ['json', { outputFile: process.env.E2E_RESULTS_FILE ?? 'test-results/results.json' }],
    ...(isCI ? [['github'] as const] : []),
  ],

  use: {
    baseURL,
    actionTimeout: ASSERTION_TIMEOUT,
    navigationTimeout: isCI ? 90_000 : 60_000,
    // CI keeps no videos or screenshots: for 20 failures they made a 1.5 GB artifact. The HTML
    // report still has the stack traces, and Playwright always writes `error-context.md`, the page
    // at the moment of failure.
    //
    // The CI trace keeps the network, the console and the page as text (its aria snapshot) at each
    // step. It has no DOM copies or screenshots, which makes it about 25 times smaller.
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
      // No retry: each launch spends the project's credits.
      retries: 0,
      use: {
        ...SCENARIO_USE,
        storageState: authStatePath('primary'),
        actionTimeout: CAMPAIGN_ACTION_TIMEOUT,
      },
    },
    /**
     * Runs that take much longer than the regular suite, such as a two-hour extraction. They have
     * their own job, `.github/workflows/e2e-slow.yml`, so the regular results do not wait for them.
     *
     * `default: false` means only `--project=slow` runs them.
     */
    {
      name: 'slow',
      default: false,
      testDir: './scenarios',
      grep: /@slow/,
      grepInvert: excluding(),
      dependencies: ['funding'],
      retries: 0,
      use: {
        ...SCENARIO_USE,
        storageState: authStatePath('primary'),
        actionTimeout: CAMPAIGN_ACTION_TIMEOUT,
      },
    },
    /**
     * Records one scenario as a single video: each `video-recording.ts` covers the whole journey in
     * one test. Each file sets its own pace and picture size with `film()` from
     * `@fixtures/recording`.
     *
     * `default: false` means only `bun run test:video` runs it. A video launches paid work, so a
     * plain `bun run test` must not include it.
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
