import type { Page } from '@playwright/test';

/**
 * Values of the category filter, in order.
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

/** Locators of the table of activities. */
export function activityTable(page: Page) {
  const table = page.getByTestId('workflow-activities-table');

  return {
    table,
    // The table has two header rows, so match only the rows with cells.
    entries: table.getByRole('row').filter({ has: page.getByRole('gridcell') }),
    /** The cells of one column, by the id the app gives the column. */
    cells: (column: 'category' | 'type') =>
      table.getByRole('gridcell').and(page.locator(`[col-id="${column}"]`)),
    /**
     * What can be done with one activity.
     *
     * The grid pins the "Actions" column, and draws its cells in a second row with the same id.
     */
    actions: (rowId: string) =>
      table.locator(`[role="row"][row-id="${rowId}"]`).getByTestId(/^workflow-activity-action-/),
    // first(): an empty grid says it twice, once for screen readers.
    empty: table.getByText('No entities to show').first(),
  };
}
