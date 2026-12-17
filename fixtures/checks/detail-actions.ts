/** The detail page's buttons are exactly the set its type is supposed to show. */

import { SHOWN } from '@locators/helpers';
import { expect, type Page } from '@playwright/test';

const PREFIX = 'data-view-action-';

/**
 * The buttons on the open detail page, the action menu and the "Start
 * workflow" box above it, equal `expected`, and each is enabled.
 *
 * Presence is not enough: a button the type grew, or one it lost, both fail.
 * Only shown buttons count: a page left behind stays mounted, hidden, with the
 * same ids (Next.js Cache Components).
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

  // The workflow buttons depend on feature flags, which can arrive after the menu.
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
