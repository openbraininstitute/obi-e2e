import type { Page } from '@playwright/test';

/**
 * Labels in the category picker.
 *
 * "Validate" is missing because the `emodel-validation` feature flag hides it by default.
 */
export const CATEGORY_OPTIONS = [
  'Build',
  'Simulate',
  'Extract',
  'Process data',
  'Optimize',
] as const;

/** Types in the type picker for "Build", each with its group. */
export const BUILD_TYPES = [
  { group: 'Subcellular', type: 'Ion channel' },
  { group: 'Cellular', type: 'Single neuron' },
  { group: 'Circuit', type: 'Electron microscopy circuit' },
] as const;

/** Types in the type picker for "Simulate". */
export const SIMULATE_TYPES = ['Ion channel', 'Single neuron', 'Synaptome'] as const;

/** Locators of the category and type pickers above the activity table. */
export function activityFilters(page: Page) {
  const selector = page.getByTestId('workflow-category-and-type-selector');

  return {
    selector,
    table: page.getByTestId('workflow-activities-table'),

    category: page.getByTestId('workflow-category-filter'),
    type: page.getByTestId('workflow-type-filter'),

    option: (label: string) => page.getByRole('option', { name: label, exact: true }),
    options: page.getByRole('option'),
    // Exact match: "Cellular" would also match "Subcellular".
    group: (label: string) => page.getByRole('group', { name: label, exact: true }),
  };
}
