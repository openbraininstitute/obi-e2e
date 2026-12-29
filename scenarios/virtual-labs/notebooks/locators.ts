import { type Scope, scopeControl } from '@locators/helpers';
import type { Page } from '@playwright/test';

/** Returns the path of a project's Notebooks page. */
export function notebooksRoute(labId: string, projectId: string): string {
  return `/app/virtual-lab/${labId}/${projectId}/notebooks`;
}

/** Column names of the notebook listing, in order. */
export const COLUMNS = [
  'Name',
  'Description',
  'Scale',
  'Contributors',
  'Registration date',
] as const;

/** Properties in the detail panel of a notebook: the label, then the key in its test id. */
export const PROPERTIES = {
  Scale: 'notebook_scale',
  Contributors: 'contribution',
  'Registration date': 'creation_date',
} as const;

/** Locators of the Notebooks page and of the detail panel of a notebook. */
export function notebooks(page: Page) {
  const actions = page.getByTestId('notebook-mini-actions');

  return {
    layout: page.getByTestId('notebooks-layout'),
    openJupyter: page.getByTestId('open-jupyterhub-button'),

    scope: (name: Scope) => scopeControl(page, name),
    row: (name: string) => page.getByTestId(`data-grid-row-${name}`),

    detail: {
      panel: page.getByTestId('mini-viewer'),
      name: page.getByTestId('mini-detail-name'),
      cells: page.getByTestId('notebook-cells-preview'),
      property: (key: string) => page.getByTestId(`mini-detail-property-${key}`),
      actions,
      download: actions.getByTestId('notebook-download-button'),
      run: actions.getByTestId('notebook-run-default-button'),
      viewDetails: actions.getByTestId('notebook-view-details-link'),
    },
  };
}
