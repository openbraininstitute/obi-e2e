import { NO_NAVIGATION, untilResponsive, WHOLE_BRAIN_SCENE } from '@fixtures/interactions';
import { AUTHENTICATED } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import type { Page } from '@playwright/test';

import { atlasPanel, figure } from './locators';
import { mouseAtlasRoute } from './mouse';

const A_COUNT = /Neurons \[N\][\s~]*[\d,]+/;
const A_DENSITY = /Neurons \[\/mm3\][\s~]*[\d,]+/;

/**
 * Maximum time for the page to finish loading and drawing, in milliseconds.
 *
 * The page downloads an 8.7 MB composition summary and draws one WebGL mesh per brain region, all
 * on the main thread. This usually takes 10 s, but up to 101 s on a CI runner without a GPU. A
 * click during that time hangs.
 *
 * The spinner disappears when the meshes are loaded, before they are drawn. So the tests also call
 * `untilResponsive` before the first action and before each switch, which redraws the whole brain.
 */
const SETTLES_WITHIN = 150_000;

/** Clicks the count/density switch when the page can respond. */
async function flip(page: Page): Promise<void> {
  await untilResponsive(page, SETTLES_WITHIN);
  await atlasPanel(page).countOrDensity.click(NO_NAVIGATION);
}

test.describe.configure({ lock: WHOLE_BRAIN_SCENE });

test.describe('The atlas and its neuron counts', () => {
  test.beforeEach(async ({ page, workspace }) => {
    // Loading can take longer than the default test timeout: see `SETTLES_WITHIN`.
    test.slow();

    await page.goto(await mouseAtlasRoute(workspace.labId, workspace.projectId));

    const atlas = atlasPanel(page);
    await expect(atlas.view).toBeVisible();
    // Wait for the figures and the 3D view in parallel, so both share one timeout.
    await Promise.all([
      // Also accept the error message, so a failed request is reported at once, not after the
      // timeout.
      expect(atlas.counter.or(atlas.compositionFailed)).toBeVisible({ timeout: SETTLES_WITHIN }),
      expect(atlas.viewLoading).toHaveCount(0, { timeout: SETTLES_WITHIN }),
    ]);
    if (await atlas.compositionFailed.isVisible()) {
      throw new Error(
        `The composition panel gave up: "${await atlas.compositionFailed.innerText()}".`
      );
    }
    await untilResponsive(page, SETTLES_WITHIN);
  });

  test(
    "The 3D view opens with the region's neuron count",
    { tag: AUTHENTICATED },
    async ({ page }) => {
      const atlas = atlasPanel(page);

      await expect(atlas.view).toBeVisible();
      await expect(atlas.counter).toBeVisible();
      await expect(atlas.counter).toHaveText(A_COUNT);
      await expect(atlas.resetCamera).toBeVisible();
    }
  );

  test('The switch turns the count into a density', { tag: AUTHENTICATED }, async ({ page }) => {
    const atlas = atlasPanel(page);

    await expect(atlas.counter).toHaveText(A_COUNT);
    const noted = await figure(page);

    await flip(page);

    await expect(atlas.countOrDensity).toHaveAttribute('aria-checked', 'true');
    await expect(atlas.counter).toHaveText(A_DENSITY);
    expect(await figure(page)).not.toBe(noted);
  });

  test(
    'The switch turns the density back into a count',
    { tag: AUTHENTICATED },
    async ({ page }) => {
      const atlas = atlasPanel(page);

      await expect(atlas.counter).toHaveText(A_COUNT);
      const noted = await figure(page);

      await flip(page);
      await expect(atlas.counter).toHaveText(A_DENSITY);

      await flip(page);

      await expect(atlas.countOrDensity).toHaveAttribute('aria-checked', 'false');
      await expect(atlas.counter).toHaveText(A_COUNT);
      expect(await figure(page)).toBe(noted);
    }
  );

  test('The region is broken down by cell type', { tag: AUTHENTICATED }, async ({ page }) => {
    const atlas = atlasPanel(page);

    await expect(atlas.composition).toBeVisible();
    await expect(atlas.composition).toContainText('M-TYPES');

    // Each cell type has its number of cells beside it.
    await expect(atlas.composition).toHaveText(/[A-Z][\w-]*\s*[\d,]+/);
  });
});
