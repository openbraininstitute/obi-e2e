/** The download panel a circuit's card opens. */
import type { Locator, Page } from '@playwright/test';

import { escapeRegExp } from './helpers';

/** A size as core-web-app's formatBytes prints it: "512.3 KB". */
export const FILE_SIZE = /\d+(\.\d+)? (Bytes|KB|MB|GB)/;

/** The file obi-one writes the connectivity matrix of a circuit whose neurons connect to. */
export const CONNECTIVITY_MATRIX = 'connectivity_matrix.h5';

export function circuitDownloads(page: Page) {
  const panel = page.getByTestId('circuit-download-panel');
  /**
   * The line under each node file that names what it holds: "Node populations:
   * S1nonbarrel_neurons (biophysical nodes)". One per file, and obi-one writes
   * each population to a file of its own.
   */
  const nodePopulations = panel.getByText(/^Node populations: /);
  return {
    panel,
    // The panel's only close button; core-web-app gives it a label, not a test id.
    close: panel.getByRole('button', { name: 'Close', exact: true }),
    /**
     * The "Download full circuit" row, which shows the compressed circuit's size
     * and format once the circuit holds one. core-web-app gives the row no test
     * id yet; its element id is the only handle, and it is unique in the panel.
     */
    fullCircuit: panel.locator('#download-header'),
    /**
     * A file the panel lists by name, such as "connectivity_matrix.h5" under
     * "Connectivity matrices". A section whose asset is missing lists no file,
     * only an error, so the name alone says the asset is there.
     */
    file: (name: string): Locator => panel.getByText(name, { exact: true }),
    nodePopulations,
    /** The node file of one population, by its name, followed by its type in brackets. */
    nodePopulation: (name: string): Locator =>
      nodePopulations.filter({
        hasText: new RegExp(`^Node populations: ${escapeRegExp(name)} \\(`),
      }),
  };
}
