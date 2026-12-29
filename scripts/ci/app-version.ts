#!/usr/bin/env bun

/**
 * Stops a run when the deployment under test moves to a new build.
 *
 * After a deployment, open pages request script files (chunks) that the new build no longer
 * serves, and tests fail for that reason alone. Nothing tells this repository when a release
 * reaches staging, so each run checks the served build itself.
 *
 * Usage, with E2E_BASE_URL set:
 *   bun scripts/ci/app-version.ts note     prints the build the target serves
 *   bun scripts/ci/app-version.ts watch    cancels this run when that build changes
 *   bun scripts/ci/app-version.ts stopped  after a cancel: reports why the run stopped
 *                                          and which run replaces it
 *
 * `watch` and `stopped` compare with E2E_APP_VERSION, the output of `note` at the start.
 * `stopped` also detects a newer push to main, which cancels the run before it (see
 * `concurrency` in e2e.yml).
 */

import { appendFileSync } from 'node:fs';

import { requestJson } from '@api/http';
import { Result } from 'better-result';
import { $ } from 'bun';

/** The answer of `/app/version`. `buildTime` changes on every build, `version` may not. */
type Served = { version?: string; buildTime?: string };

/** One build of the web app. `label` includes the build time, and is what two reads compare. */
export type Build = { version: string; label: string };

/** Time between two checks of the served build: one minute. */
const CHECK_EVERY_MS = 60_000;

/** Maximum time for a restarted run to appear in the run list. */
const APPEARS_WITHIN_MS = 30_000;

/** Title of the runs that core-web-app starts after a merge to its main branch. */
const MERGE_RUN = 'core-web-app-main';

/**
 * Describes a build in words, or returns null when the answer names no version.
 *
 * The label includes the build time, because rebuilding the same version also renames its chunks.
 */
export function describeBuild(answer: Served): Build | null {
  const version = answer.version?.trim();
  if (!version) return null;

  const built = answer.buildTime?.trim()
    ? `, built ${answer.buildTime.slice(0, 16).replace('T', ' ')} UTC`
    : '';
  return { version, label: `${version}${built}` };
}

/** Returns the title of a run restarted on a new build. Must match `run-name` in e2e.yml. */
export function restartTitle(environment: string, version: string): string {
  return `E2E · ${environment} · ${version}`;
}

/**
 * Decides who starts the run for the new build.
 *
 * @returns `merge` on the preview, where core-web-app starts it. `restart` for a staging run that
 * started automatically (schedule, release or restart): this run starts the next one. `none`
 * otherwise, for example for a run started by hand.
 */
export function successor(env: NodeJS.ProcessEnv): 'merge' | 'restart' | 'none' {
  if (env.E2E_ENVIRONMENT === 'preview') return 'merge';
  if (env.E2E_ENVIRONMENT !== 'staging') return 'none';

  const event = env.E2E_EVENT || env.GITHUB_EVENT_NAME;
  const automatic = event !== 'workflow_dispatch' || Boolean(env.E2E_RELEASE?.trim());
  return automatic ? 'restart' : 'none';
}

/** Reads the served build. Returns null when the read fails, which does not count as a change. */
async function served(baseUrl: string): Promise<Build | null> {
  const answer = await requestJson<Served>(new URL('/app/version', baseUrl).href);
  return Result.isError(answer) ? null : describeBuild(answer.value);
}

/** One workflow run, as `gh run list` returns it. */
export type Run = { databaseId: number; displayTitle: string; event: string; url: string };

/**
 * Returns the URL of the newest matching run after `mine`, or an empty string.
 *
 * Run ids only increase, so a higher id means a newer run.
 */
export function newestAfter(runs: Run[], mine: number, matches: (run: Run) => boolean): string {
  const newer = runs
    .filter((run) => matches(run) && run.databaseId > mine)
    .toSorted((left, right) => right.databaseId - left.databaseId);
  return newer[0]?.url ?? '';
}

async function recentRuns(env: NodeJS.ProcessEnv): Promise<Run[]> {
  const listed =
    await $`gh run list --repo ${env.GITHUB_REPOSITORY ?? ''} --workflow e2e.yml --limit 30 --json databaseId,displayTitle,event,url`
      .nothrow()
      .quiet();
  return listed.exitCode === 0 ? (listed.json() as Run[]) : [];
}

/** Finds the newest e2e.yml run after this one that `matches`. */
async function newerRun(env: NodeJS.ProcessEnv, matches: (run: Run) => boolean): Promise<string> {
  return newestAfter(await recentRuns(env), Number(env.GITHUB_RUN_ID), matches);
}

/**
 * Starts the run for the new build and returns its URL, or an empty string.
 *
 * The regular and slow suites both stop on the same change. The second one finds the run that the
 * first one started, by its title, and does not start another.
 */
async function restart(env: NodeJS.ProcessEnv, version: string): Promise<string> {
  const environment = env.E2E_ENVIRONMENT ?? '';
  const title = restartTitle(environment, version);
  const titled = async () =>
    (await recentRuns(env)).find((run) => run.displayTitle === title)?.url ?? '';

  const already = await titled();
  if (already) return already;

  const started =
    await $`gh workflow run e2e.yml --repo ${env.GITHUB_REPOSITORY ?? ''} --ref ${env.GITHUB_REF_NAME || 'main'} -f environment=${environment} -f slow=${env.E2E_RESTART_SLOW || 'false'} -f release=${version}`.nothrow();
  if (started.exitCode !== 0) {
    console.log(`Could not start a run for ${version}: ${started.stderr.toString().trim()}`);
    return '';
  }

  for (let waited = 0; waited < APPEARS_WITHIN_MS; waited += 3_000) {
    await Bun.sleep(3_000);
    const url = await titled();
    if (url) return url;
  }
  return '';
}

/** Checks the served build every minute, and cancels this run when it changes. */
async function watch(env: NodeJS.ProcessEnv, baseUrl: string): Promise<void> {
  const from = env.E2E_APP_VERSION?.trim();
  if (!from) {
    console.log('No build was noted at the start, so there is nothing to compare.');
    return;
  }

  for (;;) {
    await Bun.sleep(CHECK_EVERY_MS);
    const now = await served(baseUrl);
    if (now && now.label !== from) {
      console.log(`${baseUrl} moved from ${from} to ${now.label}. Cancelling this run.`);
      await $`gh run cancel ${env.GITHUB_RUN_ID ?? ''} --repo ${env.GITHUB_REPOSITORY ?? ''}`.nothrow();
      return;
    }
  }
}

/**
 * Writes why a cancelled run stopped to the step outputs.
 *
 * - `why`: `moved` (the build changed) or `pushed` (a newer push to main)
 * - `to`: the new build, when it moved
 * - `by`: the run that replaced this one, when there is one
 *
 * Writes nothing for any other reason. Such a run posts its usual card.
 */
async function stopped(env: NodeJS.ProcessEnv, baseUrl: string): Promise<void> {
  const write = (lines: string): void => {
    if (env.GITHUB_OUTPUT) appendFileSync(env.GITHUB_OUTPUT, lines);
  };
  const from = env.E2E_APP_VERSION?.trim();
  const now = await served(baseUrl);

  if (!from || !now || now.label === from) {
    // No new build was found, so check the other reason: a newer push to main.
    const pushed = (env.E2E_EVENT || env.GITHUB_EVENT_NAME) === 'push';
    const by = pushed ? await newerRun(env, (run) => run.event === 'push') : '';
    if (by) {
      console.log(`A newer push to main replaced this run: ${by}.`);
      write(`why=pushed\nby=${by}\n`);
    } else {
      console.log(`The build did not move (${from || 'not noted'}).`);
    }
    return;
  }

  // Write this first, so Teams still shows the reason if the next steps fail.
  console.log(`Moved from ${from} to ${now.label}.`);
  write(`why=moved\nto=${now.label}\n`);

  const next = successor(env);
  const by =
    next === 'merge'
      ? await newerRun(env, (run) => run.displayTitle === MERGE_RUN)
      : next === 'restart'
        ? await restart(env, now.version)
        : '';

  if (by) console.log(`The new build is tested by ${by}.`);
  write(`by=${by}\n`);
}

async function main(): Promise<void> {
  const [command] = Bun.argv.slice(2);
  const baseUrl = process.env.E2E_BASE_URL;
  if (!baseUrl) throw new Error('E2E_BASE_URL is not set.');

  switch (command) {
    case 'note':
      console.log((await served(baseUrl))?.label ?? '');
      return;
    case 'watch':
      return watch(process.env, baseUrl);
    case 'stopped':
      return stopped(process.env, baseUrl);
    default:
      throw new Error(`Unknown command "${command}". Use note, watch or stopped.`);
  }
}

if (import.meta.main) {
  await main();
}
