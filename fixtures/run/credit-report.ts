/**
 * The credit report: one file that says what the run did with credits. The run summary reads it.
 */

import * as fs from 'node:fs';

/** What the run did with credits. Amounts are in credits. */
export type CreditReport = {
  labBalance?: number;
  required: number;
  /** Name of the environment variable that sets `required`. */
  variable?: string;
  assigned?: number;
  projectId?: string;
  remaining?: number;
  spent?: number;
  reversed?: 'ok' | 'failed' | 'nothing to return';
  returned?: number;
  /** Whether the project was deleted. */
  removed?: 'ok' | 'failed';
  /**
   * Why the run could not get its project or its credits, in words for the reader of the report.
   */
  problem?: string;
};

const REPORT_FILE = 'test-results/credits.json';

/** Merges fields into the report file. */
export async function recordCredits(patch: Partial<CreditReport>): Promise<void> {
  const current = readCreditReport() ?? {};
  const merged = { ...current, ...patch };
  await Bun.write(REPORT_FILE, `${JSON.stringify(merged, null, 2)}\n`);
}

/** Deletes the report of an earlier run. */
export function resetCreditReport(): void {
  fs.rmSync(REPORT_FILE, { force: true });
}

/** Reads the report, or returns `null` when there is none. */
export function readCreditReport(file = REPORT_FILE): CreditReport | null {
  if (!fs.existsSync(file)) return null;
  return JSON.parse(fs.readFileSync(file, 'utf8')) as CreditReport;
}

/** Rounds an amount of credits to two decimals. */
export function credits(amount: number): number {
  return Math.round(amount * 100) / 100;
}
