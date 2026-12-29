#!/usr/bin/env bun

/**
 * Deletes the run's projects when the test run could not do it itself.
 *
 * Playwright runs its teardown project only when a run reaches its end. This file covers the rest:
 *
 * - One Ctrl+C: Playwright runs it as the global teardown.
 * - A second Ctrl+C, or a kill: the workspace setup has already started it in the background with
 *   `--after <pid>`. It waits for the test runner to exit, then cleans up.
 * - A cancelled CI job: a workflow step runs it.
 *
 * It does nothing when the run already cleaned up.
 *
 * Usage: E2E_RUN_ID=<run> bun scripts/ci/teardown.ts [--after <pid>]
 */

import * as fs from 'node:fs';

import { workspacePath } from '@fixtures/run/env';
import { teardownOnboardingWorkspace } from '@fixtures/run/onboarding-workspace';
import { alive, teardownWorkspace } from '@fixtures/run/workspace';

/**
 * Deletes the project and the onboarding resources of this run.
 *
 * @throws When something could not be deleted. `bun run reclaim` can remove it later.
 */
export default async function globalTeardown(): Promise<void> {
  const primary = await teardownWorkspace();
  if (primary?.removed === 'failed') {
    throw new Error(
      `Project ${primary.projectId} is still in the lab. It counts against the lab's forty ` +
        'until someone deletes it. `bun run reclaim` does that.'
    );
  }

  const onboarding = await teardownOnboardingWorkspace();
  if (onboarding?.removed === 'failed') {
    throw new Error(
      'Onboarding resources created by this run are still present. The manifest was retained ' +
        'for reclaim.'
    );
  }
}

/** Waits for the test runner to exit, then deletes what the run left behind, if anything. */
async function afterExit(pid: number): Promise<void> {
  if (!Number.isInteger(pid)) throw new Error('--after needs the pid of the runner to wait for.');

  // Ctrl+C stops the test run. This process must continue and clean up.
  process.on('SIGINT', () => undefined);

  while (alive(pid)) await Bun.sleep(500);
  if (!fs.existsSync(workspacePath())) return;
  await globalTeardown();
}

if (import.meta.main) {
  const flag = process.argv.indexOf('--after');
  const pid = flag === -1 ? undefined : Number(process.argv[flag + 1]);
  (pid === undefined ? globalTeardown() : afterExit(pid)).catch((error: unknown) => {
    console.error(String(error));
    process.exitCode = 1;
  });
}
