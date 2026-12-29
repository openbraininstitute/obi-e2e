/** Locators of the nodes table on a circuit's details page, and of its populations menu. */

import type { Locator, Page } from '@playwright/test';

import { SHOWN, untilTestId } from './helpers';
import { cssEscape } from './scan-config';

/**
 * Returns the locators of the nodes table, which has one row per neuron of the chosen population.
 *
 * The test ids come from core-web-app #2188. The label, role or text is the fallback until every
 * deployment has them. `show` stops matching by its label once the table is open, because the
 * label becomes "Hide nodes table". The fallback for the table is the grid with a "Synapse class"
 * column.
 */
export function detailsNodesTable(page: Page) {
  const grid = page
    .getByTestId('circuit-nodes-grid')
    .or(
      untilTestId(
        page
          .getByRole('grid')
          .filter({ has: page.getByRole('columnheader', { name: 'Synapse class' }) }),
        'circuit-nodes-grid'
      )
    )
    .filter(SHOWN);
  const menu = page.getByTestId('populations-menu-content');
  /** The rows of the populations menu, one per population, with or without positions to draw. */
  const rows = menu
    .getByTestId(/^populations-menu-row-/)
    .or(untilTestId(menu.getByRole('listitem'), 'populations-menu-row-*'));
  /**
   * Returns the menu rows of one population type.
   *
   * The fallback reads the type from the row's tag. It misses a population with no positions,
   * whose tag reads "no positions".
   */
  const ofType = (type: string): Locator =>
    rows
      .and(menu.locator(`[data-population-type="${cssEscape(type)}"]`))
      .or(
        untilTestId(
          rows.filter({ has: page.getByText(type, { exact: true }) }),
          'populations-menu-row-*'
        )
      );

  return {
    show: page
      .getByTestId('viewer-nodes-table-toggle')
      .or(
        untilTestId(
          page.getByRole('button', { name: 'Show nodes table' }),
          'viewer-nodes-table-toggle'
        )
      )
      .filter(SHOWN),
    grid,
    /** The cells of one column, by the node property it shows. */
    column: (property: string): Locator =>
      grid.locator(`[role="gridcell"][col-id="${cssEscape(property)}"]`),
    /** The number of nodes in the chosen population, such as "20 nodes". */
    count: page
      .getByTestId('circuit-nodes-count')
      .or(untilTestId(page.getByText(/^[\d,]+ nodes$/), 'circuit-nodes-count'))
      .filter(SHOWN),
    /** The button that opens the populations menu. */
    menuTrigger: page.getByTestId('populations-menu-trigger').filter(SHOWN),
    menu,
    ofType,
    rows,
    /**
     * The menu row of one population, by name.
     *
     * The fallback finds it by its checkbox, "Show <name>", which exists even when the population
     * has no positions.
     */
    named: (name: string): Locator =>
      menu.getByTestId(`populations-menu-row-${name}`).or(
        untilTestId(
          rows.filter({
            has: page.getByRole('checkbox', { name: `Show ${name}`, exact: true }),
          }),
          'populations-menu-row-*'
        )
      ),
    /**
     * The button that shows a population in the table.
     *
     * The fallback takes the first button of the row: the checkbox before it is an input, and the
     * "Only" button comes after it.
     */
    choose: (type: string): Locator =>
      ofType(type)
        .getByTestId(/^populations-menu-choose-/)
        .or(untilTestId(ofType(type).getByRole('button').first(), 'populations-menu-choose-*')),
  };
}
