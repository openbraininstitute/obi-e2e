/** Checks what a derived circuit's details page says it came from. */
import { circuitProvenance } from '@locators/data-view';
import { escapeRegExp } from '@locators/helpers';
import { expect, type Page } from '@playwright/test';

import { NO_NAVIGATION } from '../interactions';
import type { ScanConfigCompleted } from '../scan-config';

/** How long one click on a tab is given to change the page's address. */
const NAVIGATES_WITHIN = 5_000;

/**
 * On a circuit's details page, its Overview: the root it names, then the
 * "Related artifacts" tab, where each of "Root circuit" and "Parent circuit"
 * lists that one circuit and no other. Leaves the page on that tab.
 */
export async function checkProvenance(page: Page, run: ScanConfigCompleted): Promise<void> {
  const provenance = run.provenance;
  if (!provenance) throw new Error('The seed names no provenance for this circuit to check.');
  const details = circuitProvenance(page);

  // The label and the value run together in the text: "Root circuitnbS1",
  // never "…nbS1-O1". CSS writes the label in capitals, the text does not.
  await expect(details.root).toHaveText(
    new RegExp(`^Root circuit\\s*${escapeRegExp(provenance.root)}$`)
  );

  // A link, so a click that the page drops before it is ready is tried again,
  // and only while the address has not changed: a second click on a link
  // already followed would start the navigation over.
  await expect(async () => {
    if (!page.url().includes('/related-artifacts')) {
      await details.tab('Related artifacts').click({ ...NO_NAVIGATION, timeout: NAVIGATES_WITHIN });
    }
    await expect(page).toHaveURL(/\/related-artifacts/, { timeout: NAVIGATES_WITHIN });
  }, 'The "Related artifacts" tab never opened.').toPass({ timeout: 45_000 });

  // The list opens on "Root circuit" and is fetched in the browser, so once it
  // shows, the page answers clicks. Each choice is then pressed outright, and a
  // deployment with the test ids marks the tab shown with `aria-current`: the
  // one proof a click took where the root and the parent are one circuit, as
  // for a circuit with no root of its own, and the list reads the same either way.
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
