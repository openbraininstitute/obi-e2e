/** The entity listing: search, columns, filters, rows, and pages. */

import type { Page } from '@playwright/test';

import { SHOWN, untilTestId } from './helpers';

/** Column names of a deployment from before core-web-app #2267. */
const FORMER_NAMES: Record<string, string> = { 'Derived circuits': 'Subcircuits' };

const namesOf = (column: string) =>
  [column, FORMER_NAMES[column]].filter((name) => name !== undefined);

function startsWith(name: string): RegExp {
  return new RegExp(`^${name.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&')}`);
}

export function listingError(page: Page) {
  return page
    .getByTestId('data-grid-error')
    .or(page.getByText(/An error occurred while fetching|don't have permission to access/i))
    .filter(SHOWN)
    .first();
}

export function entityListing(page: Page) {
  const table = page.getByTestId('data-table-container').filter(SHOWN);
  const toolbar = page.getByTestId('data-grid-toolbar').filter(SHOWN);
  const pagination = page.getByTestId('data-grid-pagination').filter(SHOWN);
  const chooser = page.getByTestId('column-chooser-panel');
  const columnsMenu = chooser.or(page.getByRole('tooltip').filter({ hasNot: chooser }));
  const advancedFilters = page.getByTestId('advanced-filters-pane').filter(SHOWN);

  return {
    table,
    /** Rows marked public or private in the Visibility column (core-web-app #1998). */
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
    columnToggle: (column: string) =>
      namesOf(column)
        .map((name) =>
          columnsMenu
            .getByTestId(`column-chooser-option-${name}`)
            .or(columnsMenu.getByRole('checkbox', { name, exact: true }))
        )
        .reduce((all, one) => all.or(one)),
    columnToggles: columnsMenu.getByRole('checkbox'),
    columnHeader: (column: string) =>
      namesOf(column)
        .map((name) => table.getByRole('columnheader', { name: startsWith(name) }))
        .reduce((all, one) => all.or(one)),
    rows: table.getByRole('row'),
    /**
     * The grid's loading overlay, "Loading entities", drawn over the rows it
     * is about to replace; a click on a row under it does not land. Its test id
     * is from core-web-app #2188, and its words stand in until it ships.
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
