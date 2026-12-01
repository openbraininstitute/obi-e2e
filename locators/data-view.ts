/** The entity view page and its mini viewer. */

import type { Page } from '@playwright/test';

const PROPERTY_LABELS: Record<string, string> = {
  mtype: 'M Type',
  etype: 'E Type',
  me_model: 'ME Model',
  eModelScore: 'E Model score',
  temperature_celsius: 'Temperature',
};

function propertyLabel(field: string): RegExp {
  const label = PROPERTY_LABELS[field] ?? field.replaceAll(/([a-z0-9])([A-Z])/g, '$1 $2');
  const parts = label.match(/[a-z]+|[0-9]+/gi) ?? [label];
  return new RegExp(`^${parts.join('[^a-z0-9]*')}`, 'i');
}

export function dataView(page: Page) {
  const mini = page.getByTestId('mini-viewer');
  const actions = page.getByTestId('data-view-actions');

  return {
    close: page.getByTitle('Close', { exact: true }),
    breadcrumbLink: (name: string) => page.getByRole('link', { name, exact: true }),

    /** The action menu of the left panel, on the entity's own page. */
    actions,
    copyId: actions.getByTestId('data-view-action-copy-id'),
    simulate: actions.getByTestId('data-view-action-simulate'),
    download: actions.getByTestId('data-view-action-download'),
    delete: actions.getByTestId('data-view-action-delete'),

    mini,
    miniName: mini.getByTestId('mini-detail-name').or(mini.getByRole('heading', { level: 1 })),
    miniProperty: (field: string) =>
      mini
        .getByTestId(`mini-detail-property-${field}`)
        .or(mini.getByText(propertyLabel(field)))
        .first(),
    miniDownload: mini.getByTestId('mini-detail-download').or(mini.getByTitle('download')),
    viewDetails: mini
      .getByTestId('mini-detail-view-details')
      .or(mini.getByTitle('Go to details page')),

    section: (name: string) => page.getByTestId(name),
  };
}

/**
 * Where a circuit's details page says what it came from: the "Root circuit"
 * among its Overview's details, and its "Related artifacts" tab, which lists
 * its root or its parent, as one of two buttons chooses.
 *
 * core-web-app gives none of the tabs, the buttons or that table a test id
 * yet, so they are found by their words. The Overview draws a detail as its
 * label and its value in one box; the label's text is "Root circuit", and CSS
 * writes it in capitals.
 */
export function circuitLineage(page: Page) {
  const related = page
    .getByRole('grid')
    .getByRole('row')
    .filter({ has: page.getByRole('gridcell') });
  return {
    tab: (name: 'Overview' | 'Related artifacts') => page.getByRole('link', { name, exact: true }),
    root: page
      .getByTestId('metadata-grid')
      .getByText('Root circuit', { exact: true })
      .locator('..'),
    choice: (name: 'Root circuit' | 'Parent circuit') =>
      page.getByRole('button', { name, exact: true }),
    /** Every circuit the chosen relation lists: the header row holds no cell. */
    related,
    relatedNamed: (name: string) =>
      related.filter({ has: page.getByRole('gridcell', { name, exact: true }) }),
  };
}
