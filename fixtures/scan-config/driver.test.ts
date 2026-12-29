/**
 * Tests the driver on small pages that copy the markup of core-web-app.
 *
 * In that markup, the options are rendered in their own child of `<body>`, the control names the
 * list it owns, and each selected value has its own test id.
 */

import { afterAll, beforeAll, describe, expect, test } from 'bun:test';

import {
  scanConfigControl,
  scanConfigEditor,
  scanConfigField,
  scanConfigHeld,
} from '@locators/scan-config';
import { type Browser, chromium, type Page } from '@playwright/test';

import { ScanConfigDriver } from './driver';
import type { ScanConfigCase } from './index';

/**
 * Returns what `run` threw, or `null` when it succeeded.
 *
 * Do not use `rejects` here: under Bun it waits several seconds after the error.
 */
async function failureOf(run: Promise<unknown>): Promise<unknown> {
  return run.then(
    () => null,
    (thrown: unknown) => thrown
  );
}

let browser: Browser;
let page: Page;

beforeAll(async () => {
  browser = await chromium.launch();
  page = await browser.newPage();
});

afterAll(async () => {
  await browser?.close();
});

const pickLineSource: ScanConfigCase = {
  name: 'one enum field',
  selection: { mode: 'none' },
  config: {
    initialize: {
      type: 'CreateExtracellularRecordingArrayScanConfig.Initialize',
      calculation_method: 'LineSource',
    },
  },
  expect: { coordinateCount: 1 },
};

/**
 * Builds a page with one enum field whose list can close before the click.
 *
 * The first `sabotagedOpens` times, the list closes when the pointer reaches the option, like a
 * real list during its closing animation. With 0, the list always works.
 */
function anEnumField(sabotagedOpens: number): string {
  return `
    <div id="scan-config-middle-content">
      <button data-testid="scan-config-root-element-initialize">Initialization</button>
      <div data-scan-config-block="block_single" data-testid="scan-config-block-initialize">
        <div
          data-testid="scan-config-field-calculation_method"
          data-scan-config-block-element="string_selection_enhanced"
        >
          <div data-testid="scan-config-control" data-scan-config-options="own">Select option</div>
        </div>
      </div>
    </div>
    <div id="list" style="display: none">
      <span data-testid="scan-config-option-LineSource" data-scan-config-option-of="own">LineSource</span>
    </div>
    <script>
      /*
       * Inside a function on purpose. setContent reuses the page's JS context, so
       * a second top-level "const control" throws before a line of this runs, and
       * the field then answers no click at all.
       */
      (() => {
        const control = document.querySelector('[data-testid="scan-config-control"]');
        const list = document.getElementById('list');
        const option = list.firstElementChild;
        let opens = 0;

        control.addEventListener('click', () => {
          const open = list.style.display !== 'none';
          list.style.display = open ? 'none' : 'block';
          if (!open) opens += 1;
        });

        // Playwright moves the pointer onto an element before it clicks it.
        option.addEventListener('mousemove', () => {
          if (opens <= ${sabotagedOpens}) list.style.display = 'none';
        });

        // What the app renders once a value is chosen: the value, marked.
        option.addEventListener('click', () => {
          control.innerHTML =
            '<span data-testid="scan-config-held_line-source">LineSource</span>';
          list.style.display = 'none';
        });
      })();
    </script>`;
}

function heldByTheField(value: string) {
  const field = scanConfigField(scanConfigEditor(page).block(), 'calculation_method');
  return scanConfigHeld(scanConfigControl(field), value);
}

describe('picking a value from a list', () => {
  test('takes the value when the list stays open', async () => {
    await page.setContent(anEnumField(0));

    await new ScanConfigDriver(page).apply(pickLineSource);

    expect(await heldByTheField('LineSource').count()).toBe(1);
  });

  // A list that closes after the visibility check must be opened again. The missed click takes
  // time, so this test has a longer timeout.
  test('opens the list again when the first one closed under the pointer', async () => {
    await page.setContent(anEnumField(1));

    await new ScanConfigDriver(page).apply(pickLineSource);

    expect(await heldByTheField('LineSource').count()).toBe(1);
  }, 30_000);
});

async function held(markup: string, value: string): Promise<number> {
  await page.setContent(`
      <div id="scan-config-middle-content">
        <div data-scan-config-block="block_single" data-testid="scan-config-block-stimuli">
          <div data-testid="scan-config-field-timestamps">
            <div data-testid="scan-config-control">${markup}</div>
          </div>
        </div>
      </div>`);

  const field = scanConfigField(scanConfigEditor(page).block(), 'timestamps');
  return scanConfigHeld(scanConfigControl(field), value).count();
}

describe('the value a control is asked for', () => {
  // core-web-app builds this id with the same `kebabCase`.
  test('is found under the id the app marks it with', async () => {
    const markup = '<span data-testid="scan-config-held_timestamps-0">Timestamps 0</span>';

    expect(await held(markup, 'Timestamps 0')).toBe(1);
    expect(await held(markup, 'Timestamps 1')).toBe(0);
  });

  // The control's text cannot show this: with several values it reads "AllTimestamps 0".
  test('is found among several the control holds at once', async () => {
    const markup =
      '<span data-testid="scan-config-held_all">All</span>' +
      '<span data-testid="scan-config-held_timestamps-0">Timestamps 0</span>';

    expect(await held(markup, 'All')).toBe(1);
    expect(await held(markup, 'Timestamps 0')).toBe(1);
  });

  test('is not there while the control holds nothing', async () => {
    expect(await held('Select option', 'Timestamps 0')).toBe(0);
  });

  // "Neuron set 1" must not match "Neuron set 10".
  test('is not the value it is a prefix of', async () => {
    const markup = '<span data-testid="scan-config-held_neuron-set-10">Neuron set 10</span>';

    expect(await held(markup, 'Neuron set 1')).toBe(0);
  });
});

/**
 * Builds a page with the neuron IDs field, as core-web-app renders it.
 *
 * It shows "No IDs" and an Edit button. Edit opens a code editor that accepts keys only when
 * focused. Apply replaces the summary with "N ID(s)".
 */
function aNeuronIdsField(): string {
  return `
    <div id="scan-config-middle-content">
      <button data-testid="scan-config-root-element-initialize">Initialization</button>
      <div data-scan-config-block="block_single" data-testid="scan-config-block-initialize">
        <div
          data-testid="scan-config-field-neuron_ids"
          data-scan-config-block-element-container-of="neuron_ids"
        >
          <label for="neuron_ids">Neuron IDs</label><span id="summary">No IDs</span><button id="edit" type="button">Edit</button>
          <div id="box" hidden>
            <div id="editor" role="textbox" aria-label="Editor content" tabindex="0" contenteditable="true"></div>
            <button id="apply" type="button">Apply</button>
          </div>
        </div>
      </div>
    </div>
    <script>
      (() => {
        const box = document.getElementById('box');
        document.getElementById('edit').addEventListener('click', () => {
          box.hidden = false;
        });
        document.getElementById('apply').addEventListener('click', () => {
          const ids = document.getElementById('editor').innerText.split(/[\\s,]+/).filter(Boolean);
          document.getElementById('summary').textContent =
            ids.length === 0 ? 'No IDs' : ids.length + (ids.length === 1 ? ' ID' : ' IDs');
          box.hidden = true;
        });
      })();
    </script>`;
}

function neuronIdsCase(ids: unknown): ScanConfigCase {
  return {
    name: 'neuron ids',
    selection: { mode: 'none' },
    config: { initialize: { type: 'Initialize', neuron_ids: ids } },
    expect: { coordinateCount: 1 },
  };
}

function theNeuronIdsField() {
  return scanConfigField(scanConfigEditor(page).block(), 'neuron_ids');
}

describe('typing neuron IDs', () => {
  test('applies one ID and the field reads "1 ID"', async () => {
    await page.setContent(aNeuronIdsField());
    await new ScanConfigDriver(page).apply(neuronIdsCase([0]));
    expect(await theNeuronIdsField().innerText()).toContain('1 ID');
  });

  test('applies several IDs and the field reads how many', async () => {
    await page.setContent(aNeuronIdsField());
    await new ScanConfigDriver(page).apply(neuronIdsCase([0, 5, 12]));
    expect(await theNeuronIdsField().innerText()).toContain('3 IDs');
  });

  test('refuses IDs that are not whole, are negative, or repeat', async () => {
    for (const [ids, reason] of [
      [[0.5], 'needs a list of neuron IDs'],
      [[-1], 'needs a list of neuron IDs'],
      [[3, 3], 'names a neuron ID twice'],
    ] as const) {
      await page.setContent(aNeuronIdsField());
      const error = await failureOf(new ScanConfigDriver(page).apply(neuronIdsCase(ids)));
      expect(String(error)).toContain(`initialize.neuron_ids: ${reason}`);
    }
  });

  test('refuses a list that holds no IDs, naming the field', async () => {
    await page.setContent(aNeuronIdsField());
    const error = await failureOf(new ScanConfigDriver(page).apply(neuronIdsCase([])));
    expect(String(error)).toContain('initialize.neuron_ids: needs a list of neuron IDs');
  });
});

/**
 * Builds a page with the "Combine with" field, as core-web-app renders it.
 *
 * "Add operation" adds a row titled "Operation N". The row has a "Union" operator and a neuron set
 * control with its own list of options.
 */
function aCombinationField(): string {
  return `
    <div id="scan-config-middle-content">
      <button data-testid="scan-config-root-element-initialize">Initialization</button>
      <div data-scan-config-block="block_single" data-testid="scan-config-block-initialize">
        <div
          data-testid="scan-config-field-combined_with"
          data-scan-config-block-element-container-of="neuron_set_combination"
        >
          <div role="group"><div id="rows"></div><button id="add" type="button">Add operation</button></div>
        </div>
      </div>
    </div>
    <div id="lists"></div>
    <script>
      (() => {
        const rows = document.getElementById('rows');
        const lists = document.getElementById('lists');
        document.getElementById('add').addEventListener('click', () => {
          const n = rows.children.length + 1;
          const row = document.createElement('div');
          row.innerHTML =
            '<div><div>Operation ' + n + '</div></div>' +
            '<div><span title="Union">Union</span></div>' +
            '<div data-testid="scan-config-control" data-scan-config-options="own' + n + '">Default</div>';
          rows.appendChild(row);
          const list = document.createElement('div');
          list.style.display = 'none';
          list.innerHTML =
            '<span data-testid="scan-config-option-Neuron set 1" data-scan-config-option-of="own' + n + '">Neuron set 1</span>';
          lists.appendChild(list);
          const control = row.querySelector('[data-testid="scan-config-control"]');
          control.addEventListener('click', () => { list.style.display = 'block'; });
          list.firstElementChild.addEventListener('click', () => {
            control.innerHTML = '<span data-testid="scan-config-held_neuron-set-1">Neuron set 1</span>';
            list.style.display = 'none';
          });
        });
      })();
    </script>`;
}

function combinationCase(value: unknown): ScanConfigCase {
  return {
    name: 'combined',
    selection: { mode: 'none' },
    config: { initialize: { type: 'Initialize', combined_with: value } },
    expect: { coordinateCount: 1 },
  };
}

describe('combining neuron sets', () => {
  test('adds a union row and picks its neuron set', async () => {
    await page.setContent(aCombinationField());
    await new ScanConfigDriver(page).apply(combinationCase([['Neuron set 1', 'union']]));
    expect(await page.getByTestId('scan-config-held_neuron-set-1').count()).toBe(1);
    expect(await page.getByText('Operation 2', { exact: true }).count()).toBe(0);
  });

  test('stops at an operator other than union, naming the entry', async () => {
    await page.setContent(aCombinationField());
    const error = await failureOf(
      new ScanConfigDriver(page).apply(combinationCase([['Neuron set 1', 'diff']]))
    );
    expect(String(error)).toContain('initialize.combined_with[0]: the driver sets "union" only');
  });
});

/**
 * Builds a page with a list that is too long to render in full.
 *
 * Like antd's virtual list, it renders only the first options until a search narrows them. The app
 * has already selected the first option, as it does for an empty field that accepts several values.
 */
function aLongList(): string {
  return `
    <div id="scan-config-middle-content">
      <button data-testid="scan-config-root-element-initialize">Initialization</button>
      <div data-scan-config-block="block_single" data-testid="scan-config-block-initialize">
        <div
          data-testid="scan-config-field-node_set"
          data-scan-config-block-element-container-of="entity_property_dropdown"
        >
          <div
            data-testid="scan-config-control"
            data-scan-config-options="long"
            data-scan-config-block-element="entity_property_dropdown__multiple"
          >
            <span id="held"><span data-testid="scan-config-held_mosaic">Mosaic</span></span>
            <input role="combobox" id="search" />
          </div>
        </div>
      </div>
    </div>
    <div id="list" style="display: none"></div>
    <script>
      (() => {
        const all = ['Mosaic', 'All', 'Excitatory', 'Inhibitory', 'hex0'];
        const shown = 3;
        const control = document.querySelector('[data-testid="scan-config-control"]');
        const list = document.getElementById('list');
        const search = document.getElementById('search');
        const held = document.getElementById('held');
        const isHeld = (name) =>
          held.querySelector('[data-testid="scan-config-held_' + name.toLowerCase().replace(/(\\d+)/g, '-$1') + '"]');
        const render = () => {
          const query = search.value;
          const matching = all.filter((name) => name.includes(query)).slice(0, shown);
          list.innerHTML = '';
          for (const name of matching) {
            const option = document.createElement('span');
            option.dataset.testid = 'scan-config-option-' + name;
            option.dataset.scanConfigOptionOf = 'long';
            option.dataset.selected = isHeld(name) ? 'true' : 'false';
            option.textContent = name;
            option.addEventListener('click', () => {
              const tag = isHeld(name);
              if (tag) tag.remove();
              else {
                const added = document.createElement('span');
                added.dataset.testid = 'scan-config-held_' + name.toLowerCase().replace(/(\\d+)/g, '-$1');
                added.textContent = name;
                held.appendChild(added);
              }
              render();
            });
            list.appendChild(option);
          }
        };
        control.addEventListener('click', () => {
          list.style.display = 'block';
          render();
        });
        search.addEventListener('input', render);
      })();
    </script>`;
}

describe('picking from a list too long to render whole', () => {
  test('searches for the option, and drops what the app chose by itself', async () => {
    await page.setContent(aLongList());
    await new ScanConfigDriver(page).apply({
      name: 'one node set',
      selection: { mode: 'none' },
      config: { initialize: { type: 'Initialize', node_set: 'hex0' } },
      expect: { coordinateCount: 1 },
    });
    const control = scanConfigControl(scanConfigField(scanConfigEditor(page).block(), 'node_set'));
    expect(await scanConfigHeld(control, 'hex0').count()).toBe(1);
    expect(await scanConfigHeld(control, 'Mosaic').count()).toBe(0);
  }, 30_000);
});
