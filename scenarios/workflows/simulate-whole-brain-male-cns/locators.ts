/** Locators that only this scenario uses. */

import type { Locator, Page } from '@playwright/test';

/**
 * The switch in the viewer settings that draws the cells as morphologies.
 *
 * The app shows it only with the `circuit-morphologies` feature flag, and disables it until
 * obi-one has built the morphology pack of the circuit.
 */
export function morphologiesSwitch(page: Page): Locator {
  return page.getByTestId('viewer-toggle-morphologies');
}

/** Locators of the card that opens when a listing row is clicked on the Data page. */
export function entityCard(page: Page) {
  return {
    card: page.getByTestId('mini-viewer'),
    name: page.getByTestId('mini-detail-name'),
    neurons: page.getByTestId('mini-detail-property-number_neurons'),
  };
}

/**
 * Locators of the column filters in the node table of the circuit viewer.
 *
 * The table is an AG Grid without test ids on its headers, so a column is found by its text. An
 * open filter is a popup outside the table, with a search box, "Clear" and one checkbox per value.
 *
 * @param scope - The element that contains the table.
 */
export function nodeTableFilter(scope: Locator) {
  const page = scope.page();

  return {
    open: (column: string): Locator =>
      scope
        .getByRole('columnheader')
        .filter({ hasText: new RegExp(`^\\s*${column}\\s*$`) })
        .getByRole('button', { name: 'Filter' }),
    search: page.getByPlaceholder('Search…'),
    clear: page.getByRole('button', { name: 'Clear', exact: true }),
    value: (value: string): Locator => page.getByRole('checkbox', { name: value, exact: true }),
    /** The count of neurons in the scene, shown when a filter hides some neurons. */
    selected: page.getByText(/of [\d,]+ neurons selected/),
    /** The header checkbox that selects every row in the table. */
    tickAll: scope.getByRole('button', { name: 'Tick every row' }),
    ticked: scope.getByText(/^Nodes: [\d,]+\/[\d,]+ selected/),
    showAll: page.getByRole('button', { name: 'Show every neuron again' }),
  };
}

/**
 * Locators of the 3D player and statistics panel of a spike file.
 *
 * Most of it has no test id yet, so the panel is found by its `data-results-side-panel` attribute
 * and the buttons by their names.
 */
export function spikePlayer(page: Page) {
  const panel = page.locator('[data-results-side-panel]');

  return {
    open: page.getByRole('button', { name: '3D Player · Statistics', exact: true }),
    panel,
    /** The button that opens the viewer settings: opacity, soma size and spike afterglow. */
    settings: panel.getByTestId('viewer-settings'),
    /** The opacity slider in the open settings, from 5% to 100%. Its value is beside its label. */
    opacity: page.getByTestId('viewer-slider-neuron-opacity'),
    /** The play button of the scene. Its name is "Pause" while the replay runs. */
    play: panel.getByRole('button', { name: 'Play', exact: true }),
    pause: panel.getByRole('button', { name: 'Pause', exact: true }),
    /** The bar that replaces the raster column when it is closed. */
    reopenRaster: page.getByRole('button', { name: 'Open Raster and Neuron Table' }),
  };
}

/**
 * Locators of the raster plot of a spike file.
 *
 * @param view - The pane that shows the open file.
 */
export function raster(view: Locator) {
  return {
    // `first()`: the canvas has no test id or role. The first one draws the axes and covers the
    // whole raster, and the renderer adds the plot canvases after it.
    canvas: view.locator('canvas').first(),
    /** The label of a zoom window, such as "21.8–160.6 ms · 59,230 cells". */
    zoomWindow: view.getByText(/ms · [\d,]+ cells/),
    /** The card that opens when the mouse is over a stimulus marker. */
    stimulusCard: view.page().getByText('Click to set the raster to this window'),
  };
}
