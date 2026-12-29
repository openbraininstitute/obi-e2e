/** Helpers for clicks, and for pages whose main thread is busy. */

import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Click option for a click that stays on the same page.
 *
 * After a click, Playwright waits to see whether a navigation starts. The app always loads
 * something in the background, so that wait can last the full 30 s and fail a click that worked.
 * This option removes the wait.
 *
 * - Use it for menus, tabs, dropdown options, checkboxes, and buttons that swap a panel.
 * - Do not use it for a click that opens another page, such as a workflow card, "Use model" or a
 *   link to a details page. That wait is useful there.
 *
 * @example
 * ```ts
 * await option.click({ ...NO_NAVIGATION, force: true });
 * ```
 */
export const NO_NAVIGATION = { noWaitAfter: true } as const;

/**
 * Clicks `target` until `shows` is visible. Use it for the first click after a page load.
 *
 * The server sends a button before React attaches its handlers. A click before that does nothing
 * and raises no error. This helper clicks again only while `shows` is hidden, so it never closes a
 * menu it has just opened.
 *
 * Use it for pickers, panels, menus, and categories that swap the page content. Do not use it for a
 * click that opens a tab (wait for the `popup` event inside `toPass`) or leaves the page: a retry
 * would click again during the navigation.
 *
 * @param shows - An element that only this click makes visible, such as the first option of the
 * picker. If it is already visible, the helper returns without clicking.
 * @throws "Nothing to click" when neither element is on the page within the assertion timeout. "The
 * click never took" when `shows` is still hidden after 45 s of retries.
 *
 * @example
 * ```ts
 * await clickUntil(filters.category, filters.options.first());
 * ```
 */
export async function clickUntil(target: Locator, shows: Locator): Promise<void> {
  // `first()`: one of the two is enough, and both can be on the page at the same time.
  await expect(
    target.or(shows).first(),
    'Nothing to click: neither the target nor what it opens is on the page.'
  ).toBeVisible();

  await expect(async () => {
    if (!(await shows.isVisible())) await target.click({ ...NO_NAVIGATION, timeout: 5_000 });
    await expect(shows).toBeVisible({ timeout: 2_000 });
  }, 'The click never took: the page did not answer it.').toPass({
    timeout: 45_000,
  });
}

/**
 * Test lock for pages that draw a whole brain in WebGL, so only one such test runs at a time.
 *
 * Without a GPU, the drawing uses only the CPU. Several of these tests at once can block a page's
 * main thread for so long that clicks time out. Other tests still run in parallel.
 *
 * @example
 * ```ts
 * test.describe.configure({ lock: WHOLE_BRAIN_SCENE });
 * ```
 */
export const WHOLE_BRAIN_SCENE = 'whole-brain-scene';

/**
 * Longest gap between two frames of a responsive page, in milliseconds.
 *
 * It is much longer than a smooth frame. A page that draws slowly still handles clicks; a page with
 * a blocked main thread can draw nothing for over 30 s.
 */
const IDLE_FRAME_GAP_MS = 500;

/**
 * Number of consecutive quick frames that prove the page is responsive.
 *
 * A page that draws in bursts can produce one or two quick frames between them.
 */
const IDLE_FRAMES = 5;

/**
 * Waits until the main thread of the page is free.
 *
 * A WebGL viewer builds and draws its meshes on the main thread. Without a GPU, this can block the
 * page for tens of seconds after its spinner is gone. Locators and clicks then time out as if the
 * element were missing. Call this just before an interaction with such a page.
 *
 * It measures the time between animation frames, which run only when the thread is free. It returns
 * after `IDLE_FRAMES` consecutive frames, each within `IDLE_FRAME_GAP_MS` of the previous one. An
 * idle page costs only those five frames.
 *
 * @param within - Maximum time to wait, in milliseconds.
 * @throws When the page is still busy after `within`.
 */
export async function untilResponsive(page: Page, within: number): Promise<void> {
  const idle = await page.evaluate(
    ({ gap, frames, deadline }) =>
      new Promise<boolean>((resolve) => {
        const end = performance.now() + deadline;
        let last = performance.now();
        let quick = 0;
        // Use the clock, not the frame's timestamp: a late frame carries the time it was due.
        const tick = () => {
          const now = performance.now();
          quick = now - last <= gap ? quick + 1 : 0;
          last = now;
          if (quick >= frames) resolve(true);
          else if (now > end) resolve(false);
          else requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
    { gap: IDLE_FRAME_GAP_MS, frames: IDLE_FRAMES, deadline: within }
  );

  if (!idle) {
    throw new Error(
      `The page never came back: no ${IDLE_FRAMES} frames in a row within ` +
        `${IDLE_FRAME_GAP_MS} ms of each other in ${within} ms.`
    );
  }
}
