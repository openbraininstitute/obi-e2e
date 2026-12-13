/** The entity listing: search, columns, filters, rows, and pages. */

import type { Page } from '@playwright/test';

import { untilTestId } from './helpers';

function startsWith(name: string): RegExp {
  return new RegExp(`^${name.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&')}`);
}

export function listingError(page: Page) {
  return page
    .getByTestId('data-grid-error')
    .or(page.getByText(/An error occurred while fetching|don't have permission to access/i))
    .first();
}

/**
 * Only the listing on screen. Since core-web-app #2226 (Next.js Cache
 * Components) a page you left stays mounted, hidden, under the next one, and
 * its listing carries the same test ids: the workflows page holds the Data
 * listing you came from.
 */
const SHOWN = { visible: true } as const;

export function entityListing(page: Page) {
  const table = page.getByTestId('data-table-container').filter(SHOWN);
  const toolbar = page.getByTestId('data-grid-toolbar').filter(SHOWN);
  const pagination = page.getByTestId('data-grid-pagination').filter(SHOWN);
  const chooser = page.getByTestId('column-chooser-panel');
  const columnsMenu = chooser.or(page.getByRole('tooltip').filter({ hasNot: chooser }));

  return {
    table,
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
    advancedFilters: page.getByTestId('advanced-filters-pane').filter(SHOWN),
    columnsMenu,
    columnToggle: (name: string) =>
      columnsMenu
        .getByTestId(`column-chooser-option-${name}`)
        .or(columnsMenu.getByRole('checkbox', { name, exact: true })),
    columnToggles: columnsMenu.getByRole('checkbox'),
    columnFilter: (column: string) =>
      page
        .getByTestId(`column-filter-trigger-${column}`)
        .or(page.getByRole('button', { name: `Filter ${column}` }))
        .filter(SHOWN),
    columnHeader: (column: string) => table.getByRole('columnheader', { name: startsWith(column) }),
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
    pageSize: page
      .getByTestId('data-grid-page-size')
      .or(page.getByRole('combobox').filter({ hasText: '/ page' }))
      .filter(SHOWN),
    pageLink: (number: number) =>
      pagination.getByRole('listitem').filter({ hasText: new RegExp(`^${number}$`) }),
  };
}
