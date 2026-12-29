import { afterAll, beforeAll, describe, expect, test } from 'bun:test';

import { type Browser, chromium, type Page } from '@playwright/test';

import { circuitProvenance } from './data-view';

let browser: Browser;
let page: Page;

beforeAll(async () => {
  browser = await chromium.launch();
  page = await browser.newPage();
});

afterAll(async () => {
  await browser?.close();
});

function tabs(...buttons: Array<[label: string, id?: string, current?: boolean]>): string {
  return buttons
    .map(
      ([label, id, current]) =>
        `<button ${id ? `data-testid="related-circuits-tab-${id}"` : ''} ${current ? 'aria-current="true"' : ''}>${label}</button>`
    )
    .join('');
}

describe('the "Derived from" choice', () => {
  test('finds the "Derived from" tab', async () => {
    await page.setContent(tabs(['Root circuit', 'root'], ['Derived from', 'derived-from', true]));
    const choice = circuitProvenance(page).choice('Derived from');
    expect(await choice.count()).toBe(1);
    expect(await choice.textContent()).toBe('Derived from');
    expect(await circuitProvenance(page).chosen('Derived from').count()).toBe(1);
  });

  test('finds the "Parent circuit" tab of a deployment from before it', async () => {
    await page.setContent(tabs(['Root circuit', 'root'], ['Parent circuit', 'parent', true]));
    const choice = circuitProvenance(page).choice('Derived from');
    expect(await choice.count()).toBe(1);
    expect(await choice.textContent()).toBe('Parent circuit');
    expect(await circuitProvenance(page).chosen('Derived from').count()).toBe(1);
  });

  test('finds the tab by its words on a deployment without the test ids', async () => {
    await page.setContent(tabs(['Root circuit'], ['Parent circuit']));
    const choice = circuitProvenance(page).choice('Derived from');
    expect(await choice.count()).toBe(1);
    expect(await choice.textContent()).toBe('Parent circuit');
  });

  test('never takes the root tab', async () => {
    await page.setContent(tabs(['Root circuit', 'root', true], ['Derived from', 'derived-from']));
    expect(await circuitProvenance(page).choice('Root circuit').textContent()).toBe('Root circuit');
    expect(await circuitProvenance(page).chosen('Derived from').count()).toBe(0);
  });
});
