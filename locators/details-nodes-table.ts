/** The nodes table on a circuit's details page, and the populations it shows. */
import type { Locator, Page } from '@playwright/test';

/**
 * The toggle above the viewer, and the table it opens: one row per neuron of
 * the population the menu has chosen.
 *
 * core-web-app gives none of the toggle, the table, the count or a menu row a
 * test id yet. The toggle is named by its label, which turns to "Hide nodes
 * table" once pressed, and the table is the grid with a "Synapse class" column.
 * A cell names its column with `col-id`, the node property it shows.
 */
export function detailsNodesTable(page: Page) {
  const grid = page
    .getByRole('grid')
    .filter({ has: page.getByRole('columnheader', { name: 'Synapse class' }) });
  const menu = page.getByTestId('populations-menu-content');
  /** A population's row, which tags it with its type once the table is open. */
  const ofType = (type: string): Locator =>
    menu.getByRole('listitem').filter({ has: page.getByText(type, { exact: true }) });

  return {
    show: page.getByRole('button', { name: 'Show nodes table' }),
    grid,
    column: (property: string): Locator => grid.locator(`[role="gridcell"][col-id="${property}"]`),
    /** How many nodes the chosen population holds: "20 nodes". */
    count: page.getByText(/^[\d,]+ nodes$/),
    populations: page.getByTestId('populations-menu-trigger'),
    menu,
    /** The rows of every population of one type: "biophysical", "point_process", "virtual". */
    ofType,
    /** Every population's row, one per population, drawn or not. */
    rows: menu.getByRole('listitem'),
    /**
     * One population's row, by its name. Its checkbox is labelled "Show <name>",
     * also where the population has no positions to draw and the box is disabled.
     */
    named: (name: string): Locator =>
      menu
        .getByRole('listitem')
        .filter({ has: page.getByRole('checkbox', { name: `Show ${name}`, exact: true }) }),
    /**
     * The button that puts a population in the table. The first of its row: the
     * checkbox before it is an input, and "Only" comes after it.
     */
    choose: (type: string): Locator => ofType(type).getByRole('button').first(),
  };
}
