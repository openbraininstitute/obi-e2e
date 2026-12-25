#!/usr/bin/env bun

/**
 * Keeps tests off `release` until staging serves the app they were written for.
 *
 * `release` runs on staging, which is days behind the web app's main. A test
 * that follows a core-web-app change fails there until that change is deployed:
 * on 19 Dec 2026 #100 brought the tests for core-web-app #1998 and #2247 to a
 * staging built before either merged.
 *
 * Reads the `core-web-app #1234` references in the commits a pull request adds
 * to `release`, and asks GitHub whether the build staging serves contains them.
 *
 * Usage, with E2E_BASE_URL set and `gh` signed in:
 *   bun scripts/ci/release-gate.ts <base> <head> [build]
 *
 * `build` is a core-web-app tag or branch, to ask about another build than the
 * one staging serves. Exit 1 when a change is missing, or cannot be checked.
 */

import { $ } from 'bun';

import { Stop } from '../release';
import { served } from './app-version';

/** What GitHub holds under a number: null for nothing, no `state` for an issue. */
export type Lookup = { state?: string; mergeCommit?: { oid: string } | null } | null;

/** The core-web-app pull requests a text names, as `core-web-app #12` or by URL. */
export function appChanges(text: string): number[] {
  const named = text.matchAll(/core-web-app(?:\/pull\/|\s*#)(\d+)/gi);
  return [...new Set([...named].map((match) => Number(match[1])))].toSorted((a, b) => a - b);
}

/**
 * Which changes the build lacks. One that never merged and never will, or a
 * number that is not a pull request, holds nothing back: no deploy brings it.
 */
export function missingFrom(
  changes: Map<number, Lookup>,
  contains: (commit: string) => boolean
): number[] {
  return [...changes].flatMap(([number, found]) => {
    if (found?.state === 'OPEN') return [number];
    const commit = found?.state === 'MERGED' ? found.mergeCommit?.oid : undefined;
    return commit !== undefined && !contains(commit) ? [number] : [];
  });
}

type Answer = {
  data?: { repository?: Record<string, unknown> | null } | null;
  errors?: { type?: string; message: string }[];
};

/** Fields of core-web-app, in one request however many there are. */
async function askGitHub(fields: string): Promise<Record<string, unknown>> {
  const query = `{ repository(owner: "openbraininstitute", name: "core-web-app") { ${fields} } }`;
  const result = await $`gh api graphql -f query=${query}`.nothrow().quiet();

  // `gh` exits 1 for a number nobody used, with the rest of the answer intact.
  let answer: Answer = {};
  try {
    answer = JSON.parse(result.stdout.toString()) as Answer;
  } catch {
    // Not JSON: the request itself failed, and stderr below says how.
  }
  const failure = answer.errors?.find((error) => error.type !== 'NOT_FOUND')?.message;
  const repository = answer.data?.repository;
  if (failure !== undefined || !repository) {
    throw new Stop(
      `Could not ask GitHub about core-web-app: ${failure ?? result.stderr.toString().trim()}`
    );
  }
  return repository;
}

async function lookUp(numbers: number[]): Promise<Map<number, Lookup>> {
  const answer = await askGitHub(
    numbers
      .map(
        (n) => `p${n}: issueOrPullRequest(number: ${n}) {
        ... on PullRequest { state mergeCommit { oid } } }`
      )
      .join(' ')
  );
  return new Map(numbers.map((n) => [n, (answer[`p${n}`] ?? null) as Lookup]));
}

/** Says whether a commit is in the build: behind the build's own, or the same one. */
async function commitsIn(build: string, commits: string[]): Promise<(commit: string) => boolean> {
  const compared = commits
    .map((commit) => `c${commit}: compare(headRef: "${commit}") { status }`)
    .join(' ');
  const { ref } = (await askGitHub(
    `ref(qualifiedName: ${JSON.stringify(build)}) { name ${compared} }`
  )) as { ref: Record<string, { status: string } | null> | null };
  if (ref === null) throw new Stop(`core-web-app has no tag or branch "${build}".`);

  return (commit) => ['BEHIND', 'IDENTICAL'].includes(ref[`c${commit}`]?.status ?? '');
}

async function commitMessages(range: string): Promise<string> {
  const log = await $`git log --format=%B ${range}`.nothrow().quiet();
  if (log.exitCode !== 0) throw new Stop(`git log ${range}: ${log.stderr.toString().trim()}`);
  return log.stdout.toString();
}

async function stagingBuild(): Promise<string> {
  const url = process.env.E2E_BASE_URL;
  if (!url) throw new Stop('E2E_BASE_URL is not set.');
  const build = await served(url);
  if (!build) throw new Stop(`${url} did not say which build it serves.`);
  return build.version;
}

const list = (numbers: number[]) => numbers.map((n) => `core-web-app #${n}`).join(', ');

async function check(base: string, head: string, asked?: string): Promise<void> {
  // A squash merge leaves main's commits out of release for good, so the range
  // still holds what earlier pull requests brought. Their messages name it.
  const already = new Set(appChanges(await commitMessages(base)));
  const added = appChanges(await commitMessages(`${base}..${head}`)).filter(
    (number) => !already.has(number)
  );
  if (added.length === 0) {
    console.log('✓ These commits name no core-web-app change that release does not have.');
    return;
  }

  const build = asked ?? (await stagingBuild());
  const changes = await lookUp(added);
  const merged = [...changes.values()].flatMap((found) => found?.mergeCommit?.oid ?? []);
  const missing = missingFrom(changes, await commitsIn(build, merged));

  if (missing.length > 0) {
    throw new Stop(
      `${build} does not have ${list(missing)}. The tests that follow it would fail on staging. ` +
        'Merge this once staging serves a release that has it, then re-run this check.'
    );
  }
  console.log(`✓ Nothing in ${list(added)} is missing from ${build}.`);
}

if (import.meta.main) {
  const [base, head, build] = Bun.argv.slice(2);
  if (!base || !head) {
    console.error('usage: bun scripts/ci/release-gate.ts <base> <head> [build]');
    process.exit(2);
  }
  try {
    await check(base, head, build);
  } catch (error) {
    if (!(error instanceof Stop)) throw error;
    // The annotation is what the pull request's Checks tab shows.
    console.error(`${process.env.GITHUB_ACTIONS ? '::error::' : '✗ '}${error.message}`);
    process.exit(1);
  }
}
