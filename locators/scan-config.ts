/**
 * The scan config editor, the form behind /workflows/{activity}/configure/{type}.
 *
 * The editor is generated from obi-one's schema, so these locators use the
 * stable test IDs that core-webapp exposes instead of presentation details.
 */

import type { Locator, Page } from '@playwright/test';
import { kebabCase } from 'es-toolkit';

import { escapeRegExp, untilTestId } from './helpers';
import { nodesTable } from './viewer';

/** Both attribute names: older deployments use the second, newer ones the first. */
export const UI_ELEMENT_ATTRIBUTES = [
  'data-scan-config-block-element-container-of',
  'data-scan-config-block-element',
] as const;

/** The ui_element a part was rendered from. */
export async function uiElementOf(part: Locator): Promise<string | null> {
  for (const name of UI_ELEMENT_ATTRIBUTES) {
    const value = await part.getAttribute(name);
    if (value !== null) return value;
  }
  return null;
}

/** Letters and digits only, so a key and a label can be compared. */
export function normalizeLabel(text: string): string {
  return text.toLowerCase().replaceAll(/[^a-z0-9]/g, '');
}

export function scanConfigEditor(page: Page) {
  const middle = page.getByTestId('scan-config-middle-content');

  return {
    tab: (id: string): Locator => page.getByTestId(`scan-config-tab-${id}`),

    submit: page.getByTestId('scan-config-submit'),

    /**
     * The dialog Generate opens since core-web-app #2106, asking for the
     * campaign's name and description. Its button sends the campaign, and reads
     * `aria-disabled` until both are given.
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
     * The block being edited.
     *
     * The app names a block after what it holds — `scan-config-block-{root
     * element}`, and a dictionary entry's block after the entry as well — so
     * there is no fixed id to ask for. A property key is only unique inside its
     * block, which is why the id carries the block at all.
     *
     * Not scoped to the middle column: the column's own test id is newer than
     * the block's, and a deployment that has one and not the other then matches
     * nothing, so every field lookup in the campaign fails. That is not
     * hypothetical — it is what `staging.openbraininstitute.org` serves today,
     * and production lags further still. The editor edits one block at a time
     * and `data-scan-config-block` marks the root of it, so the pair is enough
     * on its own. Both marks sit on the same element, which keeps it strict —
     * the dictionary and union wrappers carry the attribute too, but they carry
     * no `scan-config-block-` id.
     */
    block: (): Locator =>
      page.getByTestId(/^scan-config-block-/).and(page.locator('[data-scan-config-block]')),

    option: (value: string): Locator => page.getByTestId(`scan-config-option-${value}`),
  };
}

export function scanConfigResults(page: Page) {
  const results = page.getByTestId('scan-config-results');
  const view = page.getByTestId('scan-config-file-view');
  // The pane the selected file opens in. The configuration tab stays mounted,
  // hidden, behind the results, and a workflow that previews its input there —
  // the mesh a skeletonization starts from — carries a second mini-viewer.
  const mini = view.getByTestId('mini-viewer');

  return {
    coordinates: page.getByTestId(/^scan-config-coordinate-/),

    status: results.getByTestId('scan-config-status'),

    launch: results.getByTestId('scan-config-launch'),

    costConfirm: page.getByTestId('scan-config-cost-confirm'),
    /**
     * The dialog's total, such as "5 credits" (core-web-app #2188). The fallback
     * takes the last of the amounts the dialog prints, since each coordinate's
     * row prints one above it.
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
     * The chart a recording or a spike file opens, and its controls.
     *
     * The pane draws the chart's toolbar twice (checked on main.preview,
     * 2026-11-08), both visible and both driving the one chart, so the first
     * is taken. The controls carry no test id; a selector is a button in the
     * combobox role showing its label and value, "Group byAll". That role
     * takes no name from its text, so it is told apart by the text itself.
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
      /** One choice of an open selector, by the words it shows. */
      option: (name: string): Locator => page.getByRole('option', { name, exact: true }),
      /** Spike file: only the cells that fired. */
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

export function scanConfigModelPicker(page: Page) {
  const overlay = page.getByTestId('scan-config-model-picker');

  return {
    open: page.getByTestId('scan-config-select-model'),
    overlay,
    panel: overlay.getByTestId('data-table-container'),
    /** Public or the project's own: a task result a run registered lives in the project. */
    scope: (name: 'public' | 'project'): Locator =>
      overlay.getByTestId(`scope-selector-tab-${name}`),
    row: (name: string): Locator => overlay.getByTestId(`data-grid-row-${name}`),
    /** The row of one entity. Its test id carries only the name, which two entities can share. */
    rowWithId: (id: string): Locator =>
      overlay.getByTestId(/^data-grid-row-/).and(overlay.locator(`[row-id="${cssEscape(id)}"]`)),
    selectionControl: (rowId: string): Locator =>
      overlay.getByTestId(`data-grid-selection-${rowId}`),
    confirm: overlay.getByTestId('scan-config-confirm-model'),
    cancel: overlay.getByTestId('scan-config-cancel-model'),
  };
}

/** A field inside a block, found by its property key. */
export function scanConfigField(block: Locator, key: string): Locator {
  return block.getByTestId(`scan-config-field-${key}`);
}

/**
 * One value a selection control holds, if it holds that one.
 *
 * core-web-app marks each value it holds with an id of its own, which is the only
 * exact answer to "does this field already hold what the fixture asked for":
 * antd draws each value of a multi-value control as its own tag, so the rendered
 * text reads back as one run of words — "AllTimestamps 0" — and a control showing
 * "Neuron set 10" cannot be told apart from one holding "Neuron set 1".
 *
 * Both sides build the id with the same `kebabCase`, so a value named in a
 * fixture reaches the element holding it.
 */
export function scanConfigHeld(control: Locator, value: string): Locator {
  return control.getByTestId(`scan-config-held_${kebabCase(value)}`);
}

export function scanConfigControl(field: Locator): Locator {
  return field.getByTestId('scan-config-control');
}

/**
 * A block's tab in the form, and its pencil, which turns the name into a text
 * box. The pencil is an antd icon with no test id; its label is its name.
 */
export function scanConfigEntryRename(entry: Locator) {
  return {
    edit: entry.getByRole('img', { name: 'edit' }),
    name: entry.getByRole('textbox'),
  };
}

/**
 * The neuron property filter: properties added from a list, then the values of
 * each picked as chips.
 *
 * core-web-app gives none of it a test id yet, and a chip says it is picked
 * only by its colour, so everything here is found by its role and its words.
 * A property's header reads "1. receptor_type", and the chevron inside it is
 * an image named "down" or "right", so the accessible name continues past the
 * key. A chip is found by its value across the whole field rather than under
 * its property, the one handle the markup gives: two properties offering the
 * same value would make it ambiguous, and the strict locator then says so.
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

/** A number that can be left unset: its value, and the button back to unset. */
export function scanConfigOptionalNumber(field: Locator) {
  return {
    value: field.getByTestId('scan-config-optional-value'),
    clear: field.getByTestId('scan-config-optional-clear'),
  };
}

/** One protocol's card, by the type the fixture names it with. */
export function scanConfigProtocol(field: Locator, type: string) {
  const card = field.getByTestId(`scan-config-protocol-${type}`);

  return {
    card,
    select: field.getByTestId(`scan-config-protocol-select-${type}`),
    expand: field.getByTestId(`scan-config-protocol-expand-${type}`),
    settings: field.getByTestId(`scan-config-protocol-settings-${type}`),

    /** One remove button per feature, so counting these counts the features. */
    features: card.getByTestId(/^scan-config-feature-remove-/),
  };
}

/** The prefix an amplitude row's test id carries, ahead of the amplitude itself. */
const AMPLITUDE_ROW = 'scan-config-amplitude-row-';

/** The amplitudes in the open protocol settings panel. */
export function scanConfigAmplitudes(page: Page) {
  const list = page.getByTestId('scan-config-amplitudes');

  return {
    rows: list.getByTestId(new RegExp(`^${AMPLITUDE_ROW}`)),

    /** The amplitude a row is for, read off the id the row is found by. */
    amplitudeOf: async (row: Locator): Promise<string> =>
      ((await row.getAttribute('data-testid')) ?? '').slice(AMPLITUDE_ROW.length),

    extract: (row: Locator): Locator => row.getByTestId('scan-config-amplitude-extract'),

    validation: (row: Locator): Locator => row.getByTestId('scan-config-amplitude-validation'),
  };
}

/**
 * The e-type field: a search over entitycore's e-type taxonomy rather than a
 * browsable table, so it opens a dropdown of its own instead of the model
 * picker. core-web-app gives neither half a test id; the dropdown is portaled
 * out of the field and is only told apart by its search box.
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
 * What each section list's card is headed with. The card shows nothing else
 * that names it.
 *
 * ponytail: copied from obi-one's schema (`base_parameters.choices`), so a
 * relabelled section list breaks the lookup until this is updated. A test id
 * on the card, keyed by the choice's name, retires the table.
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

/** The card title a section list shows, or a failure naming the ones known. */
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

/** An ion channel model as the Mechanisms section shows it: its name, and its id when known. */
export type MechanismModel = { name: string; id?: string };

/**
 * The Mechanisms section of the e-model optimisation form.
 *
 * Hand-built rather than generated from the schema. Its inner tabs carry test
 * ids; the cards and rows past them get theirs from core-web-app's
 * `test/emodel-optimisation-testids`, keyed by what the seed already holds: a
 * section list by its schema name, a model by its entity id, a parameter by its
 * NMODL name. Until that ships, each falls back to the words it shows, matched
 * exactly because "All sections" also heads "All sections without axon", and
 * "gNaTg" is a parameter of the same channel as "gNaTgbar". Both halves of each
 * `.or()` are the same element.
 */
export function scanConfigEModelMechanisms(page: Page) {
  const middle = page.getByTestId('scan-config-middle-content');
  const named = (text: string): Locator => page.getByText(text, { exact: true });

  /** A card or a row button, by the title it shows. */
  const button = (title: string): Locator =>
    middle.getByRole('button').filter({ has: named(title) });

  /** A row in one of the drawers, by the name it shows. */
  const row = (name: string): Locator => middle.getByRole('listitem').filter({ has: named(name) });

  /** The marked element when the model's id is known, else the one showing its name. */
  const byModel = (prefix: string, model: MechanismModel, fallback: Locator): Locator =>
    model.id === undefined ? fallback : middle.getByTestId(`${prefix}${model.id}`).or(fallback);

  return {
    tab: (key: string): Locator => page.getByTestId(`scan-config-emodel-mechanisms-tab-${key}`),

    /** Opens the drawer of one section list. It toggles: pressed means open. */
    sectionList: (name: string): Locator =>
      middle
        .getByTestId(`scan-config-emodel-section-list-${name}`)
        .or(button(sectionListLabel(name))),

    /** Region Assignment: the box that assigns one model to the open section list. */
    assign: (model: MechanismModel): Locator =>
      byModel('scan-config-emodel-assign-', model, row(model.name)).getByRole('checkbox'),

    /** Parameters Selection: the model whose parameters the third drawer lists. */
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
 * What obi-one calls each SWC section type it offers, keyed by the code the
 * schema takes (`section_types`, an `enum` of 3 and 4).
 *
 * ponytail: copied from obi-one's `app/services/morphology_section_types.py`,
 * so a relabelled type breaks the lookup until this is updated. The control
 * marks neither its options nor its tags, so the label is all there is to
 * pick by; a test id keyed by the code retires the table.
 */
const SECTION_TYPE_LABELS: Record<number, string> = {
  3: 'Basal dendrite',
  4: 'Apical dendrite',
};

/** The label a section type code is offered under, or a failure naming the ones known. */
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
 * The section types a placement strategy may generate locations on.
 *
 * An antd multi-select with no mark of its own: its search box is the
 * combobox, read-only until clicked, and it filters on the label. A value it
 * holds is a tag titled with that label. The dropdown is portaled out of the
 * field, so a title inside the field is only ever a tag — what proves a pick
 * took.
 */
export function scanConfigSectionTypes(field: Locator) {
  return {
    search: field.getByRole('combobox'),
    held: (label: string): Locator => field.getByTitle(label, { exact: true }),
    // The placeholder the control shows when its one call to obi-one failed.
    // It carries no test id, and shows only while the search is empty.
    notLoaded: field.getByText('Section types could not be loaded'),
  };
}

/**
 * The neuron IDs field: a list of IDs typed into a code editor. Found by its
 * test ids (core-web-app #2188), falling back to its labels until every
 * deployment has them.
 *
 * It reads "No IDs" until Edit opens the editor, and Apply takes what was typed
 * back into the field, which then reads "1 ID" or "3 IDs". The editor's text
 * layer sits over its input, so a pointer click on the box is intercepted: it is
 * focused instead, and keys go to whatever has focus.
 */
export function scanConfigNeuronIds(field: Locator) {
  // The editor's id is on its wrapper; the keys go to the textbox inside it.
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
    /** What the field reads it holds, "20 IDs"; the whole field before the id. */
    count: field
      .getByTestId('scan-config-neuron-ids-count')
      .or(untilTestId(field, 'scan-config-neuron-ids-count')),
  };
}

/**
 * What the neuron IDs field reads once it holds `count` IDs: "1 ID", "20 IDs".
 *
 * The field's text runs together, "Neuron IDs1 IDClear Edit", so no word
 * boundary sits on either side of the count: a digit before it or an "s"
 * after it is what would make it another count.
 */
export function neuronIdCount(count: number): RegExp {
  return new RegExp(`(?<!\\d)${count} ${count === 1 ? 'ID' : 'IDs'}(?!s)`);
}

/**
 * The "Combine with" field of a combined neuron set: rows added one by one,
 * each an operator and the neuron set it applies.
 *
 * A row is `scan-config-combination-operation-<n>` (core-web-app #2188). Until
 * every deployment has it, it falls back to the box headed "Operation N" that
 * holds the reference control; the divs around the rows hold both too and come
 * first in the page, so the last such box is the row. The operator shows its
 * choice as a title, "Union" by default, on both.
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

/** Quotes a value so it can sit inside an attribute selector. */
export function cssEscape(value: string): string {
  return value.replaceAll('\\', '\\\\').replaceAll('"', '\\"');
}

/** The options one control offers. */
export async function scanConfigOptions(control: Locator) {
  const page = control.page();

  /*
   * Which list these options belong to.
   *
   * A label is not unique on the page: "Distribution 1" is offered by every
   * reference field that can point at one, and antd portals each open dropdown
   * into its own child of `<body>` rather than into the field. A page-wide
   * lookup therefore matches the list that is open now together with one a
   * field opened a moment ago, and picking between them by visibility alone is
   * a race against the closing animation. The control names its own list and
   * each option says which list it came from, so ask for the pair.
   *
   * A deployment that exposes no marker falls back to the page-wide lookup.
   */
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
     * What this dropdown holds besides the value that was asked for.
     *
     * Scoped to this control's own options where it names them, so a list that
     * was open a moment ago is out of reach. That holds when the picked option
     * itself is out of view, as in a long list scrolled back to its top. A
     * control that names no list is scoped to the dropdown the picked option
     * sits in instead: antd portals each one into its own child of `<body>`.
     */
    chosenBesides: (value: string, picked: Locator): Locator => {
      const besides = `[data-selected="true"]:not([data-testid="scan-config-option-${cssEscape(value)}"])`;
      return ownedByThisControl
        ? ownedByThisControl.and(page.locator(besides))
        : picked.locator('xpath=ancestor::*[parent::body]').locator(besides);
    },
  };
}

export function scanConfigSweepValues(field: Locator): Locator {
  return field.getByTestId('scan-config-sweep-value');
}

export function scanConfigSweep(field: Locator) {
  return {
    expand: field.getByTestId('scan-config-sweep-expand'),
    add: field.getByTestId('scan-config-sweep-add'),
    remove: field.getByTestId('scan-config-sweep-remove'),
  };
}
