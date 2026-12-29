import { checkFilter } from '@fixtures/checks/filter';
import { expectListing } from '@fixtures/checks/listing';
import { entitySlug, ExtendedEntitiesTypeDict as Type } from '@fixtures/entity-types';
import { routes } from '@fixtures/routes';
import { toggleCount } from '@fixtures/steps/listing-columns';
import { AUTHENTICATED } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { WIDE_VIEWPORT } from '@fixtures/viewport';
import { entityListing } from '@locators/listing';

const COLUMNS = [
  'Name',
  'Derived circuits',
  'Description',
  'Brain region',
  'Species',
  'Scale',
  'Number of neurons',
  'Number of synapses',
  'Number of connections',
  'Build category',
];

const SHOWN_COLUMNS = [
  'Visibility',
  'Name',
  'Derived circuits',
  'Description',
  'Brain region',
  'Species',
  'Scale',
  'Number of neurons',
  'Number of synapses',
  'Number of connections',
  'Build category',
  'Target simulator',
  'Derivation type',
  'Published in',
  'Experiment date',
  'Lifecycle status',
];

const HIDDEN_COLUMNS: string[] = [
  'Project',
  'Has morphologies',
  'Has point neurons',
  'Has electrical cell models',
  'Has spines',
  'Strain',
  'Subject name',
  'Contributors',
];

const FILTERS = [
  'Name',
  'Brain region',
  'Species',
  'Scale',
  'Number of neurons',
  'Number of synapses',
  'Number of connections',
  'Build category',
  'Target simulator',
  'Derivation type',
  'Published in',
  'Experiment date',
];

test.use(WIDE_VIEWPORT);

test.describe('Circuit listing', () => {
  test.beforeEach(async ({ page, workspace }) => {
    await page.goto(
      routes.dataEntity(workspace.labId, workspace.projectId, entitySlug(Type.Circuit))
    );
    await expectListing(page);
  });

  test('See the Circuit table', { tag: AUTHENTICATED }, async ({ page }) => {
    const listing = entityListing(page);

    for (const column of COLUMNS) {
      await expect(listing.columnHeader(column)).toBeVisible();
    }
  });

  test(
    'The Circuit table offers no columns beyond these',
    { tag: AUTHENTICATED },
    async ({ page }) => {
      const listing = entityListing(page);

      await listing.columns.click();
      await expect(listing.columnsMenu).toBeVisible();

      for (const column of SHOWN_COLUMNS) {
        await expect(listing.columnToggle(column)).toBeChecked();
      }
      for (const column of HIDDEN_COLUMNS) {
        await expect(listing.columnToggle(column)).not.toBeChecked();
      }

      await expect(listing.columnToggles).toHaveCount(toggleCount(SHOWN_COLUMNS, HIDDEN_COLUMNS));
    }
  );

  test('Add a hidden column to the Circuit table', { tag: AUTHENTICATED }, async ({ page }) => {
    const listing = entityListing(page);

    await listing.columns.click();
    await expect(listing.columnsMenu).toBeVisible();

    // Visibility (core-web-app #1998) and the two columns this test always kept stay on.

    for (const column of SHOWN_COLUMNS.slice(3)) {
      await listing.columnToggle(column).click();
    }

    for (const column of HIDDEN_COLUMNS) {
      const toggle = listing.columnToggle(column);

      await toggle.click();
      await expect(toggle).toBeChecked();
      await expect(listing.columnHeader(column)).toBeVisible();

      await toggle.click();
      await expect(toggle).not.toBeChecked();
    }
  });

  test('See the Circuit results', { tag: AUTHENTICATED }, async ({ page }) => {
    const listing = entityListing(page);

    await expect(listing.resultCount).toBeVisible();
    await expect(listing.cells.first()).toBeVisible();
  });

  test('Search the Circuit listing', { tag: AUTHENTICATED }, async ({ page }) => {
    const listing = entityListing(page);
    await expect(listing.cells.first()).toBeVisible();
    const before = await listing.resultCount.innerText();

    await listing.search.fill('zzzz-no-such-entity');
    await expect(listing.resultCount).toHaveText(/^0 results/);

    await listing.search.clear();
    await expect(listing.resultCount).toHaveText(before);
  });

  test('Every Circuit filter narrows the listing', { tag: AUTHENTICATED }, async ({ page }) => {
    test.slow();
    const listing = entityListing(page);
    const derivedCircuits = listing.columnHeader('Derived circuits');
    await expectListing(page);

    // The hierarchy view, where the listing opens, fetches no facets
    // (core-web-app's circuit data source), so only the flat view can filter.
    await expect(derivedCircuits).toBeVisible();
    await expect(async () => {
      if (await derivedCircuits.isVisible()) await listing.viewToggle.click({ timeout: 5_000 });
      await expect(derivedCircuits).toBeHidden({ timeout: 2_000 });
    }, 'The flat view never opened.').toPass({ timeout: 45_000 });

    for (const column of FILTERS) {
      await test.step(column, () => checkFilter(page, column));
    }
  });

  test('Switch between the flat and hierarchy views', { tag: AUTHENTICATED }, async ({ page }) => {
    const listing = entityListing(page);
    const derivedCircuits = listing.columnHeader('Derived circuits');
    const lifecycle = listing.columnHeader('Lifecycle status');

    await expect(derivedCircuits).toBeVisible();

    await listing.viewToggle.click();
    await expect(derivedCircuits).toBeHidden();
    // The last column: the grid draws only the columns in view, and since the
    // Visibility column (core-web-app #1998) this one starts past the right edge.
    await expect(async () => {
      await listing.table.hover();
      await page.mouse.wheel(2_000, 0);
      await expect(lifecycle).toBeVisible({ timeout: 2_000 });
    }).toPass();

    await listing.viewToggle.click();
    await expect(derivedCircuits).toBeVisible();
  });
});
