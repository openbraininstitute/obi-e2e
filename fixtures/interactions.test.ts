/**
 * Tests `untilResponsive` on a page with a blocked main thread, and `clickUntil` on a page with and
 * without its button. A busy loop replaces the real WebGL viewer, so the result is repeatable.
 */

import { afterAll, beforeAll, beforeEach, describe, expect, test } from 'bun:test';

import { type Browser, chromium, type Page } from '@playwright/test';

import { clickUntil, untilResponsive } from './interactions';

let browser: Browser;
let page: Page;

beforeAll(async () => {
  browser = await chromium.launch();
});

// A new page for each test: a busy loop keeps running after its test, and would block the next one.
beforeEach(async () => {
  page = await browser.newPage();
});

afterAll(async () => {
  await browser?.close();
});

/**
 * Builds a script that blocks the main thread in `bursts` bursts of `burst` ms, with a pause
 * between them.
 *
 * The code is inside a function because `setContent` reuses the document: a second top-level `let`
 * would be a redeclaration error, and the script would not run.
 */
const busy = (burst: number, bursts: number) => `
  <script>
    (() => {
      let left = ${bursts};
      const hold = () => {
        const until = performance.now() + ${burst};
        while (performance.now() < until);
        if (--left > 0) setTimeout(hold, 0);
      };
      setTimeout(hold, 0);
    })();
  </script>`;

describe('untilResponsive', () => {
  test('returns at once on a page with nothing to do', async () => {
    await page.setContent('<p>idle</p>');
    const started = performance.now();
    await untilResponsive(page, 5_000);
    expect(performance.now() - started).toBeLessThan(1_000);
  });

  test('waits out a thread that is held, then returns', async () => {
    // Four bursts of 700 ms: each frame gap is over the limit until they end.
    await page.setContent(busy(700, 4));
    const started = performance.now();
    await untilResponsive(page, 10_000);
    expect(performance.now() - started).toBeGreaterThanOrEqual(2_500);
  });

  test('fails with its own reason when the thread never frees in time', async () => {
    // Twenty bursts of 700 ms: the page stays blocked long after the deadline.
    await page.setContent(busy(700, 20));
    await expect(untilResponsive(page, 2_000)).rejects.toThrow('The page never came back');
  });
});

describe('clickUntil', () => {
  const PANEL = `
    <button onclick="document.querySelector('p').hidden = false">Open</button>
    <p hidden>Panel</p>`;

  test('clicks, and returns once what the click opens is on screen', async () => {
    await page.setContent(PANEL);
    await clickUntil(page.getByRole('button', { name: 'Open' }), page.getByText('Panel'));
    expect(await page.getByText('Panel').isVisible()).toBe(true);
  });

  test(
    'says the button is missing, not that the page ignored a click',
    async () => {
      // A build that does not have the button at all.
      await page.setContent('<p hidden>Panel</p>');
      await expect(
        clickUntil(page.getByRole('button', { name: 'Open' }), page.getByText('Panel'))
      ).rejects.toThrow('Nothing to click');
    },
    // Without a config, Playwright's assertion timeout is 5 s, the same as Bun's default test
    // timeout.
    15_000
  );
});
