import { entityListing, listingError } from '@locators/listing';
import { expect, type Page } from '@playwright/test';

/** Checks that the listing loaded: its table and result count show, and no error does. */
export async function expectListing(page: Page): Promise<void> {
  const listing = entityListing(page);
  const failed = listingError(page);

  await expect(listing.table).toBeVisible();

  await Promise.race([
    expect(listing.resultCount).toBeVisible(),
    failed.waitFor({ state: 'visible' }).then(async () => {
      throw new Error(`The listing did not load: ${(await failed.innerText()).trim()}`);
    }),
  ]);
}

/**
 * Waits for the first row. If the listing shows an error, fails with that error instead.
 *
 * Without the error check, a backend failure would look like a broken locator.
 */
export async function expectRows(page: Page): Promise<void> {
  const listing = entityListing(page);
  const failed = listingError(page);

  await Promise.race([
    expect(listing.cells.first()).toBeVisible(),
    failed.waitFor({ state: 'visible' }).then(async () => {
      throw new Error(`The listing holds no rows: ${(await failed.innerText()).trim()}`);
    }),
  ]);
}
