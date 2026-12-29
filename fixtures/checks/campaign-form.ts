/** Checks the Generate button of an incomplete scan config form. */

import { NO_NAVIGATION } from '@fixtures/interactions';
import { scanConfigEditor } from '@locators/scan-config';
import { expect, type Page } from '@playwright/test';

/**
 * Checks that the open form cannot generate a campaign yet.
 *
 * A form with a missing block keeps Generate disabled. Since core-web-app #2106, a form that lacks
 * only its name and description enables Generate, which opens a dialog whose button stays disabled
 * until both are filled. Older builds keep Generate disabled in that case too.
 */
export async function expectWillNotGenerate(page: Page): Promise<void> {
  const editor = scanConfigEditor(page);

  if (await editor.submit.isDisabled()) return;

  await editor.submit.click(NO_NAVIGATION);
  await expect(editor.campaignInfo.submit).toBeDisabled();
}
