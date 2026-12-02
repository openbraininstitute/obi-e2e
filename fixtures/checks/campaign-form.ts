/** What an incomplete scan config form does with its Generate button. */

import { NO_NAVIGATION } from '@fixtures/interactions';
import { scanConfigEditor } from '@locators/scan-config';
import { expect, type Page } from '@playwright/test';

/**
 * The open form cannot generate a campaign yet.
 *
 * A form missing a block keeps Generate disabled. Since core-web-app #2106 a
 * form missing only its name and description enables it: pressing it asks for
 * both, and the dialog's own button refuses until they are given. A build from
 * before that (production, until its next release) counts the name with the
 * rest and keeps Generate disabled, which the first branch covers.
 */
export async function expectWillNotGenerate(page: Page): Promise<void> {
  const editor = scanConfigEditor(page);

  if (await editor.submit.isDisabled()) return;

  await editor.submit.click(NO_NAVIGATION);
  await expect(editor.campaignInfo.submit).toBeDisabled();
}
