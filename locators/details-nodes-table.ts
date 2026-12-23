/** The nodes table on a circuit's details page, and the populations it shows. */
import type { Locator, Page } from '@playwright/test';

import { SHOWN, untilTestId } from './helpers';
import { cssEscape } from './scan-config';

/**
 * The table in its pane under the viewer, open from the start (core-web-app
 * #2265): one row per neuron of the population the menu has chosen.
 *
 * Found by its test id (core-web-app #2188). It falls back to its role until
 * every deployment has the id: the grid with a "Synapse class" column. A cell
 * names its column with `col-id`, the node property it shows.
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
  /** Every population's row, one per population, drawn or not. */
  const rows = menu
    .getByTestId(/^populations-menu-row-/)
    .or(untilTestId(menu.getByRole('listitem'), 'populations-menu-row-*'));
  /**
   * A population's rows of one type. The id carries the type of every
   * population; the fallback reads the tag the row shows, which a population
   * with no positions replaces with "no positions".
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
    grid,
    column: (property: string): Locator =>
      grid.locator(`[role="gridcell"][col-id="${cssEscape(property)}"]`),
    /**
     * How many of the chosen population's nodes are ticked, and how many are on
     * show: "0/20 selected" over "20/20 showing", two spans with nothing between.
     */
    count: page.getByTestId('circuit-nodes-count').filter(SHOWN),
    /** The button that opens the populations menu. */
    menuTrigger: page.getByTestId('populations-menu-trigger').filter(SHOWN),
    menu,
    ofType,
    rows,
    /**
     * One population's row, by its name. The fallback finds it by its checkbox,
     * labelled "Show <name>", also where the population has no positions to draw.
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
     * The button that puts a population in the table. The fallback takes the
     * first of its row's buttons: the checkbox before it is an input, and
     * "Only" comes after it.
     */
    choose: (type: string): Locator =>
      ofType(type)
        .getByTestId(/^populations-menu-choose-/)
        .or(untilTestId(ofType(type).getByRole('button').first(), 'populations-menu-choose-*')),
  };
}
