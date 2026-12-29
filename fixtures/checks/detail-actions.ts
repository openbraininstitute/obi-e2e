/** Checks the action buttons of an entity's details page. */

import { SHOWN } from '@locators/helpers';
import { expect, type Page } from '@playwright/test';

const PREFIX = 'data-view-action-';

/**
 * Checks that the open details page shows exactly the `expected` buttons, all enabled.
 *
 * This covers the action menu and the "Start workflow" box above it. Only visible buttons count,
 * because Next.js keeps the previous page mounted but hidden, with the same ids.
 *
 * @param expected - Button ids without the `data-view-action-` prefix, or null when the page must
 *   have no action menu.
 */
export async function expectDetailActions(
  page: Page,
  expected: readonly string[] | null
): Promise<void> {
  const buttons = page.locator(`[data-testid^="${PREFIX}"]`).filter(SHOWN);
  if (expected === null) {
    await expect(
      page.getByTestId('data-view-actions').filter(SHOWN),
      'This page should not have an action menu.'
    ).toHaveCount(0);
    await expect(buttons).toHaveCount(0);
    return;
  }
  await expect(page.getByTestId('data-view-actions').filter(SHOWN)).toBeVisible();

  // Poll, because the workflow buttons depend on feature flags that can arrive after the menu.
  await expect
    .poll(
      async () =>
        (
          await buttons.evaluateAll((elements) =>
            elements.map((element) => element.getAttribute('data-testid') ?? '')
          )
        )
          .map((id) => id.slice(PREFIX.length))
          .toSorted(),
      'The detail page shows other buttons than its type should.'
    )
    .toEqual(expected.toSorted());

  for (const id of expected) {
    await expect(page.getByTestId(PREFIX + id).filter(SHOWN)).toBeEnabled();
  }
}
