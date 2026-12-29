import type { Page } from '@playwright/test';

/** Locators of the 3D view on the Data page and of the figures beside it. */
export function atlasPanel(page: Page) {
  const view = page.getByTestId('three-d-area');

  return {
    view,
    /**
     * The spinner of the 3D view, shown while the brain meshes load.
     *
     * It has no test id yet, so this matches the image that an antd `Spin` renders.
     */
    viewLoading: view.getByRole('img', { name: 'loading' }),
    resetCamera: page.getByTestId('atlas-reset-camera-button'),

    /** The neuron count, such as "Neurons [N] ~ 24,030,000", or the density when switched. */
    counter: page.getByTestId('total-count-or-density'),
    countOrDensity: page.getByTestId('atlas-density-count-toggle'),

    composition: page.getByTestId('cell-composition-tree-container'),
    /** The error the panel shows instead of the counter when its data fails to load. */
    compositionFailed: page.getByText(/loading data for .* failed/),
  };
}

/** Returns the full text of the counter, label included, with single spaces. */
export async function figure(page: Page): Promise<string> {
  const text = await atlasPanel(page).counter.innerText();
  return text.replace(/\s+/g, ' ').trim();
}
