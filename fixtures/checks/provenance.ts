/** Checks which circuits a derived circuit's details page names as its origin. */

import { circuitProvenance } from '@locators/data-view';
import { escapeRegExp } from '@locators/helpers';
import { expect, type Page } from '@playwright/test';

import { NO_NAVIGATION } from '../interactions';
import type { ScanConfigCompleted } from '../scan-config';

/** Maximum time for one click on a tab to change the address, in milliseconds. */
const NAVIGATES_WITHIN = 5_000;

/**
 * Checks the root and parent circuits on a circuit's details page.
 *
 * Start on the Overview tab, which must name the root. In "Related artifacts", "Root circuit" and
 * "Parent circuit" must each list exactly one circuit. The page stays on that tab.
 */
export async function checkProvenance(page: Page, run: ScanConfigCompleted): Promise<void> {
  const provenance = run.provenance;
  if (!provenance) throw new Error('The seed names no provenance for this circuit to check.');
  const details = circuitProvenance(page);

  // The text has no space between label and value: "Root circuitnbS1". The pattern is anchored, so
  // "nbS1-O1" does not match "nbS1". CSS shows the label in capitals, but the text is not.
  await expect(details.root).toHaveText(
    new RegExp(`^Root circuit\\s*${escapeRegExp(provenance.root)}$`)
  );

  // The tab is a link, and the page can ignore a click before it is ready. Click again only while
  // the address is unchanged: a second click would restart the navigation.
  await expect(async () => {
    if (!page.url().includes('/related-artifacts')) {
      await details.tab('Related artifacts').click({ ...NO_NAVIGATION, timeout: NAVIGATES_WITHIN });
    }
    await expect(page).toHaveURL(/\/related-artifacts/, { timeout: NAVIGATES_WITHIN });
  }, 'The "Related artifacts" tab never opened.').toPass({ timeout: 45_000 });

  // The browser fetches this list, so once it shows, the page answers clicks. The root and the
  // parent can be the same circuit, and the list then looks the same for both. In that case only
  // `aria-current` on the choice, on deployments that have it, proves that the click worked.
  await expect(details.relatedNamed(provenance.root)).toBeVisible();
  const marks = (await details.marksChoice.count()) > 0;
  for (const [choice, name] of [
    ['Parent circuit', provenance.parent],
    ['Root circuit', provenance.root],
  ] as const) {
    await details.choice(choice).click(NO_NAVIGATION);
    if (marks) {
      await expect(details.chosen(choice), `"${choice}" never became the tab shown.`).toBeVisible();
    }
    await expect(details.relatedNamed(name), `"${choice}" does not list "${name}".`).toBeVisible();
    await expect(details.related, `"${choice}" lists more than "${name}".`).toHaveCount(1);
  }
}
