/**
 * Adds one row for this run to the published `history.json`.
 *
 * Full reports are deleted after five days (see `e2e.yml`). This file keeps the counts of each run
 * for much longer, at a few hundred bytes per row.
 *
 * Usage: bun scripts/ci/history.ts <summary.json> <history.json> [date]
 */

import * as fs from 'node:fs';

import type { Summary } from './summarize-results';

/** One row of `history.json`: the counts of one run. */
export type HistoryEntry = {
  date: string;
  finishedAt: string;
  environment: string;
  passed: number;
  failed: number;
  flaky: number;
  skipped: number;
  durationMs: number;
  commit: string;
  runUrl: string;
  noResults?: boolean;
};

/** Maximum number of rows kept. The oldest rows are removed first. */
export const KEEP = 400;

/** Builds a history row from a run summary. */
export function entryFrom(summary: Summary, date: string, finishedAt: string): HistoryEntry {
  return {
    date,
    finishedAt,
    environment: summary.environment,
    passed: summary.passed,
    failed: summary.failed,
    flaky: summary.flaky,
    skipped: summary.skipped,
    durationMs: summary.durationMs,
    commit: summary.commit,
    runUrl: summary.runUrl,
    ...(summary.noResults ? { noResults: true } : {}),
  };
}

/**
 * Adds a row and returns the history, oldest first, with at most `KEEP` rows.
 *
 * A second run on the same day and environment replaces the earlier row.
 */
export function merge(existing: HistoryEntry[], entry: HistoryEntry): HistoryEntry[] {
  const kept = existing.filter(
    (row) => !(row.date === entry.date && row.environment === entry.environment)
  );
  return [...kept, entry].toSorted((a, b) => a.finishedAt.localeCompare(b.finishedAt)).slice(-KEEP);
}

/** Reads the history, or returns an empty one when the file is missing or not valid JSON. */
function read(path: string): HistoryEntry[] {
  if (!fs.existsSync(path)) return [];
  try {
    const parsed: unknown = JSON.parse(fs.readFileSync(path, 'utf8'));
    return Array.isArray(parsed) ? (parsed as HistoryEntry[]) : [];
  } catch {
    // A cancelled push can leave a truncated file. Start again instead of failing the publish.
    return [];
  }
}

if (import.meta.main) {
  const [summaryPath, historyPath, date] = process.argv.slice(2);
  if (!summaryPath || !historyPath) {
    console.error('usage: bun scripts/ci/history.ts <summary.json> <history.json> [date]');
    process.exit(1);
  }

  if (!fs.existsSync(summaryPath)) {
    console.error(`No summary at ${summaryPath}; leaving the history alone.`);
    process.exit(0);
  }

  const summary = JSON.parse(fs.readFileSync(summaryPath, 'utf8')) as Summary;
  const now = new Date();
  const entry = entryFrom(summary, date ?? now.toISOString().slice(0, 10), now.toISOString());
  const merged = merge(read(historyPath), entry);

  fs.writeFileSync(historyPath, `${JSON.stringify(merged)}\n`);
  console.log(`history.json now holds ${merged.length} runs.`);
}
