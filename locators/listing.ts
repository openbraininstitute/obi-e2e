/** Locators of an entity listing: search, columns, filters, rows and pages. */

import type { Page } from '@playwright/test';

import { SHOWN, untilTestId } from './helpers';

function startsWith(name: string): RegExp {
  return new RegExp(`^${name.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&')}`);
}

/** Returns the error a listing shows when it cannot load. */
export function listingError(page: Page) {
  return page
    .getByTestId('data-grid-error')
    .or(page.getByText(/An error occurred while fetching|don't have permission to access/i))
    .filter(SHOWN)
    .first();
}

/** Returns the locators of the visible entity listing. */
export function entityListing(page: Page) {
  const table = page.getByTestId('data-table-container').filter(SHOWN);
  const toolbar = page.getByTestId('data-grid-toolbar').filter(SHOWN);
  const pagination = page.getByTestId('data-grid-pagination').filter(SHOWN);
  const chooser = page.getByTestId('column-chooser-panel');
  const columnsMenu = chooser.or(page.getByRole('tooltip').filter({ hasNot: chooser }));
  const advancedFilters = page.getByTestId('advanced-filters-pane').filter(SHOWN);

  return {
    table,
    /** The rows' public or private marks in the Visibility column (core-web-app #1998). */
    visibilityMarks: (visibility: 'public' | 'private') =>
      table.getByTestId('visibility-mark').and(page.locator(`[data-visibility="${visibility}"]`)),
    toolbar,
    search: toolbar
      .getByTestId('data-grid-search')
      .or(toolbar.getByRole('textbox', { name: 'Search' })),
    filters: page
      .getByTestId('toolbar-pill-filters')
      .or(page.getByRole('button', { name: 'Filters' }))
      .filter(SHOWN),
    columns: page
      .getByTestId('toolbar-pill-columns')
      .or(page.getByRole('button', { name: 'Columns' }))
      .filter(SHOWN),
    viewToggle: page
      .getByTestId('view-toggle')
      .or(page.getByRole('button', { name: 'Toggle view' }))
      .filter(SHOWN),
    advancedFilters,
    /** The additional "ID" filter (core-web-app `recordIdFilter`), sent as `id__in`. */
    idFilter: {
      entry: advancedFilters.getByRole('menuitem', { name: /^ID/ }),
      ids: advancedFilters.getByRole('textbox'),
      apply: advancedFilters
        .getByTestId('column-filter-apply')
        .or(advancedFilters.getByRole('button', { name: 'Apply' })),
    },
    columnsMenu,
    columnToggle: (name: string) =>
      columnsMenu
        .getByTestId(`column-chooser-option-${name}`)
        .or(columnsMenu.getByRole('checkbox', { name, exact: true })),
    columnToggles: columnsMenu.getByRole('checkbox'),
    columnHeader: (column: string) => table.getByRole('columnheader', { name: startsWith(column) }),
    rows: table.getByRole('row'),
    /**
     * The loading overlay, "Loading entities", over rows that are about to be replaced.
     *
     * The page ignores a click on a row under it. The test id comes from core-web-app #2188, and
     * the text is the fallback until every deployment has it.
     */
    loading: table
      .getByTestId('data-grid-loading')
      .or(untilTestId(table.getByText(/^Loading \w+$/), 'data-grid-loading')),
    cells: table.getByRole('gridcell'),
    resultCount: page
      .getByTestId('data-grid-result-count')
      .or(page.getByText(/[\d,]+ results/))
      .filter(SHOWN),

    pagination,
    pageLink: (number: number) =>
      pagination.getByRole('listitem').filter({ hasText: new RegExp(`^${number}$`) }),
  };
}
