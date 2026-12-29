/** Locators of the morphology viewer, the circuit viewer, and the tables beside them. */

import type { Locator, Page } from '@playwright/test';

import { SHOWN } from './helpers';

/** The names of the loading overlay, one for each phase. */
const SCENE_IS_BUSY = /Loading visualization|Downloading nodes|Drawing morphologies/;

/**
 * Returns the visible loading overlays of a scene that is not ready.
 *
 * A viewer can show two at once, so wait with `toHaveCount(0)`. Overlays of a previous page stay
 * mounted but hidden (Next.js Cache Components), and are left out.
 */
export function sceneLoading(page: Page): Locator {
  return page
    .getByTestId('visualization-loading')
    .or(page.getByRole('status', { name: SCENE_IS_BUSY }))
    .filter(SHOWN);
}

/** Returns the locators of the morphology viewer: its scene, modes, settings and buttons. */
export function morphologyViewer(page: Page) {
  return {
    scene: page.getByTestId('viewer-scene'),

    mode: {
      visualization: page.getByTestId('viewer-mode-visualization'),
      dendrogram: page.getByTestId('viewer-mode-dendrogram'),
      image: page.getByTestId('viewer-mode-image'),
    },

    settings: page.getByTestId('viewer-settings'),

    toggle: {
      axons: page.getByTestId('viewer-toggle-axons'),
      scaleBar: page.getByTestId('viewer-toggle-scale-bar'),
      zoomSlider: page.getByTestId('viewer-toggle-zoom-slider'),
      locationLabels: page.getByTestId('viewer-toggle-location-labels'),
      electrodes: page.getByTestId('viewer-toggle-electrodes'),
    },

    slider: {
      neuronOpacity: page.getByTestId('viewer-slider-neuron-opacity'),
      locationMarkerSize: page.getByTestId('viewer-slider-location-marker-size'),
      electrodeSize: page.getByTestId('viewer-slider-electrode-size'),
    },

    zoomSlider: page.getByTestId('viewer-zoom-slider'),

    resetView: page.getByTestId('viewer-reset-view'),
    captureImage: page.getByTestId('viewer-capture-image'),
    fullScreen: page.getByTestId('viewer-full-screen'),
  };
}

/** Returns the locators of the list of locations beside the morphology viewer. */
export function morphologyLocations(page: Page) {
  const rows = page.getByTestId('scan-config-location');

  return {
    panel: page.getByTestId('scan-config-locations'),
    rows,
    row: (index: number): Locator => rows.nth(index),
    sectionId: (index: number): Locator =>
      rows.nth(index).getByTestId('scan-config-location-section'),
    offset: (index: number): Locator => rows.nth(index).getByTestId('scan-config-location-offset'),
    remove: (index: number): Locator => rows.nth(index).getByTestId('scan-config-location-remove'),
  };
}

/**
 * Returns the locators of the circuit viewer in a circuit simulation form.
 *
 * Each menu of its toolbar is a popover with role `dialog` while open.
 */
export function circuitViewer(page: Page) {
  const list = page.getByTestId('color-by-dropdown-list');

  return {
    colourBy: page.getByTestId('color-by-dropdown-trigger'),
    /** A way to colour the cells, by its name in the list: "Mtype", "Layer" or "Etype". */
    colourByOption: (name: string): Locator => list.getByRole('button', { name, exact: true }),
    populations: page.getByTestId('populations-menu-trigger'),
    settings: page.getByTestId('viewer-settings'),
    /** The open popover. Only one is open at a time. */
    dialog: page.getByRole('dialog'),
  };
}

/**
 * Returns the locators of a table of nodes, such as the one under the circuit viewer or a chart.
 *
 * The grid draws its pinned selection column as a separate row, before the row with the values.
 * Both rows carry the same `row-index`. Clicking the pinned cell selects the node.
 *
 * @param scope - The part of the page that holds the table.
 */
export function nodesTable(scope: Locator) {
  const row = (index: number): Locator => scope.locator(`[role="row"][row-index="${index}"]`);

  return {
    // A large count has commas: "Nodes: 2/164,606 selected".
    selection: scope.getByText(/^Nodes: [\d,]+\/[\d,]+ selected/),
    // first(): the pinned selection cell comes before the other cells of the row.
    select: (index: number): Locator => row(index).getByRole('gridcell').first(),
  };
}
