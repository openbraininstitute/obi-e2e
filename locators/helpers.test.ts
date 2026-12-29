import { afterAll, beforeAll, describe, expect, test } from 'bun:test';

import { type Browser, chromium, type Page } from '@playwright/test';

import { untilTestId } from './helpers';

let browser: Browser;
let page: Page;

beforeAll(async () => {
  browser = await chromium.launch();
  page = await browser.newPage();
});

afterAll(async () => {
  await browser?.close();
});

/**
 * Returns a file row whose fallback matches the text inside it.
 *
 * On a page with the test id, a plain `or` would match both elements and count two.
 */
function row(marked: boolean): string {
  return `<div ${marked ? 'data-testid="circuit-download-file"' : ''}><span>nodes.h5</span></div>`;
}

describe('a fallback kept until the test id ships', () => {
  test('matches where no element carries the id', async () => {
    await page.setContent(row(false));
    const file = page
      .getByTestId('circuit-download-file')
      .or(untilTestId(page.getByText('nodes.h5', { exact: true }), 'circuit-download-file'));
    expect(await file.count()).toBe(1);
  });

  test('gives way to the id, so the pair counts one element', async () => {
    await page.setContent(row(true));
    const file = page
      .getByTestId('circuit-download-file')
      .or(untilTestId(page.getByText('nodes.h5', { exact: true }), 'circuit-download-file'));
    expect(await file.count()).toBe(1);
    expect(await file.getAttribute('data-testid')).toBe('circuit-download-file');
  });

  test('a trailing * matches ids by their start', async () => {
    await page.setContent('<ul><li data-testid="populations-menu-row-VPM">VPM</li></ul>');
    const fallback = untilTestId(page.getByRole('listitem'), 'populations-menu-row-*');
    expect(await fallback.count()).toBe(0);
    await page.setContent('<ul><li>VPM</li></ul>');
    expect(await fallback.count()).toBe(1);
  });
});
