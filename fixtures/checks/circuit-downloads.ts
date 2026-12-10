/** Checks the download panel of the circuit a finished run registered. */
import { circuitDownloads, CONNECTIVITY_MATRIX, FILE_SIZE } from '@locators/circuit-downloads';
import { scanConfigResults } from '@locators/scan-config';
import { expect, type Page } from '@playwright/test';

import { NO_NAVIGATION } from '../interactions';

export type CircuitDownloadsExpected = {
  /** Whether the panel lists the connectivity matrix: only a circuit whose neurons connect has one. */
  connectivityMatrix: boolean;
  /**
   * The node populations it lists, by name, and no other. Left out, they go
   * unread. It is the one place that names a circuit's only population, which
   * gets no populations menu.
   */
  populations?: string[];
};

/**
 * Opens the download panel from the card of the circuit the results show, and
 * checks it offers the full circuit, compressed, with its size, and what else
 * the circuit should hold. Closes the panel again, leaving the card in view.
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
