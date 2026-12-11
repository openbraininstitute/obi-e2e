/** Opens the details page of the circuit a finished run registered. */
import { scanConfigResults } from '@locators/scan-config';
import type { Page } from '@playwright/test';

import { NO_NAVIGATION } from '../interactions';

const DETAILS_PAGE = /\/data\/view\//;

/**
 * Presses "View details" on the card of the circuit the results show, and
 * returns the page the details open in.
 *
 * In this tab by default: the campaign is then left behind, so a spec does this
 * last. With `newTab`, in a tab of its own, as a modifier click opens a link,
 * and the campaign stays here for its next coordinate. That tab has no opener,
 * so it arrives as a page of the context, not as a popup; close it when done.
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
