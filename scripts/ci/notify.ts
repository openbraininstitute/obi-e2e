#!/usr/bin/env bun

/**
 * Posts the result of a run to Teams.
 *
 * Usage:
 *   bun run notify                  test run: rebuilds the summary, then posts its card
 *   bun run notify --perf           Lighthouse run: posts the performance card only
 *   bun run notify --perf --start   Lighthouse run: announces its Teams thread
 */

const steps = Bun.argv.includes('--perf')
  ? [['bun', 'perf/teams-card.ts', ...Bun.argv.filter((arg) => arg === '--start')]]
  : [
      ['bun', 'run', 'summarize'],
      ['bun', 'scripts/ci/teams-card.ts', 'test-results/summary.json'],
    ];

for (const step of steps) {
  const { exitCode } = Bun.spawnSync(step, { stdout: 'inherit', stderr: 'inherit' });
  if (exitCode !== 0) process.exit(exitCode);
}
