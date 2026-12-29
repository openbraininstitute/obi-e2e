import type { Page } from '@playwright/test';

/** Returns the path of a project's Credits page. */
export function creditsRoute(labId: string, projectId: string): string {
  return `/app/virtual-lab/${labId}/${projectId}/credits`;
}

/** Column headers of the credit history, in order. */
export const HISTORY_COLUMNS = ['Category', 'Type', 'Member', 'Date'] as const;

/** Title of the last history column. It has no `columnheader` role, so tests match its text. */
export const COST_COLUMN = 'Cost (Credits)';

/** Returns a pattern for a balance in the panel: the label, then an amount with two decimals. */
export function balanceOf(label: string): RegExp {
  return new RegExp(`${label}\\s*[\\d,]+\\.\\d{2}`);
}

/** Locators of the Credits page. */
export function credits(page: Page) {
  const panel = page.getByTestId('project-credits');

  return {
    panel,

    buy: page.getByTestId('buy-credits-btn'),
    transfer: page.getByTestId('transfer-credits-button'),
    pricing: page.getByTestId('credits-pricing-button'),

    historyHeading: page.getByTestId('credits-history-heading'),
    history: page.getByTestId('credits-history'),
    column: (name: string) => panel.getByRole('columnheader', { name }),
    entries: panel
      .getByRole('grid')
      .getByRole('row')
      .filter({ has: page.getByRole('gridcell') }),
  };
}
