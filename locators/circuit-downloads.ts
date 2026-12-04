/** The download panel a circuit's card opens. */
import type { Locator, Page } from '@playwright/test';

import { escapeRegExp, untilTestId } from './helpers';
import { cssEscape } from './scan-config';

/** A size as core-web-app's formatBytes prints it: "512.3 KB". */
export const FILE_SIZE = /\d+(\.\d+)? (Bytes|KB|MB|GB)/;

/** The file obi-one writes the connectivity matrix of a circuit whose neurons connect to. */
export const CONNECTIVITY_MATRIX = 'connectivity_matrix.h5';

/**
 * The panel by its test ids (core-web-app #2188). Each falls back to what the
 * panel shows, until every deployment has the ids.
 */
export function circuitDownloads(page: Page) {
  const panel = page.getByTestId('circuit-download-panel');
  /**
   * The line under each node file that names what it holds: "Node populations:
   * S1nonbarrel_neurons (biophysical nodes)". One per file, and obi-one writes
   * each population to a file of its own.
   */
  const nodePopulations = panel
    .getByTestId('circuit-download-node-population')
    .or(untilTestId(panel.getByText(/^Node populations: /), 'circuit-download-node-population'));
  return {
    panel,
    close: panel
      .getByTestId('circuit-download-panel-close')
      .or(
        untilTestId(
          panel.getByRole('button', { name: 'Close', exact: true }),
          'circuit-download-panel-close'
        )
      ),
    /**
     * The "Download full circuit" row, which shows the compressed circuit's size
     * and format once the circuit holds one.
     */
    fullCircuit: panel
      .getByTestId('circuit-download-full-circuit')
      .or(untilTestId(panel.locator('#download-header'), 'circuit-download-full-circuit')),
    /**
     * A file the panel lists, by its base name, such as "connectivity_matrix.h5"
     * under "Connectivity matrices". A section whose asset is missing lists no
     * file, only an error, so the name alone says the asset is there.
     */
    file: (name: string): Locator =>
      panel
        .getByTestId('circuit-download-file')
        .and(panel.locator(`[data-file-name="${cssEscape(name)}"]`))
        .or(untilTestId(panel.getByText(name, { exact: true }), 'circuit-download-file')),
    nodePopulations,
    /** The node file of one population, by its name. */
    nodePopulation: (name: string): Locator =>
      panel
        .getByTestId('circuit-download-node-population')
        .and(panel.locator(`[data-population="${cssEscape(name)}"]`))
        .or(
          untilTestId(
            panel.getByText(new RegExp(`^Node populations: ${escapeRegExp(name)} \\(`)),
            'circuit-download-node-population'
          )
        ),
  };
}
