/**
 * The scan config editor, the form at /workflows/{activity}/configure/{type}.
 *
 * obi-one's schema generates the form, so these locators use the test ids core-web-app sets.
 */

import type { Locator, Page } from '@playwright/test';
import { kebabCase } from 'es-toolkit';

import { escapeRegExp, type Scope, scopeControl, untilTestId } from './helpers';
import { nodesTable } from './viewer';

/** Attributes that name a part's ui_element: the newer name first, then the older one. */
export const UI_ELEMENT_ATTRIBUTES = [
  'data-scan-config-block-element-container-of',
  'data-scan-config-block-element',
] as const;

/** Returns the ui_element a part was rendered from, or null when it names none. */
export async function uiElementOf(part: Locator): Promise<string | null> {
  for (const name of UI_ELEMENT_ATTRIBUTES) {
    const value = await part.getAttribute(name);
    if (value !== null) return value;
  }
  return null;
}

/** Lower-cases a text and keeps only letters and digits, so a key and a label can be compared. */
export function normalizeLabel(text: string): string {
  return text.toLowerCase().replaceAll(/[^a-z0-9]/g, '');
}

/** Returns the locators of the editor: its tabs, blocks, entries and Generate button. */
export function scanConfigEditor(page: Page) {
  const middle = page.getByTestId('scan-config-middle-content');

  return {
    tab: (id: string): Locator => page.getByTestId(`scan-config-tab-${id}`),

    submit: page.getByTestId('scan-config-submit'),

    /**
     * The dialog Generate opens since core-web-app #2106, for the campaign's name and description.
     *
     * Its button sends the campaign, and stays `aria-disabled` until both are filled.
     */
    campaignInfo: {
      name: page.getByTestId('scan-config-campaign-info-name'),
      description: page.getByTestId('scan-config-campaign-info-description'),
      submit: page.getByTestId('scan-config-campaign-info-submit'),
    },

    rootElement: (key: string): Locator => page.getByTestId(`scan-config-root-element-${key}`),

    addEntry: (rootElement: string): Locator =>
      page.getByTestId(`scan-config-add-entry-${rootElement}`),

    variant: (type: string): Locator => middle.getByTestId(`scan-config-variant-${type}`),

    variants: middle.getByTestId(/^scan-config-variant-/),

    entry: (rootElement: string, name: string): Locator =>
      page.getByTestId(`scan-config-entry-${rootElement}-${name}`),

    entriesOf: (rootElement: string): Locator =>
      page.getByTestId(new RegExp(`^scan-config-entry-${rootElement}-`)),

    /**
     * The block being edited. The editor shows one at a time.
     *
     * Its test id is `scan-config-block-{root element}`, followed by the entry for a dictionary.
     * The dictionary and union wrappers also carry `data-scan-config-block`, but not that test id,
     * so requiring both marks matches exactly one element.
     *
     * Do not scope this to the middle column: older deployments have no test id on the column, and
     * every field lookup would then fail.
     */
    block: (): Locator =>
      page.getByTestId(/^scan-config-block-/).and(page.locator('[data-scan-config-block]')),

    option: (value: string): Locator => page.getByTestId(`scan-config-option-${value}`),
  };
}

/** Returns the locators of the results tab: coordinates, launch, files and file view. */
export function scanConfigResults(page: Page) {
  const results = page.getByTestId('scan-config-results');
  const view = page.getByTestId('scan-config-file-view');
  // Scoped to the file pane: the hidden configuration tab stays mounted and can hold a second
  // mini-viewer, such as the input mesh of a skeletonization.
  const mini = view.getByTestId('mini-viewer');

  return {
    coordinates: page.getByTestId(/^scan-config-coordinate-/),

    status: results.getByTestId('scan-config-status'),

    launch: results.getByTestId('scan-config-launch'),

    costConfirm: page.getByTestId('scan-config-cost-confirm'),
    /**
     * The total in the cost dialog, such as "5 credits" (core-web-app #2188).
     *
     * The fallback takes the last amount in the dialog: each coordinate's row prints one above it.
     */
    costTotal: page.getByTestId('scan-config-cost-total').or(
      untilTestId(
        page
          .getByRole('dialog')
          .filter({ has: page.getByTestId('scan-config-cost-confirm') })
          .getByText(/^[\d,.]+ credits$/)
          .last(),
        'scan-config-cost-total'
      )
    ),
    costCancel: page.getByTestId('scan-config-cost-cancel'),

    inputs: page.getByTestId('scan-config-inputs'),
    outputs: page.getByTestId('scan-config-outputs'),

    file: (name: string): Locator => page.locator(`[data-file-name="${name}"]`),

    fileView: view,

    logs: view,

    /**
     * The chart that a recording or a spike file opens, and its controls.
     *
     * The pane draws the toolbar twice, and both copies control the same chart, so `first()` is
     * safe. The controls have no test id. A combobox takes no accessible name from its text, so
     * each one is matched by the text it shows, such as "Group byAll".
     */
    chart: {
      groupBy: view
        .getByRole('combobox')
        .filter({ hasText: /^Group by/ })
        .first(),
      orderBy: view
        .getByRole('combobox')
        .filter({ hasText: /^Order by/ })
        .first(),
      /** An option of the open selector, by its text. */
      option: (name: string): Locator => page.getByRole('option', { name, exact: true }),
      /** For a spike file: shows only the cells that fired. */
      spiking: view.getByRole('button', { name: 'Spiking', exact: true }),
      nodes: nodesTable(view),
    },

    preview: {
      entity: {
        card: mini,
        name: mini.getByTestId('mini-detail-name'),
        viewDetails: mini.getByTestId('mini-detail-view-details'),
        download: mini.getByTestId('mini-detail-download'),
        property: (label: string): Locator =>
          mini
            .getByText(new RegExp(`^${label.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i'))
            .locator('..'),
      },
    },
  };
}

/** Returns the locators of the model picker: the overlay with a table to choose an entity from. */
export function scanConfigModelPicker(page: Page) {
  const overlay = page.getByTestId('scan-config-model-picker');

  return {
    open: page.getByTestId('scan-config-select-model'),
    overlay,
    panel: overlay.getByTestId('data-table-container'),
    /** Shows public entities or the project's own. Entities registered by a run are the project's. */
    scope: (name: Scope) => scopeControl(overlay, name),
    row: (name: string): Locator => overlay.getByTestId(`data-grid-row-${name}`),
    /** The row of one entity, by id. The row's test id holds only the name, which can repeat. */
    rowWithId: (id: string): Locator =>
      overlay.getByTestId(/^data-grid-row-/).and(overlay.locator(`[row-id="${cssEscape(id)}"]`)),
    selectionControl: (rowId: string): Locator =>
      overlay.getByTestId(`data-grid-selection-${rowId}`),
    confirm: overlay.getByTestId('scan-config-confirm-model'),
    cancel: overlay.getByTestId('scan-config-cancel-model'),
  };
}

/** Returns a field inside a block, by its property key. */
export function scanConfigField(block: Locator, key: string): Locator {
  return block.getByTestId(`scan-config-field-${key}`);
}

/**
 * Returns the element that marks `value` as selected in a control. It matches nothing otherwise.
 *
 * Do not compare the control's text instead. A multi-value control joins its values
 * ("AllTimestamps 0"), and "Neuron set 10" also contains "Neuron set 1".
 *
 * core-web-app builds the id with the same `kebabCase`, so the value from a fixture matches.
 */
export function scanConfigHeld(control: Locator, value: string): Locator {
  return control.getByTestId(`scan-config-held_${kebabCase(value)}`);
}

/** Returns the input control of a field. */
export function scanConfigControl(field: Locator): Locator {
  return field.getByTestId('scan-config-control');
}

/**
 * Returns the rename controls of a block's tab: the pencil, and the text box it opens.
 *
 * The pencil is an antd icon with no test id, so it is found by its label.
 */
export function scanConfigEntryRename(entry: Locator) {
  return {
    edit: entry.getByRole('img', { name: 'edit' }),
    name: entry.getByRole('textbox'),
  };
}

/**
 * Returns the locators of the neuron property filter: properties added from a list, each with
 * values picked as chips.
 *
 * core-web-app gives these no test id, so they are found by role and text. A chip shows that it is
 * picked only by its colour. The header of a property reads "1. receptor_type", followed by the
 * name of its chevron icon. A chip is searched in the whole field, so a value offered by two
 * properties matches twice and fails as not strict.
 */
export function scanConfigPropertyFilter(field: Locator) {
  return {
    addProperty: field.getByRole('button', { name: 'Add new property' }),
    propertyOption: (key: string): Locator => field.getByRole('button', { name: key, exact: true }),
    property: (key: string): Locator =>
      field.getByRole('button', {
        name: new RegExp(`^\\d+\\.\\s+${escapeRegExp(key)}(?:\\s|$)`),
      }),
    value: (value: string): Locator => field.getByRole('button', { name: value, exact: true }),
  };
}

/** Returns the parts of an optional number: its value, and the button that clears it. */
export function scanConfigOptionalNumber(field: Locator) {
  return {
    value: field.getByTestId('scan-config-optional-value'),
    clear: field.getByTestId('scan-config-optional-clear'),
  };
}

/** Returns the card of one protocol and its controls, by the type the fixture uses. */
export function scanConfigProtocol(field: Locator, type: string) {
  const card = field.getByTestId(`scan-config-protocol-${type}`);

  return {
    card,
    select: field.getByTestId(`scan-config-protocol-select-${type}`),
    expand: field.getByTestId(`scan-config-protocol-expand-${type}`),
    settings: field.getByTestId(`scan-config-protocol-settings-${type}`),

    /** The remove buttons, one per feature, so their count is the number of features. */
    features: card.getByTestId(/^scan-config-feature-remove-/),
  };
}

/** Test id prefix of an amplitude row. The amplitude follows it. */
const AMPLITUDE_ROW = 'scan-config-amplitude-row-';

/** Returns the locators of the amplitudes in the open protocol settings panel. */
export function scanConfigAmplitudes(page: Page) {
  const list = page.getByTestId('scan-config-amplitudes');

  return {
    rows: list.getByTestId(new RegExp(`^${AMPLITUDE_ROW}`)),

    /** Returns the amplitude of a row, read from its test id. */
    amplitudeOf: async (row: Locator): Promise<string> =>
      ((await row.getAttribute('data-testid')) ?? '').slice(AMPLITUDE_ROW.length),

    extract: (row: Locator): Locator => row.getByTestId('scan-config-amplitude-extract'),

    validation: (row: Locator): Locator => row.getByTestId('scan-config-amplitude-validation'),
  };
}

/**
 * Returns the locators of the e-type field: a search box over entitycore's e-types.
 *
 * It opens its own dropdown instead of the model picker. Neither has a test id. The dropdown is
 * rendered outside the field, so it is found by its search box.
 */
export function scanConfigETypePicker(field: Locator) {
  const page = field.page();
  const dropdown = page.getByRole('dialog').filter({ has: page.getByPlaceholder(SEARCH_E_TYPE) });

  return {
    open: field.getByRole('combobox'),
    search: dropdown.getByPlaceholder(SEARCH_E_TYPE),
    option: (label: string): Locator => dropdown.getByRole('button', { name: label, exact: true }),
  };
}

const SEARCH_E_TYPE = /^Search e-type/;

/**
 * The title on the card of each section list, by schema name. The card shows no other name.
 *
 * ponytail: copied from obi-one's schema (`base_parameters.choices`), so a renamed section list
 * breaks the lookup until this is updated. A test id on the card, with the schema name, would
 * replace this table.
 */
const SECTION_LIST_LABELS: Record<string, string> = {
  all: 'All sections',
  myelinated: 'Myelinated',
  somadend: 'Soma and dendrites',
  somatic: 'Somatic',
  axonal: 'Axonal',
  apical: 'Apical',
  basal: 'Basal',
  alldend: 'All dendrites',
  allnoaxon: 'All sections without axon',
  somaxon: 'Soma and axon',
  allact: 'All active sections',
};

/**
 * Returns the card title of a section list.
 *
 * @throws If the name is unknown. The message lists the known ones.
 */
export function sectionListLabel(name: string): string {
  const label = SECTION_LIST_LABELS[name];
  if (label === undefined) {
    throw new Error(
      `"${name}" is not a section list the Mechanisms section offers. It offers: ` +
        `${Object.keys(SECTION_LIST_LABELS).join(', ')}.`
    );
  }
  return label;
}

/** An ion channel model in the Mechanisms section: its name, and its id when known. */
export type MechanismModel = { name: string; id?: string };

/**
 * Returns the locators of the Mechanisms section of the e-model optimisation form.
 *
 * This section is not generated from the schema. Its tabs have test ids. Its cards and rows get
 * theirs in core-web-app's `test/emodel-optimisation-testids`: a section list by schema name, a
 * model by entity id, a parameter by NMODL name. Until that ships, each falls back to its text.
 * The match is exact because "All sections" also starts "All sections without axon", and "gNaTg"
 * starts "gNaTgbar". Both halves of each `.or()` are the same element.
 */
export function scanConfigEModelMechanisms(page: Page) {
  const middle = page.getByTestId('scan-config-middle-content');
  const named = (text: string): Locator => page.getByText(text, { exact: true });

  /** Returns a card or a row button, by its title. */
  const button = (title: string): Locator =>
    middle.getByRole('button').filter({ has: named(title) });

  /** Returns a row in one of the drawers, by its name. */
  const row = (name: string): Locator => middle.getByRole('listitem').filter({ has: named(name) });

  /** Returns the element with the model's id when the id is known, or else `fallback`. */
  const byModel = (prefix: string, model: MechanismModel, fallback: Locator): Locator =>
    model.id === undefined ? fallback : middle.getByTestId(`${prefix}${model.id}`).or(fallback);

  return {
    tab: (key: string): Locator => page.getByTestId(`scan-config-emodel-mechanisms-tab-${key}`),

    /** The button that opens or closes the drawer of one section list. Pressed means open. */
    sectionList: (name: string): Locator =>
      middle
        .getByTestId(`scan-config-emodel-section-list-${name}`)
        .or(button(sectionListLabel(name))),

    /** Region Assignment: the checkbox that assigns a model to the open section list. */
    assign: (model: MechanismModel): Locator =>
      byModel('scan-config-emodel-assign-', model, row(model.name)).getByRole('checkbox'),

    /** Parameters Selection: the button of the model whose parameters the third drawer lists. */
    model: (model: MechanismModel): Locator =>
      byModel('scan-config-emodel-model-', model, button(model.name)),

    parameter: (name: string) => {
      const parameter = middle.getByTestId(`scan-config-emodel-parameter-${name}`).or(row(name));
      return {
        row: parameter,
        include: parameter.getByRole('checkbox'),
        mode: (mode: 'Fixed' | 'Bounds'): Locator => parameter.getByRole('radio', { name: mode }),
        value: parameter.getByPlaceholder('Value', { exact: true }),
        min: parameter.getByPlaceholder('Min', { exact: true }),
        max: parameter.getByPlaceholder('Max', { exact: true }),
      };
    },
  };
}

/**
 * obi-one's label for each SWC section type it offers, by the code in the schema (`section_types`).
 *
 * ponytail: copied from obi-one's `app/services/morphology_section_types.py`, so a renamed type
 * breaks the lookup until this is updated. The control has no test ids on its options or tags, so
 * the label is the only way to pick one. A test id with the code would replace this table.
 */
const SECTION_TYPE_LABELS: Record<number, string> = {
  3: 'Basal dendrite',
  4: 'Apical dendrite',
};

/**
 * Returns the label of a section type code.
 *
 * @param at - Where the code comes from, to start the error message.
 * @throws If the code is unknown. The message lists the known ones.
 */
export function sectionTypeLabel(code: unknown, at: string): string {
  const label = typeof code === 'number' ? SECTION_TYPE_LABELS[code] : undefined;
  if (label === undefined) {
    throw new Error(
      `${at}: a section type is its SWC code, one of ` +
        `${Object.keys(SECTION_TYPE_LABELS).join(', ')}; got ${JSON.stringify(code)}.`
    );
  }
  return label;
}

/**
 * Returns the locators of the section types a placement strategy may use.
 *
 * This is an antd multi-select with no test ids. Its search box is the combobox: read-only until
 * clicked, then it filters by label. Each selected value is a tag whose title is the label. The
 * dropdown is rendered outside the field, so a title inside the field proves a value is selected.
 */
export function scanConfigSectionTypes(field: Locator) {
  return {
    search: field.getByRole('combobox'),
    held: (label: string): Locator => field.getByTitle(label, { exact: true }),
    // The placeholder shown when the request to obi-one failed. It has no test id, and shows only
    // while the search box is empty.
    notLoaded: field.getByText('Section types could not be loaded'),
  };
}

/**
 * Returns the locators of the neuron IDs field, a list of ids typed into a code editor.
 *
 * Edit opens the editor, and Apply copies the text back into the field. The editor's text layer
 * covers its input and intercepts clicks, so focus the input and type with the keyboard.
 *
 * The test ids come from core-web-app #2188. The labels are the fallback until every deployment
 * has them.
 */
export function scanConfigNeuronIds(field: Locator) {
  // The editor's test id is on the wrapper. The textbox inside it receives the keys.
  const editorBox = field.getByRole('textbox', { name: 'Editor content' });
  return {
    edit: field
      .getByTestId('scan-config-neuron-ids-edit')
      .or(untilTestId(field.getByRole('button', { name: /^Edit/ }), 'scan-config-neuron-ids-edit')),
    editor: field
      .getByTestId('scan-config-neuron-ids-editor')
      .getByRole('textbox', { name: 'Editor content' })
      .or(untilTestId(editorBox, 'scan-config-neuron-ids-editor')),
    apply: field
      .getByTestId('scan-config-neuron-ids-apply')
      .or(
        untilTestId(field.getByRole('button', { name: 'Apply' }), 'scan-config-neuron-ids-apply')
      ),
    /** The number of ids the field shows, such as "20 IDs". The fallback is the whole field. */
    count: field
      .getByTestId('scan-config-neuron-ids-count')
      .or(untilTestId(field, 'scan-config-neuron-ids-count')),
  };
}

/**
 * Returns a pattern for the count the neuron IDs field shows: "1 ID" or "20 IDs".
 *
 * The field's text has no spaces around the count ("Neuron IDs1 IDClear Edit"), so `\b` does not
 * work. The pattern rejects a digit before the count and an "s" after it.
 */
export function neuronIdCount(count: number): RegExp {
  return new RegExp(`(?<!\\d)${count} ${count === 1 ? 'ID' : 'IDs'}(?!s)`);
}

/**
 * Returns the locators of the "Combine with" field of a combined neuron set.
 *
 * Each row holds an operator ("Union" by default, shown as a title) and a neuron set. The row's
 * test id comes from core-web-app #2188. The fallback is the box that holds both the heading
 * "Operation N" and the reference control. The boxes around the rows match too but come first in
 * the page, so `last()` is the row.
 */
export function scanConfigCombination(field: Locator) {
  const page = field.page();
  return {
    add: field.getByRole('button', { name: /^Add operation/ }),
    operation: (index: number): Locator =>
      field.getByTestId(`scan-config-combination-operation-${index}`).or(
        untilTestId(
          field
            .locator('div')
            .filter({ has: page.getByText(`Operation ${index}`, { exact: true }) })
            .filter({ has: page.getByTestId('scan-config-control') })
            .last(),
          'scan-config-combination-operation-*'
        )
      ),
    operator: (row: Locator, label: string): Locator => row.getByTitle(label, { exact: true }),
  };
}

/** Escapes a value for use inside a double-quoted attribute selector. */
export function cssEscape(value: string): string {
  return value.replaceAll('\\', '\\\\').replaceAll('"', '\\"');
}

/** Returns the locators of the options that one control offers. */
export async function scanConfigOptions(control: Locator) {
  const page = control.page();

  // The control names its option list, and each option names the list it belongs to. Match both:
  // two fields can offer the same label ("Distribution 1"), and antd renders each dropdown under
  // `<body>`, so a list that is still closing would also match. Older deployments have no such
  // marker, so the lookup then covers the whole page.
  const owner = await control.getAttribute('data-scan-config-options');
  const ownedByThisControl =
    owner === null ? null : page.locator(`[data-scan-config-option-of="${cssEscape(owner)}"]`);

  return {
    option: (value: string): Locator => {
      const offered = page.getByTestId(`scan-config-option-${value}`);
      return (ownedByThisControl ? offered.and(ownedByThisControl) : offered).filter({
        visible: true,
      });
    },

    /**
     * The selected options other than `value`.
     *
     * Scoped to this control's own options, which also works when `picked` is scrolled out of
     * view. For a control that names no list, scoped to the dropdown that holds `picked`: antd
     * renders each dropdown as its own child of `<body>`.
     */
    chosenBesides: (value: string, picked: Locator): Locator => {
      const besides = `[data-selected="true"]:not([data-testid="scan-config-option-${cssEscape(value)}"])`;
      return ownedByThisControl
        ? ownedByThisControl.and(page.locator(besides))
        : picked.locator('xpath=ancestor::*[parent::body]').locator(besides);
    },
  };
}

/** Returns the values of a parameter sweep. */
export function scanConfigSweepValues(field: Locator): Locator {
  return field.getByTestId('scan-config-sweep-value');
}

/** Returns the buttons of a parameter sweep: expand, add a value, remove a value. */
export function scanConfigSweep(field: Locator) {
  return {
    expand: field.getByTestId('scan-config-sweep-expand'),
    add: field.getByTestId('scan-config-sweep-add'),
    remove: field.getByTestId('scan-config-sweep-remove'),
  };
}
