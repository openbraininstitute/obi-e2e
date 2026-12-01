/** Checks what a derived circuit's details page says it came from. */
import { circuitLineage } from '@locators/data-view';
import { expect, type Page } from '@playwright/test';

import { clickUntil } from '../interactions';
import type { ScanConfigCompleted } from '../scan-config';

function escapeRegExp(text: string): string {
  return text.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * On a circuit's details page, its Overview: the root it names, then the
 * "Related artifacts" tab, where each of "Root circuit" and "Parent circuit"
 * lists that one circuit and no other. Leaves the page on that tab.
 */
export async function checkLineage(page: Page, run: ScanConfigCompleted): Promise<void> {
  const provenance = run.provenance;
  if (!provenance) throw new Error('The seed names no provenance for this circuit to check.');
  const lineage = circuitLineage(page);

  // The label and the value run together: "Root circuitnbS1", never "…nbS1-O1".
  await expect(lineage.root).toHaveText(
    new RegExp(`^Root circuit\\s*${escapeRegExp(provenance.root)}$`, 'i')
  );

  await lineage.tab('Related artifacts').click();
  await page.waitForURL(/\/related-artifacts/);
  for (const [choice, name] of [
    ['Root circuit', provenance.root],
    ['Parent circuit', provenance.parent],
  ] as const) {
    await clickUntil(lineage.choice(choice), lineage.relatedNamed(name));
    await expect(lineage.related, `"${choice}" lists more than "${name}".`).toHaveCount(1);
  }
}
