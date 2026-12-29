/** Locators of an entity's details page and its mini viewer. */

import type { Page } from '@playwright/test';

import { SHOWN, untilTestId } from './helpers';

/** Property labels that cannot be derived from the field name. */
const PROPERTY_LABELS: Record<string, string> = {
  mtype: 'M Type',
  etype: 'E Type',
  me_model: 'ME Model',
  eModelScore: 'E Model score',
  temperature_celsius: 'Temperature',
};

/** Returns a pattern for a property's label. It ignores case and punctuation between words. */
function propertyLabel(field: string): RegExp {
  const label = PROPERTY_LABELS[field] ?? field.replaceAll(/([a-z0-9])([A-Z])/g, '$1 $2');
  const parts = label.match(/[a-z]+|[0-9]+/gi) ?? [label];
  return new RegExp(`^${parts.join('[^a-z0-9]*')}`, 'i');
}

/** Returns the locators of the details page and the mini viewer. */
export function dataView(page: Page) {
  const mini = page.getByTestId('mini-viewer');
  const actions = page.getByTestId('data-view-actions');

  return {
    close: page.getByTitle('Close', { exact: true }),
    breadcrumbLink: (name: string) => page.getByRole('link', { name, exact: true }),

    /** The action menu in the left panel of the entity's own page. */
    actions,
    copyId: actions.getByTestId('data-view-action-copy-id'),
    /** Since core-web-app #2037 it is in the "Start workflow" box above the menu. */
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
 * Returns the locators that show a circuit's origin on its details page.
 *
 * They are the "Root circuit" detail in the Overview, and the "Related artifacts" tab, where one of
 * two inner tabs chooses between the root and the parent. The test ids come from core-web-app
 * #2188; the visible text is the fallback until every deployment has them.
 */
export function circuitProvenance(page: Page) {
  const grid = page
    .getByTestId('related-circuits-grid')
    .or(untilTestId(page.getByRole('grid'), 'related-circuits-grid'));
  // Every circuit in the list. The header row has no gridcell, so it does not match.
  const related = grid.getByRole('row').filter({ has: page.getByRole('gridcell') });
  const choiceId = { 'Root circuit': 'root', 'Parent circuit': 'parent' } as const;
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
    choice: (name: keyof typeof choiceId) => {
      const id = `related-circuits-tab-${choiceId[name]}`;
      return page
        .getByTestId(id)
        .or(untilTestId(page.getByRole('button', { name, exact: true }), id));
    },
    /**
     * The inner tab, only while it is the one shown (`aria-current="true"`).
     *
     * Deployments without the test ids do not mark it. Check `marksChoice` first.
     */
    chosen: (name: keyof typeof choiceId) =>
      page
        .getByTestId(`related-circuits-tab-${choiceId[name]}`)
        .and(page.locator('[aria-current="true"]')),
    /** Matches only on deployments that mark the inner tab shown. */
    marksChoice: page.getByTestId(/^related-circuits-tab-/),
    related,
    relatedNamed: (name: string) =>
      related.filter({ has: page.getByRole('gridcell', { name, exact: true }) }),
  };
}
