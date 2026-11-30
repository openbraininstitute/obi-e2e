/** The nodes table on a circuit's details page. */
import type { Locator, Page } from '@playwright/test';

/**
 * The toggle above the viewer, and the table it opens: one row per neuron.
 *
 * core-web-app gives neither a test id yet. The toggle is named by its label,
 * which turns to "Hide nodes table" once pressed, and the table is the grid
 * with a "Synapse class" column. A cell names its column with `col-id`, the
 * node property it shows.
 */
export function detailsNodesTable(page: Page) {
  const grid = page
    .getByRole('grid')
    .filter({ has: page.getByRole('columnheader', { name: 'Synapse class' }) });
  return {
    show: page.getByRole('button', { name: 'Show nodes table' }),
    grid,
    column: (property: string): Locator => grid.locator(`[role="gridcell"][col-id="${property}"]`),
  };
}
