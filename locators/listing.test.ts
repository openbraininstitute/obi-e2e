import { afterAll, beforeAll, describe, expect, test } from 'bun:test';

import { type Browser, chromium, type Page } from '@playwright/test';

import { entityListing } from './listing';

let browser: Browser;
let page: Page;

beforeAll(async () => {
  browser = await chromium.launch();
  page = await browser.newPage();
});

afterAll(async () => {
  await browser?.close();
});

const listing = (column: string) => `
  <div data-testid="data-table-container" role="table">
    <div role="row"><span role="columnheader">Name</span><span role="columnheader">${column}</span></div>
  </div>
  <div data-testid="column-chooser-panel">
    <label><input type="checkbox" />Name</label><label><input type="checkbox" />${column}</label>
  </div>`;

describe('the "Derived circuits" column', () => {
  for (const column of ['Derived circuits', 'Subcircuits']) {
    test(`is found when it is named "${column}"`, async () => {
      await page.setContent(listing(column));
      const { columnHeader, columnToggle } = entityListing(page);
      expect(await columnHeader('Derived circuits').textContent()).toBe(column);
      expect(await columnToggle('Derived circuits').count()).toBe(1);
      expect(await columnHeader('Name').count()).toBe(1);
    });
  }
});
