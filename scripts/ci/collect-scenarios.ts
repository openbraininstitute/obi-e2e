#!/usr/bin/env bun

/**
 * Copies the scenario of every failed test into the report.
 *
 * `scenario.md` says what the test must prove, so a reader of the report needs it beside the
 * failure. Only failed scenarios are copied, which keeps the report small.
 *
 * Also writes `scenarios.json`, which maps each failed spec to its scenario. The dashboard reads
 * this file because it cannot search the file system for the nearest `scenario.md`.
 *
 * Usage: bun scripts/ci/collect-scenarios.ts <results.json> [reportDir]
 */

import * as fs from 'node:fs';
import * as path from 'node:path';

import { collectFailures } from './summarize-results';

const SCENARIO = 'scenario.md';
const INDEX = 'scenarios.json';

/** Returns the `scenario.md` beside a spec, or the nearest one above it. */
function scenarioFor(specFile: string): string | null {
  let dir = path.dirname(specFile);

  while (dir && dir !== '.' && dir !== path.sep) {
    const candidate = path.join(dir, SCENARIO);
    if (fs.existsSync(candidate)) return candidate;
    dir = path.dirname(dir);
  }
  return null;
}

async function main(): Promise<void> {
  const [inputPath, reportDir = 'playwright-report'] = Bun.argv.slice(2);
  if (!inputPath || !(await Bun.file(inputPath).exists())) {
    console.log('No results to read, so no scenarios to collect.');
    return;
  }

  const report = (await Bun.file(inputPath).json()) as {
    suites?: Parameters<typeof collectFailures>[0];
  };

  const failed = collectFailures(report.suites);

  // Spec file to its scenario. Several specs can share one scenario.
  const bySpec = new Map<string, string>();

  for (const failure of failed) {
    const scenario = scenarioFor(failure.file);
    if (scenario) bySpec.set(failure.file, scenario);
  }

  if (bySpec.size === 0) {
    console.log('No scenario files to collect.');
    return;
  }

  for (const scenario of new Set(bySpec.values())) {
    // The path starts with `scenarios/`, so the report keeps the repository's folders.
    const target = path.join(reportDir, scenario);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(scenario, target);
  }

  fs.writeFileSync(path.join(reportDir, INDEX), `${JSON.stringify(Object.fromEntries(bySpec))}\n`);

  console.log(
    `Collected ${new Set(bySpec.values()).size} scenario file(s) for ${failed.length} failure(s).`
  );
}

if (import.meta.main) {
  await main();
}
