/** Checks the download panel of the circuit a finished run registered. */

import { circuitDownloads, CONNECTIVITY_MATRIX, FILE_SIZE } from '@locators/circuit-downloads';
import { scanConfigResults } from '@locators/scan-config';
import { expect, type Page } from '@playwright/test';

import { NO_NAVIGATION } from '../interactions';

/** What the download panel of a circuit must list. */
export type CircuitDownloadsExpected = {
  /** Whether it lists the connectivity matrix. Only a circuit with connected neurons has one. */
  connectivityMatrix: boolean;
  /**
   * The exact node populations, by name. When omitted, they are not checked.
   *
   * Use this for a circuit with one population: it has no populations menu, so only this panel
   * shows the name.
   */
  populations?: string[];
};

/**
 * Opens the download panel from the circuit's card, checks its content, and closes it.
 *
 * The full circuit must always be offered, compressed and with its size.
 */
export async function checkCircuitDownloads(
  page: Page,
  expected: CircuitDownloadsExpected
): Promise<void> {
  await scanConfigResults(page).preview.entity.download.click(NO_NAVIGATION);
  const downloads = circuitDownloads(page);
  await expect(downloads.panel).toBeVisible();
  await expect(downloads.fullCircuit).toContainText('Download full circuit');
  await expect(downloads.fullCircuit).toContainText(FILE_SIZE);
  if (expected.connectivityMatrix) {
    await expect(downloads.file(CONNECTIVITY_MATRIX)).toBeVisible();
  }
  if (expected.populations) {
    await expect(downloads.nodePopulations).toHaveCount(expected.populations.length);
    for (const name of expected.populations) {
      await expect(downloads.nodePopulation(name)).toHaveCount(1);
    }
  }
  await downloads.close.click(NO_NAVIGATION);
  await expect(downloads.panel).toBeHidden();
}
