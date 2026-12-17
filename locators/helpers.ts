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

/** The half of a listing a test picks from: public data, or the project's own. */
export type Scope = 'public' | 'project';

/**
 * What to click so a listing shows only one scope, and what is on screen once
 * it does.
 *
 * Since core-web-app #1998 the Public / Project tabs are two Visibility toggles
 * in the grid header, one always on. "project" is the Private toggle: a
 * listing shows other projects' public data only, so its private rows are this
 * project's. From both on, a click leaves only the clicked one; from the other
 * one alone it turns both on, so `clickUntil` may take two. The tab stays the
 * fallback until staging and production have #1998.
 */
export function scopeControl(root: Page | Locator, scope: Scope) {
  const [mine, other] = scope === 'public' ? ['public', 'private'] : ['private', 'public'];
  const tab = root.getByTestId(`scope-selector-tab-${scope}`);
  return {
    target: root.getByTestId(`visibility-toggle-${mine}`).or(tab).filter(SHOWN),
    shown: root
      .getByTestId(`visibility-toggle-${other}`)
      .and(root.locator('[aria-pressed="false"]'))
      .or(tab.and(root.locator('[data-state="active"]')))
      .filter(SHOWN),
  };
}
