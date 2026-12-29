import { clickUntil } from '@fixtures/interactions';
import { routes } from '@fixtures/routes';
import { AUTHENTICATED } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { columnFilter } from '@locators/column-filter';
import { entityListing } from '@locators/listing';
import type { Page } from '@playwright/test';

import { activityTable, CATEGORY_OPTIONS } from './locators';

/** Skips the test when the project has launched nothing. Waits for the table to load first. */
async function needsAnActivity(page: Page): Promise<void> {
  const { entries, empty } = activityTable(page);

  // first(): any entry proves that the table has loaded.
  await expect(entries.first().or(empty)).toBeVisible();
  test.skip(
    (await entries.count()) === 0,
    'This project has launched nothing, so there is no activity to check.'
  );
}

test.describe('Workflow activities', () => {
  test.beforeEach(async ({ page, workspace }) => {
    await page.goto(routes.workflows(workspace.labId, workspace.projectId));
    await expect(activityTable(page).table).toBeVisible();
  });

  test('The list can be searched and filtered', { tag: AUTHENTICATED }, async ({ page }) => {
    const filter = columnFilter(page);
    const listing = entityListing(page);

    await expect(filter.trigger('Category')).toBeVisible();
    await expect(filter.trigger('Type')).toBeVisible();
    await expect(listing.search).toBeVisible();
    await expect(listing.filters).toBeVisible();
  });

  test(
    'The category filter offers all five categories',
    { tag: AUTHENTICATED },
    async ({ page }) => {
      const filter = columnFilter(page);

      // first(): any choice proves that the filter is open.
      await clickUntil(filter.trigger('Category'), filter.choices.first());

      await expect(filter.choices).toHaveText([...CATEGORY_OPTIONS]);
    }
  );

  test(
    'The type filter offers the types that were launched',
    { tag: AUTHENTICATED },
    async ({ page }) => {
      await needsAnActivity(page);
      const { cells } = activityTable(page);
      const filter = columnFilter(page);

      // first(): the newest activity. Any activity works for this check.
      const category = (await cells('category').first().innerText()).trim();
      const type = (await cells('type').first().innerText()).trim();

      // first(): any choice proves that the filter is open.
      await clickUntil(filter.trigger('Type'), filter.choices.first());

      await expect(filter.choices.filter({ hasText: `${category} · ${type}` })).toBeVisible();
    }
  );

  test(
    'Choosing a category lists only its activities',
    { tag: AUTHENTICATED },
    async ({ page }) => {
      const { cells, empty, entries } = activityTable(page);
      const filter = columnFilter(page);
      const simulate = filter.choices.filter({ hasText: 'Simulate' });

      await clickUntil(filter.trigger('Category'), simulate);
      await simulate.click();

      await expect(cells('category').filter({ hasNotText: 'Simulate' })).toHaveCount(0);
      // first(): any entry proves that the table has loaded.
      await expect(entries.first().or(empty)).toBeVisible();

      await clickUntil(filter.trigger('Category'), simulate);
      await expect(simulate).toHaveAttribute('aria-pressed', 'true');
    }
  );

  test('An activity offers what can be done with it', { tag: AUTHENTICATED }, async ({ page }) => {
    await needsAnActivity(page);

    // first(): the newest activity. Any activity works for this check.
    const { actions, entries } = activityTable(page);
    const first = entries.first();
    await first.click();

    const rowId = await first.getAttribute('row-id');
    // first(): one action is enough.
    await expect(actions(rowId ?? '').first()).toBeVisible();
  });
});
