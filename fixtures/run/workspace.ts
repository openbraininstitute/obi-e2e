/** Gives the run's project back to the lab: returns its credits, then deletes it. */

import { spawn } from 'node:child_process';
import * as fs from 'node:fs';
import * as path from 'node:path';

import { VirtualLabApi } from '@api/virtual-lab';

import { credits, readCreditReport, recordCredits } from './credit-report';
import { isCI, RUN_DIR, RUN_ID, workspacePath } from './env';
import { log } from './logger';
import { accessToken } from './token';

/** The project that was given back, and whether its deletion succeeded. */
export type Teardown = { projectId: string; removed: 'ok' | 'failed' };

/**
 * Returns the project's unspent credits to the lab and deletes the project.
 *
 * It also deletes the workspace file, so a second call does nothing. The teardown project,
 * Playwright's global teardown, the guard process and the CI step can therefore all call it.
 *
 * @returns The result, or `undefined` when this run has no project.
 */
export async function teardownWorkspace(): Promise<Teardown | undefined> {
  const file = workspacePath();
  if (!fs.existsSync(file)) {
    log.info({ run: RUN_ID }, 'this run holds no project, so there is nothing to give back');
    return undefined;
  }

  const { labId, projectId } = JSON.parse(fs.readFileSync(file, 'utf8')) as {
    labId: string;
    projectId: string;
  };
  const api = new VirtualLabApi(await accessToken('primary'));
  const assigned = readCreditReport()?.assigned;

  const remaining = await api
    .projectBalance(labId, projectId)
    .then((balance) => balance.balance)
    .catch(() => undefined);

  if (remaining !== undefined) {
    const spent = assigned === undefined ? undefined : credits(assigned - remaining);
    await recordCredits({ remaining, ...(spent === undefined ? {} : { spent }) });
    log.info(
      { run: RUN_ID, project: projectId, credits: { remaining, spent: spent ?? null } },
      'read the project balance'
    );
  }

  const returnable = credits(remaining ?? 0);
  if (returnable > 0) {
    const reversed = await api
      .reverseBudget(labId, projectId, returnable)
      .then(() => 'ok' as const)
      .catch((cause: unknown) => {
        log.warn(
          { run: RUN_ID, project: projectId, amount: returnable, reason: String(cause) },
          'could not return credits to the lab'
        );
        return 'failed' as const;
      });
    await recordCredits({ reversed, returned: reversed === 'ok' ? returnable : 0 });
  } else {
    await recordCredits({ reversed: 'nothing to return', returned: 0 });
  }

  const removed = await api
    .deleteProject(labId, projectId)
    .then(() => 'ok' as const)
    .catch((cause: unknown) => {
      log.error(
        { run: RUN_ID, project: projectId, reason: String(cause) },
        'could not delete the project'
      );
      return 'failed' as const;
    });
  await recordCredits({ removed });

  if (removed === 'ok') {
    fs.rmSync(file, { force: true });
    log.info({ run: RUN_ID, project: projectId }, 'gave the project back');
  }

  return { projectId, removed };
}

/** Whether a process with this id exists. `EPERM` means it exists but belongs to another user. */
export function alive(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return (error as NodeJS.ErrnoException).code === 'EPERM';
  }
}

const TEARDOWN_SCRIPT = path.resolve(process.cwd(), 'scripts/ci/teardown.ts');

/**
 * Starts a background process that gives the project back after the test runner exits.
 *
 * One Ctrl+C lets Playwright run its global teardown, but a second Ctrl+C or a kill does not. The
 * guard runs outside the terminal's process group, so it survives both.
 *
 * Call it from a worker, because it watches the parent process, which is the runner. A worker has
 * no terminal output, so the guard writes to `/dev/tty` when it can. On CI it does nothing: a
 * workflow step gives the project back.
 */
export function guardWorkspace(): void {
  if (isCI) return;

  const lock = path.join(RUN_DIR, 'teardown.pid');
  if (fs.existsSync(lock) && alive(Number(fs.readFileSync(lock, 'utf8')))) return;

  const tty = openTty();
  const guard = spawn(process.execPath, [TEARDOWN_SCRIPT, '--after', String(process.ppid)], {
    detached: true,
    stdio: ['ignore', tty, tty],
  });
  guard.on('error', (cause) => {
    log.warn({ run: RUN_ID, reason: String(cause) }, 'could not start the teardown guard');
  });
  guard.unref();

  if (guard.pid === undefined) return;
  fs.writeFileSync(lock, String(guard.pid));
  log.info(
    { run: RUN_ID, guard: guard.pid, runner: process.ppid },
    'a guard will give the project back if this run dies'
  );
}

function openTty(): number | 'ignore' {
  try {
    return fs.openSync('/dev/tty', 'w');
  } catch {
    return 'ignore';
  }
}
