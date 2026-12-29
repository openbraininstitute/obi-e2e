import type { Page } from '@playwright/test';

/**
 * Categories of the Workflows page, by the key the app uses.
 *
 * `validate` is missing because the `emodel-validation` feature flag hides it by default.
 */
export const CATEGORIES = ['build', 'simulate', 'extract', 'process', 'optimize'] as const;

/** One category of the Workflows page. */
export type Category = (typeof CATEGORIES)[number];

/**
 * Cards that each category offers: the label of the card and its workflow type.
 *
 * Tests find a card by type, because several cards have the same label: "Single neuron" is the
 * label of both the ME-model and the ME-model circuit. `formerly` is the type that deployments
 * with an older web app still use.
 */
export const TYPES: Record<
  'build' | 'simulate',
  readonly { label: string; type: string; formerly?: string }[]
> = {
  build: [
    // Remove `formerly` when production has the new type (core-web-app #1993).
    {
      label: 'Ion channel',
      type: 'ion-channel-build-campaign',
      formerly: 'ion-channel-modeling-campaign',
    },
    // Remove `formerly` when production has the new type (core-web-app #2015).
    { label: 'Single neuron', type: 'memodel-build-campaign', formerly: 'memodel' },
    {
      label: 'Electron microscopy circuit',
      type: 'em-synapse-mapping-campaign',
    },
  ],
  simulate: [
    { label: 'Single neuron', type: 'single-neuron-simulation' },
    { label: 'Synaptome', type: 'single-neuron-synaptome-simulation' },
  ],
};

/** Column names of the activity table, in order. */
export const ACTIVITY_COLUMNS = [
  'Name',
  'Category',
  'Type',
  'Date',
  'Created by',
  'Status',
  'Actions',
] as const;

/** Locators of the activity table on the Workflows page. */
export function activityTable(page: Page) {
  const table = page.getByTestId('workflow-activities-table');

  return {
    table,
    filters: page.getByTestId('workflow-category-and-type-selector'),
    column: (name: string) => table.getByRole('columnheader', { name }),
  };
}
