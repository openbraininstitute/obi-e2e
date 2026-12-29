/** Opens the details page of the circuit a finished run registered. */

import { scanConfigResults } from '@locators/scan-config';
import type { Page } from '@playwright/test';

import { NO_NAVIGATION } from '../interactions';

const DETAILS_PAGE = /\/data\/view\//;

/**
 * Clicks "View details" on the circuit's card and returns the page that shows the details.
 *
 * By default the details replace the campaign in this tab, so a spec does this last.
 *
 * @param newTab - Opens the details in a new tab and keeps the campaign here. Close that tab when
 *   done. It has no opener, so it arrives as a `page` event of the context, not as a popup.
 */
export async function openCircuitDetails(
  page: Page,
  { newTab = false }: { newTab?: boolean } = {}
): Promise<Page> {
  const viewDetails = scanConfigResults(page).preview.entity.viewDetails;
  if (!newTab) {
    await viewDetails.click(NO_NAVIGATION);
    await page.waitForURL(DETAILS_PAGE);
    return page;
  }
  const opened = page.context().waitForEvent('page');
  await viewDetails.click({ ...NO_NAVIGATION, modifiers: ['ControlOrMeta'] });
  const details = await opened;
  await details.waitForURL(DETAILS_PAGE);
  return details;
}
