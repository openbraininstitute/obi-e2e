import type { Page } from '@playwright/test';

/** Locators of the Data page that only this scenario uses. */
export function dataPageExtras(page: Page) {
  return {
    speciesAtlasGrid: page.getByTestId('all-species-atlas-grid'),
  };
}
