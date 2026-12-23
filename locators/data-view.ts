/** The entity view page and its mini viewer. */

import type { Page } from '@playwright/test';

import { SHOWN, untilTestId } from './helpers';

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
    /** In the "Start workflow" box above the menu since core-web-app #2037. */
    simulate: page.getByTestId('data-view-action-simulate').filter(SHOWN),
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
 * its root or its parent, as one of two tabs chooses.
 *
 * Found by their test ids (core-web-app #2188). Each falls back to its words
 * until every deployment has the ids. The Overview draws a detail as its label
 * and its value in one box; the label's text is "Root circuit", and CSS writes
 * it in capitals.
 */
export function circuitProvenance(page: Page) {
  const grid = page
    .getByTestId('related-circuits-grid')
    .or(untilTestId(page.getByRole('grid'), 'related-circuits-grid'));
  // Every circuit the chosen relation lists: the header row holds no cell.
  const related = grid.getByRole('row').filter({ has: page.getByRole('gridcell') });
  const choices = {
    'Root circuit': { ids: ['root'], words: ['Root circuit'] },
    'Derived from': { ids: ['derived-from', 'parent'], words: ['Derived from', 'Parent circuit'] },
  } as const;
  const byIds = (name: keyof typeof choices) =>
    choices[name].ids
      .map((id) => page.getByTestId(`related-circuits-tab-${id}`))
      .reduce((all, one) => all.or(one));
  const byWords = (name: keyof typeof choices) =>
    choices[name].words
      .map((words) => page.getByRole('button', { name: words, exact: true }))
      .reduce((all, one) => all.or(one));
  return {
    tab: (name: 'Overview' | 'Related artifacts') => {
      const id = `data-view-tab-${name === 'Overview' ? 'overview' : 'related-artifacts'}`;
      return page
        .getByTestId(id)
        .or(untilTestId(page.getByRole('link', { name, exact: true }), id));
    },
    root: page
      .getByTestId('metadata-field-root_circuit_id')
      .or(
        untilTestId(
          page
            .getByTestId('metadata-grid')
            .getByText('Root circuit', { exact: true })
            .locator('..'),
          'metadata-field-root_circuit_id'
        )
      ),
    choice: (name: keyof typeof choices) =>
      byIds(name).or(untilTestId(byWords(name), 'related-circuits-tab-*')),
    /**
     * The tab marked as the one shown, `aria-current="true"`. Only a deployment
     * with the test ids marks it, so it says nothing on one from before them.
     */
    chosen: (name: keyof typeof choices) => byIds(name).and(page.locator('[aria-current="true"]')),
    /** Whether this page marks the tab shown: a deployment with the test ids. */
    marksChoice: page.getByTestId(/^related-circuits-tab-/),
    related,
    relatedNamed: (name: string) =>
      related.filter({ has: page.getByRole('gridcell', { name, exact: true }) }),
  };
}
