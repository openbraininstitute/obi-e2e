/** The download panel a circuit's card opens. */
import type { Locator, Page } from '@playwright/test';

export function circuitDownloads(page: Page) {
  const panel = page.getByTestId('circuit-download-panel');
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
  };
}
