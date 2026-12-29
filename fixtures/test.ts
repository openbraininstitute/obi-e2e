/** The `test` and `expect` every spec imports, instead of those from `@playwright/test`. */

import { test as base, expect } from '@playwright/test';

import { cacheAtlas, releaseAtlas } from './run/atlas-cache';
import { testWorkspace } from './run/env';
import { attachPageProblems, watchPage } from './run/page-problems';

type Workspace = { labId: string; projectId: string };

type Fixtures = {
  workspace: Workspace;
};

/**
 * Playwright's `test` with a `workspace` fixture and a `page` that records its problems.
 *
 * `workspace` holds the ids of the lab and the project this run works in.
 */
export const test = base.extend<Fixtures>({
  // oxlint-disable-next-line no-empty-pattern -- Playwright requires a destructuring pattern
  workspace: async ({}, use) => {
    await use(testWorkspace());
  },

  /**
   * Records failed calls and errors on the page, and attaches them to the report if the test fails.
   */
  page: async ({ page }, use, testInfo) => {
    watchPage(page);
    // After the first fetch, the worker's cache serves the atlas, to reduce the load on entitycore.
    await cacheAtlas(page);
    await use(page);
    try {
      // Attach before releasing the routes: the release drops the calls that are still open.
      await attachPageProblems(page, testInfo);
    } finally {
      await releaseAtlas(page);
    }
  },
});

export { expect };
