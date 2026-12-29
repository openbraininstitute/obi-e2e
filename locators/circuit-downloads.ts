/** Locators of the download panel that a circuit's card opens. */

import type { Locator, Page } from '@playwright/test';

import { escapeRegExp, untilTestId } from './helpers';
import { cssEscape } from './scan-config';

/** Matches a file size as core-web-app's `formatBytes` prints it, such as "512.3 KB". */
export const FILE_SIZE = /\d+(\.\d+)? (Bytes|KB|MB|GB)/;

/** Name of obi-one's connectivity matrix file. Only a circuit with connected neurons has one. */
export const CONNECTIVITY_MATRIX = 'connectivity_matrix.h5';

/**
 * Returns the locators of the download panel.
 *
 * The test ids come from core-web-app #2188. The visible content is the fallback until every
 * deployment has them.
 */
export function circuitDownloads(page: Page) {
  const panel = page.getByTestId('circuit-download-panel');
  /**
   * The line under each node file that names its population, such as "Node populations:
   * S1nonbarrel_neurons (biophysical nodes)". obi-one writes one population per file.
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
    /** The "Download full circuit" row. It shows the size once a compressed circuit exists. */
    fullCircuit: panel
      .getByTestId('circuit-download-full-circuit')
      .or(untilTestId(panel.locator('#download-header'), 'circuit-download-full-circuit')),
    /**
     * A file in the panel, by its base name, such as "connectivity_matrix.h5".
     *
     * A section with a missing asset shows an error and no file, so finding the name proves that
     * the asset exists.
     */
    file: (name: string): Locator =>
      panel
        .getByTestId('circuit-download-file')
        .and(panel.locator(`[data-file-name="${cssEscape(name)}"]`))
        .or(untilTestId(panel.getByText(name, { exact: true }), 'circuit-download-file')),
    nodePopulations,
    /** The node file line of one population, by the population's name. */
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
