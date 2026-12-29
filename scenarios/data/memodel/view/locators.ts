import { scanConfigControl, scanConfigField } from '@locators/scan-config';
import type { Locator, Page } from '@playwright/test';

/** Locators of the ME-model details page. */
export function memodelViewLocators(page: Page) {
  return {
    /** The control of one field in the Info block of the campaign. */
    campaignField: (key: string): Locator =>
      scanConfigControl(scanConfigField(page.getByTestId('scan-config-block-info'), key)),
  };
}
