/** Helpers shared by the locator modules. */

import type { Locator, Page } from '@playwright/test';

/** Short forms of the common Playwright queries. */
export const by = {
  button: (page: Page, name: string | RegExp): Locator => page.getByRole('button', { name }),
  link: (page: Page, name: string | RegExp): Locator => page.getByRole('link', { name }),
  heading: (page: Page, name: string | RegExp, level?: number): Locator =>
    page.getByRole('heading', level === undefined ? { name } : { name, level }),
  testId: (page: Page, id: string): Locator => page.getByTestId(id),
};

/** Escapes the characters that have a special meaning in a regular expression. */
export function escapeRegExp(text: string): string {
  return text.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Filter that keeps only visible elements: `locator.filter(SHOWN)`.
 *
 * Since core-web-app #2226 (Next.js Cache Components), the previous page stays mounted but hidden,
 * with the same test ids. Without this filter a locator can match both pages.
 */
export const SHOWN = { visible: true } as const;

/**
 * Returns `fallback`, but only while no element on the page carries the test id.
 *
 * Staging and production can run an older app that lacks a new test id. Pair both locators with
 * `.or()`. They never match together, even when the fallback is a parent or child of the marked
 * element. Remove the fallback once every deployment has the test id.
 *
 * @param testId - The exact id, or a prefix that ends with `*`, such as `populations-menu-row-*`.
 *
 * @example
 * ```ts
 * page.getByTestId(id).or(untilTestId(page.getByRole('grid'), id));
 * ```
 */
export function untilTestId(fallback: Locator, testId: string): Locator {
  const quoted = JSON.stringify(testId.endsWith('*') ? testId.slice(0, -1) : testId);
  const carried = testId.endsWith('*')
    ? `//*[starts-with(@data-testid, ${quoted})]`
    : `//*[@data-testid = ${quoted}]`;
  // The path in the predicate is absolute, so it searches the whole page for the id.
  return fallback.locator(`xpath=self::*[not(${carried})]`);
}

/** Which entities a listing shows: public ones, or the project's own. */
export type Scope = 'public' | 'project';

/**
 * Returns what to click so a listing shows only one scope, and what is visible once it does.
 *
 * The grid header has two Visibility toggles (core-web-app #1998), and one is always on. "project"
 * is the Private toggle: a listing never shows private data of other projects.
 *
 * Use it with `clickUntil`. With both toggles on, one click leaves only the clicked one. With only
 * the other one on, the first click turns both on, so it takes two.
 */
export function scopeControl(root: Page | Locator, scope: Scope) {
  const [mine, other] = scope === 'public' ? ['public', 'private'] : ['private', 'public'];
  return {
    target: root.getByTestId(`visibility-toggle-${mine}`).filter(SHOWN),
    shown: root
      .getByTestId(`visibility-toggle-${other}`)
      .and(root.locator('[aria-pressed="false"]'))
      .filter(SHOWN),
  };
}
