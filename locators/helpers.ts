/** Short helpers for role-based locators. */

import type { Locator, Page } from '@playwright/test';

export const by = {
  button: (page: Page, name: string | RegExp): Locator => page.getByRole('button', { name }),
  link: (page: Page, name: string | RegExp): Locator => page.getByRole('link', { name }),
  heading: (page: Page, name: string | RegExp, level?: number): Locator =>
    page.getByRole('heading', level === undefined ? { name } : { name, level }),
  testId: (page: Page, id: string): Locator => page.getByTestId(id),
};

/** Quotes every character a regular expression gives a meaning to. */
export function escapeRegExp(text: string): string {
  return text.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Only the element on screen. Since core-web-app #2226 (Next.js Cache
 * Components) a page you left stays mounted, hidden, under the next one, and
 * carries the same test ids: the workflows page holds the Data listing you came
 * from, a circuit's details page the campaign that opened it.
 */
export const SHOWN = { visible: true } as const;

/**
 * `fallback`, only on a page where no element carries the test id yet: a
 * deployment from before the id shipped. Staging and production lag the app,
 * so a locator by test id alone would fail there.
 *
 * Pair it with the test id: `page.getByTestId(id).or(untilTestId(fallback, id))`.
 * The fallback then matches nothing once the id is on the page, so the two
 * halves of the `or` never both match, even where the fallback finds another
 * element than the id marks, an ancestor or a descendant. A trailing `*`
 * matches ids by their start, for ids carrying a name: `populations-menu-row-*`.
 *
 * Drop the fallback once every deployment has the id.
 */
export function untilTestId(fallback: Locator, testId: string): Locator {
  const quoted = JSON.stringify(testId.endsWith('*') ? testId.slice(0, -1) : testId);
  const carried = testId.endsWith('*')
    ? `//*[starts-with(@data-testid, ${quoted})]`
    : `//*[@data-testid = ${quoted}]`;
  // Absolute inside the predicate: whether the id is anywhere on the page.
  return fallback.locator(`xpath=self::*[not(${carried})]`);
}
