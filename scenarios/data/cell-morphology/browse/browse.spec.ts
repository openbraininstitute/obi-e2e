import { checkFilter } from '@fixtures/checks/filter';
import { expectListing } from '@fixtures/checks/listing';
import { checkPagination } from '@fixtures/checks/pagination';
import { entitySlug, ExtendedEntitiesTypeDict as Type } from '@fixtures/entity-types';
import { clickUntil } from '@fixtures/interactions';
import { routes } from '@fixtures/routes';
import { toggleCount } from '@fixtures/steps/listing-columns';
import { AUTHENTICATED } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { WIDE_VIEWPORT } from '@fixtures/viewport';
import { scopeControl } from '@locators/helpers';
import { entityListing } from '@locators/listing';

const COLUMNS = [
  'Preview',
  'Brain region',
  'Species',
  'M-type',
  'Name',
  'Contributors',
  'Registration date',
  'Lifecycle status',
];

const SHOWN_COLUMNS = [
  'Visibility',
  'Preview',
  'Brain region',
  'Species',
  'M-type',
  'Name',
  'Contributors',
  'Registration date',
  'Lifecycle status',
];

const HIDDEN_COLUMNS: string[] = [
  'Project',
  'Generation type',
  'Protocol design',
  'Protocol name',
  'Protocol document',
  'Strain',
  'Subject name',
  'Segmented spines',
];

const FILTERS = [
  'Brain region',
  'Species',
  'M-type',
  'Name',
  'Contributors',
  'Registration date',
  'Lifecycle status',
];

test.use(WIDE_VIEWPORT);

test.describe('Morphology listing', () => {
  test.beforeEach(async ({ page, workspace }) => {
    await page.goto(
      routes.dataEntity(workspace.labId, workspace.projectId, entitySlug(Type.CellMorphology))
    );
    await expectListing(page);
  });

  test('See the Morphology table', { tag: AUTHENTICATED }, async ({ page }) => {
    const listing = entityListing(page);

    for (const column of COLUMNS) {
      await expect(listing.columnHeader(column)).toBeVisible();
    }
  });

  test(
    'The Morphology table offers no columns beyond these',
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

  test('Add a hidden column to the Morphology table', { tag: AUTHENTICATED }, async ({ page }) => {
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

  test('See the Morphology results', { tag: AUTHENTICATED }, async ({ page }) => {
    const listing = entityListing(page);

    await expect(listing.resultCount).toBeVisible();
    await expect(listing.cells.first()).toBeVisible();
  });

  test('Search the Morphology listing', { tag: AUTHENTICATED }, async ({ page }) => {
    const listing = entityListing(page);
    await expect(listing.cells.first()).toBeVisible();
    const before = await listing.resultCount.innerText();

    await listing.search.fill('zzzz-no-such-entity');
    await expect(listing.resultCount).toHaveText(/^0 results/);

    await listing.search.clear();
    await expect(listing.resultCount).toHaveText(before);
  });

  test('Every Morphology filter narrows the listing', { tag: AUTHENTICATED }, async ({ page }) => {
    test.slow();
    await expectListing(page);

    for (const column of FILTERS) {
      await test.step(column, () => checkFilter(page, column));
    }
  });

  test('Page through the Morphology listing', { tag: AUTHENTICATED }, async ({ page }) => {
    await checkPagination(page);
  });

  test("Show only my project's morphologies", { tag: AUTHENTICATED }, async ({ page }) => {
    const listing = entityListing(page);
    const project = scopeControl(page, 'project');
    const publicData = scopeControl(page, 'public');

    await expect(publicData.target).toHaveAttribute('aria-pressed', 'true');
    await expect(project.target).toHaveAttribute('aria-pressed', 'true');

    await clickUntil(project.target, project.shown);

    await expect(publicData.target).toHaveAttribute('aria-pressed', 'false');
    await expect(listing.visibilityMarks('public')).toHaveCount(0);
  });
});
