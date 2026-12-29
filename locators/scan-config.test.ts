/**
 * Tests for the scan-config locators that fail silently when they match the wrong element.
 *
 * In a campaign such a failure looks like an element that never appeared. The HTML here copies what
 * the app renders.
 */

import { afterAll, beforeAll, describe, expect, test } from 'bun:test';

import { type Browser, chromium, type Page } from '@playwright/test';

import {
  neuronIdCount,
  scanConfigControl,
  scanConfigEditor,
  scanConfigField,
  scanConfigOptions,
} from './scan-config';

let browser: Browser;
let page: Page;

beforeAll(async () => {
  browser = await chromium.launch();
  page = await browser.newPage();
});

afterAll(async () => {
  await browser?.close();
});

describe('the block being edited', () => {
  // Two nested elements can carry `scan-config-middle-content`: older builds of core-web-app set it
  // on the column and on the block list inside it.
  const twoColumnsOneBlock = `
    <div id="scan-config-controls-middle" data-testid="scan-config-middle-content">
      <div id="scan-config-middle-content" data-testid="scan-config-middle-content">
        <div data-scan-config-block="block_single" data-testid="scan-config-block-info">
          <div data-testid="scan-config-field-campaign_name">Campaign Name</div>
        </div>
      </div>
    </div>`;

  test('is found by the name the app gives it, not by a bare "scan-config-block"', async () => {
    await page.setContent(twoColumnsOneBlock);
    const editor = scanConfigEditor(page);

    expect(await editor.block().count()).toBe(1);
    // The app never renders the bare id.
    expect(await page.getByTestId('scan-config-block').count()).toBe(0);
  });

  // `isVisible()` throws when a locator matches two elements, so it checks strictness here.
  test('stays strict while two elements share the column id', async () => {
    await page.setContent(twoColumnsOneBlock);
    const editor = scanConfigEditor(page);

    expect(await editor.block().isVisible()).toBe(true);
    expect(await scanConfigField(editor.block(), 'campaign_name').innerText()).toBe(
      'Campaign Name'
    );
  });

  test('is found for a dictionary entry, which is named after the entry too', async () => {
    await page.setContent(`
      <div data-testid="scan-config-middle-content">
        <div data-scan-config-block="block_single" data-testid="scan-config-block-neuron_sets-Neuron set 1">entry</div>
      </div>`);

    expect(await scanConfigEditor(page).block().isVisible()).toBe(true);
  });

  // An older deployment has the block's test id but not the column's. Scoping the block to the
  // column would then match nothing.
  test('is found on a deployment whose column carries no test id', async () => {
    await page.setContent(`
      <div id="scan-config-middle-content">
        <div data-scan-config-block="block_single" data-testid="scan-config-block-info">
          <div data-testid="scan-config-field-campaign_name">Campaign Name</div>
        </div>
      </div>`);

    expect(await scanConfigEditor(page).block().isVisible()).toBe(true);
  });

  // The dictionary and union wrappers also carry `data-scan-config-block`. Only the block root
  // carries both marks.
  test('is the block root, not the dictionary wrapper around it', async () => {
    await page.setContent(`
      <div id="scan-config-middle-content">
        <div data-scan-config-block="block_dictionary">
          <div data-scan-config-block="block_single" data-testid="scan-config-block-neuron_sets-Neuron set 1">entry</div>
        </div>
      </div>`);

    const block = scanConfigEditor(page).block();
    expect(await block.count()).toBe(1);
    expect(await block.getAttribute('data-scan-config-block')).toBe('block_single');
  });
});

async function optionFor(field: string, label: string) {
  const block = scanConfigEditor(page).block();
  const control = scanConfigControl(scanConfigField(block, field));
  return (await scanConfigOptions(control)).option(label);
}

describe('the options one control offers', () => {
  // Two reference fields both offer "Distribution 1". antd renders each dropdown under `<body>`,
  // outside its field, so the label alone matches both.
  const twoDropdownsSameLabel = `
    <div data-testid="scan-config-middle-content">
      <div data-scan-config-block="block_single" data-testid="scan-config-block-synaptic_models">
        <div data-testid="scan-config-field-delay_distribution">
          <div data-testid="scan-config-control" data-scan-config-options="delay"></div>
        </div>
        <div data-testid="scan-config-field-conductance_distribution">
          <div data-testid="scan-config-control" data-scan-config-options="conductance"></div>
        </div>
      </div>
    </div>
    <div>
      <span data-testid="scan-config-option-Distribution 1" data-scan-config-option-of="delay">Distribution 1</span>
    </div>
    <div>
      <span data-testid="scan-config-option-Distribution 1" data-scan-config-option-of="conductance">Distribution 1</span>
    </div>`;

  test('are the ones that control owns, so a shared label is not ambiguous', async () => {
    await page.setContent(twoDropdownsSameLabel);

    // Both options are in the page, so a page-wide lookup matches two.
    expect(await page.getByTestId('scan-config-option-Distribution 1').count()).toBe(2);

    const delay = await optionFor('delay_distribution', 'Distribution 1');
    const conductance = await optionFor('conductance_distribution', 'Distribution 1');

    expect(await delay.count()).toBe(1);
    expect(await conductance.count()).toBe(1);
    expect(await delay.getAttribute('data-scan-config-option-of')).toBe('delay');
    expect(await conductance.getAttribute('data-scan-config-option-of')).toBe('conductance');
  });

  test('can be clicked, rather than resolving to two elements', async () => {
    await page.setContent(twoDropdownsSameLabel);

    const delay = await optionFor('delay_distribution', 'Distribution 1');
    await delay.click({ timeout: 2_000 });
  });

  test('fall back to the page when a deployment marks no owner', async () => {
    await page.setContent(`
      <div data-testid="scan-config-middle-content">
        <div data-scan-config-block="block_single" data-testid="scan-config-block-initialize">
          <div data-testid="scan-config-field-calculation_method">
            <div data-testid="scan-config-control"></div>
          </div>
        </div>
      </div>
      <div><span data-testid="scan-config-option-LineSource">LineSource</span></div>`);

    const option = await optionFor('calculation_method', 'LineSource');
    expect(await option.count()).toBe(1);
  });

  test('leave out an option that is only in a closed list', async () => {
    await page.setContent(`
      <div data-testid="scan-config-middle-content">
        <div data-scan-config-block="block_single" data-testid="scan-config-block-synaptic_models">
          <div data-testid="scan-config-field-delay_distribution">
            <div data-testid="scan-config-control" data-scan-config-options="delay"></div>
          </div>
        </div>
      </div>
      <div style="display: none">
        <span data-testid="scan-config-option-Distribution 1" data-scan-config-option-of="delay">Distribution 1</span>
      </div>`);

    const option = await optionFor('delay_distribution', 'Distribution 1');
    expect(await option.count()).toBe(0);
  });
});

/** Returns the text of the neuron IDs field as the app renders it: label, count, buttons. */
function idsField(count: string): string {
  return `Neuron IDs${count}Clear Edit Copy`;
}

describe('the count the neuron IDs field reads', () => {
  test('matches its own count, singular or plural', () => {
    expect(neuronIdCount(1).test(idsField('1 ID'))).toBe(true);
    expect(neuronIdCount(2).test(idsField('2 IDs'))).toBe(true);
  });

  test('does not match a count it is part of', () => {
    expect(neuronIdCount(2).test(idsField('12 IDs'))).toBe(false);
    expect(neuronIdCount(1).test(idsField('1 IDs'))).toBe(false);
    expect(neuronIdCount(1).test(idsField('11 ID'))).toBe(false);
  });
});
