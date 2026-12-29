import { entityName, type EntityTypeName } from '@api/entities';
import { EntityTypeDict } from '@fixtures/entity-types';
import {
  type MechanismModel,
  neuronIdCount,
  scanConfigAmplitudes,
  scanConfigCombination,
  scanConfigControl,
  scanConfigEditor,
  scanConfigEModelMechanisms,
  scanConfigETypePicker,
  scanConfigField,
  scanConfigHeld,
  scanConfigModelPicker,
  scanConfigNeuronIds,
  scanConfigOptionalNumber,
  scanConfigOptions,
  scanConfigPropertyFilter,
  scanConfigProtocol,
  scanConfigSectionTypes,
  scanConfigSweep,
  scanConfigSweepValues,
  sectionTypeLabel,
  uiElementOf,
} from '@locators/scan-config';
import { morphologyLocations, morphologyViewer } from '@locators/viewer';
import { expect, type Locator, type Page } from '@playwright/test';

import { clickUntil, NO_NAVIGATION, untilResponsive } from '../interactions';
import type { ScanConfigCase } from './index';
import { ScanConfigUiElement } from './ui-elements';

/** Maximum number of extra values to remove from a list before the driver reports an error. */
const MAX_EXTRA_SELECTIONS = 20;

/** Matches a control that can hold several values at once. */
const MULTIPLE_VALUE_CONTROL = '[data-scan-config-block-element$="__multiple"]';

/**
 * Maximum time for one attempt to open a list, in milliseconds.
 *
 * It is short so that an ignored click is retried soon.
 */
const OPENS_WITHIN = 5_000;

/**
 * Maximum time to pick one value from a list, in milliseconds.
 *
 * Long enough to retry an ignored click, short enough to leave time for the rest of the test.
 */
const PICKS_WITHIN = 45_000;

/**
 * Maximum time the 3D scene next to the form can block the main thread, in milliseconds.
 *
 * This covers only the drawing. The scene's data loads in a worker and the form does not need it,
 * so the size of a circuit does not change this limit.
 */
const SCENE_PAINTS_WITHIN = 180_000;

/**
 * The schema type of the Mechanisms section in the e-model optimisation form.
 *
 * The editor does not generate this section from the schema, so the driver fills it with its own
 * code.
 */
const E_MODEL_MECHANISMS = 'EModelOptimisationParameters';

/** Fills the scan config editor with one configuration from a seed, field by field. */
export class ScanConfigDriver {
  private readonly editor: ReturnType<typeof scanConfigEditor>;

  constructor(private readonly page: Page) {
    this.editor = scanConfigEditor(page);
  }

  /**
   * The name the editor gave each entry, by `<root element>/<key in the seed>`. Used by references.
   */
  private readonly entryNames = new Map<string, string>();

  /** Fills every root element of the configuration, in the order the seed lists them. */
  async apply(configuration: ScanConfigCase): Promise<void> {
    for (const [rootElement, value] of Object.entries(configuration.config)) {
      if (rootElement === 'type') continue;
      if (!isRecord(value)) throw new Error(`Root element "${rootElement}" must be an object.`);

      if (value.type === E_MODEL_MECHANISMS) {
        await this.fillEModelMechanisms(rootElement, value);
        continue;
      }

      if (typeof value.type === 'string') {
        await this.openRootElement(rootElement, this.editor.block());
        await this.fillBlock(this.editor.block(), value, rootElement);
        continue;
      }

      await this.openRootElement(rootElement, this.editor.addEntry(rootElement));
      await this.fillDictionary(rootElement, value);
    }
  }

  /**
   * Opens one root element and retries until `shows` is visible.
   *
   * A closing popup can intercept the click. Escape closes the popup, and the retry clicks again.
   */
  private async openRootElement(rootElement: string, shows: Locator): Promise<void> {
    await expect(async () => {
      await this.page.keyboard.press('Escape');
      await this.editor.rootElement(rootElement).click(NO_NAVIGATION);
      await expect(shows).toBeVisible();
    }, `The editor never opened "${rootElement}".`).toPass();
  }

  /**
   * Clicks "add" on one root element and waits for the list of variants.
   *
   * The editor scrolls to a newly opened element, and a click during that scroll can hang until the
   * action timeout. This scrolls first and retries with a short timeout. Clicking "add" twice is
   * safe: it only reopens the chooser.
   */
  private async addAnEntry(rootElement: string): Promise<void> {
    const add = this.editor.addEntry(rootElement);

    await expect(async () => {
      // The scene next to the form draws on the main thread when its data arrives and after each
      // edit. The page then does not respond, and the 5 s attempts below time out. Wait for a free
      // main thread before each attempt (about 80 ms on an idle page).
      //
      // Do not wait for the scene to finish loading: it can download over 700 MB that the form does
      // not use.
      await untilResponsive(this.page, SCENE_PAINTS_WITHIN);
      await add.scrollIntoViewIfNeeded({ timeout: 5_000 });
      await add.click({ ...NO_NAVIGATION, timeout: 5_000 });
      await expect(this.editor.variants.first()).toBeVisible({
        timeout: 5_000,
      });
    }, `The editor never offered anything to add to "${rootElement}".`).toPass({
      timeout: SCENE_PAINTS_WITHIN,
    });
  }

  /** Adds each entry of a root element that holds several blocks, and fills it. */
  private async fillDictionary(
    rootElement: string,
    entries: Record<string, unknown>
  ): Promise<void> {
    for (const [key, entry] of Object.entries(entries)) {
      if (!isRecord(entry) || typeof entry.type !== 'string') {
        throw new Error(`Entry "${rootElement}.${key}" must carry a "type".`);
      }

      await this.addAnEntry(rootElement);

      const title = typeof entry.$variant === 'string' ? entry.$variant : undefined;
      const variant = this.editor.variant(entry.type);
      const offered = await variant
        .waitFor({ state: 'visible' })
        .then(() => true)
        .catch(() => false);
      if (!offered) {
        // This read can fail too, when the page itself is broken.
        const choices = await this.editor.variants.allInnerTexts().catch(() => []);
        throw new Error(
          `The "${rootElement}" chooser offers no "${title ?? entry.type}". It offers: ` +
            `${choices.join(', ') || 'nothing, and could not be read at all'}. ` +
            'Name the one to pick with "$variant" in the fixture.'
        );
      }
      // The editor disables a variant the circuit does not support. If the request for the
      // circuit's properties fails, the card stays disabled and the page shows no error. Check it
      // here to fail with a clear message.
      await expect(
        variant,
        `The "${title ?? entry.type}" card is offered but disabled, so it cannot be picked. ` +
          'The editor disables a variant the circuit does not support — check whether the ' +
          'circuit properties call failed.'
      ).toBeEnabled();

      // The chooser can close before the click. Click "add" again only when the card is gone: a
      // click that worked has already created the entry.
      await expect(
        async () => {
          if (!(await variant.isVisible())) await this.addAnEntry(rootElement);
          await variant.click({ ...NO_NAVIGATION, timeout: 5_000 });
        },
        `The "${title ?? entry.type}" card left the chooser before it could be picked.`
      ).toPass({
        timeout: 60_000,
      });

      const created = await this.selectedEntryName(rootElement);
      this.entryNames.set(`${rootElement}/${key}`, created);

      await this.fillBlock(this.editor.block(), entry, rootElement);
    }
  }

  /** Reads the name the editor gave the newest entry, which is the last one in the list. */
  private async selectedEntryName(rootElement: string): Promise<string> {
    let name = '';

    await expect(async () => {
      const entries = this.editor.entriesOf(rootElement);
      const count = await entries.count();
      expect(count).toBeGreaterThan(0);
      name = (await entries.nth(count - 1).innerText()).trim();
      expect(name).not.toBe('');
    }).toPass();

    return name;
  }

  /** Fills each field of a block. Throws when the editor shows no such field. */
  private async fillBlock(
    block: Locator,
    values: Record<string, unknown>,
    rootElement: string
  ): Promise<void> {
    await expect(block).toBeVisible();

    for (const [key, value] of Object.entries(values)) {
      if (key === 'type' || key === '$variant') continue;

      const field = scanConfigField(block, key);
      if ((await field.count()) === 0) {
        const offered = await block
          .locator('[title]')
          .allInnerTexts()
          .catch(() => []);
        throw new Error(
          `The editor renders no field "${key}" in block "${rootElement}". ` +
            `It renders: ${offered.join(', ') || 'nothing'}.`
        );
      }

      const uiElement = await uiElementOf(field.first());
      await this.setField(field.first(), uiElement, value, `${rootElement}.${key}`);
    }
  }

  /** Sets one field with the method for its `ui_element`. Throws on an unknown one. */
  private async setField(
    field: Locator,
    uiElement: string | null,
    value: unknown,
    at: string
  ): Promise<void> {
    switch (uiElement) {
      case ScanConfigUiElement.StringInput:
        await scanConfigControl(field).fill(String(value));
        return;

      case ScanConfigUiElement.BooleanInput: {
        const checkbox = field.getByRole('checkbox');
        if (value === true) await checkbox.check(NO_NAVIGATION);
        else await checkbox.uncheck(NO_NAVIGATION);
        return;
      }

      case ScanConfigUiElement.FloatParameterSweep:
      case ScanConfigUiElement.IntParameterSweep:
        await this.setSweep(field, value, at);
        return;

      case ScanConfigUiElement.FloatOptional:
        await this.setOptionalNumber(field, value);
        return;

      case ScanConfigUiElement.StringSelectionEnhanced:
      case ScanConfigUiElement.Reference:
      case ScanConfigUiElement.EntityPropertyDropdown:
        await this.setSelection(field, value, at);
        return;

      // A task result is selected from the same catalogue as a model.
      case ScanConfigUiElement.ModelSelectorSingle:
      case ScanConfigUiElement.TaskResultSelector:
        await this.pickModel(field, value, at);
        return;

      case ScanConfigUiElement.EtypeSelector:
        await this.pickEType(field, value, at);
        return;

      case ScanConfigUiElement.SelectEFeaturesByProtocol:
        await this.selectProtocols(field, value, at);
        return;

      case ScanConfigUiElement.MorphologyLocationSelection:
        await this.setMorphologyLocations(value, at);
        return;

      case ScanConfigUiElement.MorphologySectionTypeSelection:
        await this.setSectionTypes(field, value, at);
        return;

      case ScanConfigUiElement.NeuronPropertyFilter:
        await this.setPropertyFilter(field, value, at);
        return;
      case ScanConfigUiElement.NeuronIds:
        await this.setNeuronIds(field, value, at);
        return;
      case ScanConfigUiElement.NeuronSetCombination:
        await this.setCombination(field, value, at);
        return;

      // The browse step already filled this field, so there is nothing to set.
      case ScanConfigUiElement.ModelIdentifier:
        return;

      case ScanConfigUiElement.ModelIdentifierMultiple:
        if (value === null || value === undefined) return;
        await this.pickEntities(field, value, at);
        return;

      default:
        throw new Error(
          `${at}: the editor rendered ui_element "${uiElement ?? 'none'}", which this driver ` +
            'does not know how to set. Add a case rather than skipping it.'
        );
    }
  }

  /**
   * Enters the neuron IDs in the field's editor and applies them.
   *
   * The field then shows how many IDs it holds. Checking this number proves that the editor
   * accepted the whole list.
   */
  private async setNeuronIds(field: Locator, value: unknown, at: string): Promise<void> {
    if (
      !Array.isArray(value) ||
      value.length === 0 ||
      !value.every((id) => Number.isInteger(id) && id >= 0)
    ) {
      throw new Error(`${at}: needs a list of neuron IDs, such as [0] for the first neuron`);
    }
    // The field counts each ID once, so a repeated ID would make the count wrong.
    if (new Set(value).size !== value.length) {
      throw new Error(`${at}: names a neuron ID twice`);
    }
    const ids = scanConfigNeuronIds(field);
    await ids.edit.click(NO_NAVIGATION);
    await ids.editor.focus();
    // Insert the text in one event. When typed key by key under load, the editor loses and reorders
    // characters.
    await this.page.keyboard.insertText(value.join(', '));
    await ids.apply.click(NO_NAVIGATION);
    await expect(
      ids.count,
      `${at}: the field does not hold the ${value.length} IDs typed`
    ).toContainText(neuronIdCount(value.length));
  }

  /**
   * Adds one "Combine with" row per `[<neuron set>, "union"]` entry and selects its neuron set.
   *
   * Only "union", the default operator, is supported. The other choices of the dropdown have no
   * test id, so the driver throws when a seed asks for one.
   */
  private async setCombination(field: Locator, value: unknown, at: string): Promise<void> {
    if (!Array.isArray(value) || value.length === 0) {
      throw new Error(`${at}: needs [[<neuron set>, "union"], …], one entry per operation`);
    }
    const combination = scanConfigCombination(field);
    for (const [index, entry] of value.entries()) {
      const where = `${at}[${index}]`;
      if (!Array.isArray(entry) || entry.length !== 2) {
        throw new Error(`${where}: needs [<neuron set>, "union"]`);
      }
      const [neuronSet, operation] = entry as [unknown, unknown];
      if (operation !== 'union') {
        throw new Error(
          `${where}: the driver sets "union" only, the operator's default; ` +
            `"${String(operation)}" needs a test id on the dropdown's choices first`
        );
      }
      await combination.add.click(NO_NAVIGATION);
      const row = combination.operation(index + 1);
      await expect(row, `${where}: pressing "Add operation" added no row.`).toBeVisible();
      await expect(combination.operator(row, 'Union')).toBeVisible();
      await this.setSelection(row, neuronSet, where);
    }
  }

  /**
   * Sets an optional number: `null` clears it. This control is not a sweep, so it has no list to
   * expand.
   */
  private async setOptionalNumber(field: Locator, value: unknown): Promise<void> {
    if (value === undefined) return;

    const number = scanConfigOptionalNumber(field);

    if (value === null) {
      await number.clear.click(NO_NAVIGATION);
      return;
    }

    await number.value.fill(String(value));
  }

  /** Sets a parameter sweep: one number, or a list of at least two values to scan. */
  private async setSweep(field: Locator, value: unknown, at: string): Promise<void> {
    if (value === null || value === undefined) return;

    if (!Array.isArray(value)) {
      await scanConfigSweepValues(field).first().fill(String(value));
      return;
    }

    if (typeof value[0] !== 'number') {
      throw new Error(`${at}: a sweep takes numbers, got ${JSON.stringify(value[0])}`);
    }

    if (value.length < 2) {
      throw new Error(`${at}: a sweep needs at least two values, got ${value.length}`);
    }

    const sweep = scanConfigSweep(field);
    const inputs = scanConfigSweepValues(field);
    await sweep.expand.click(NO_NAVIGATION);
    // Expanding shows the current value and one empty row, so start counting from two. Starting
    // from one adds a row that the seed does not have.
    await expect(inputs).toHaveCount(2);
    for (let count = 2; count < value.length; count += 1) {
      await sweep.add.click(NO_NAVIGATION);
      await expect(inputs).toHaveCount(count + 1);
    }
    for (const [index, entry] of value.entries()) {
      await inputs.nth(index).fill(String(entry));
    }
  }

  /** Places one location per entry in the 3D viewer, then sets each offset. */
  private async setMorphologyLocations(value: unknown, at: string): Promise<void> {
    if (!Array.isArray(value)) {
      throw new Error(`${at}: explicit locations must be a list, one entry per location`);
    }

    const rows = morphologyLocations(this.page);
    await addLocationsFromViewer(this.page, value.length);
    await expect(rows.rows).toHaveCount(value.length);

    for (const [index, entry] of value.entries()) {
      if (!isRecord(entry) || typeof entry.offset !== 'number') {
        throw new Error(`${at}[${index}]: needs an "offset" between 0 and 1`);
      }
      await rows.offset(index).fill(String(entry.offset));
    }
  }

  /**
   * Selects the section types on which locations can be generated.
   *
   * The seed gives SWC codes, as the schema does: 3 for basal dendrites, 4 for apical ones. The
   * control shows labels, and only for the sections the morphology has. The field has no default,
   * and the form stays incomplete without a value.
   *
   * Each label is typed in the search box and accepted with Enter. The box is read-only until it
   * has focus, so it is clicked first. A tooltip can block that click: Escape closes it and the
   * retry clicks again. A label that is already selected is skipped, because Enter would remove it.
   */
  private async setSectionTypes(field: Locator, value: unknown, at: string): Promise<void> {
    if (!Array.isArray(value) || value.length === 0) {
      throw new Error(
        `${at}: needs the SWC section types to place on, such as [3] for the basal dendrites`
      );
    }

    const picker = scanConfigSectionTypes(field);

    for (const [index, code] of value.entries()) {
      const label = sectionTypeLabel(code, `${at}[${index}]`);
      const held = picker.held(label);

      await expect(async () => {
        if ((await held.count()) > 0) return;

        await this.page.keyboard.press('Escape');
        await picker.search.click({ ...NO_NAVIGATION, timeout: OPENS_WITHIN });
        // Escape keeps the text of the previous attempt, so clear the search first. Use `fill`, not
        // Backspace: Backspace in an empty search removes a selected value.
        await picker.search.fill('');
        await picker.search.pressSequentially(label);
        await picker.search.press('Enter');
        await expect(held).toBeVisible({ timeout: OPENS_WITHIN });
      }, `${at}: "${label}" could not be picked. The morphology may have no such sections.`)
        .toPass({
          timeout: PICKS_WITHIN,
        })
        .catch(async (error: unknown) => {
          // The app requests this list once and never retries. If that request fails, the list
          // stays empty until a reload, so report that cause.
          await picker.search.fill('').catch(() => {});
          if (await picker.notLoaded.isVisible()) {
            throw new Error(
              `${at}: the app could not load the morphology's section types from obi-one, ` +
                `and it does not ask again, so "${label}" can never be picked on this page.`
            );
          }
          throw error;
        });
    }

    // The list stays open after a selection and covers the fields below.
    await this.page.keyboard.press('Escape');
  }

  /**
   * Sets the property filter of a neuron set: `[{ "filter_dict": { property: [values] } }]`, as in
   * obi-one's schema.
   *
   * The form starts with one empty filter card. Each property is added from the card's list, then
   * its values are selected as chips. Click a chip only once and never retry: a second click
   * unselects it, and only its colour shows its state. The driver does not support a second filter
   * card.
   */
  private async setPropertyFilter(field: Locator, value: unknown, at: string): Promise<void> {
    const filter = Array.isArray(value) && value.length === 1 ? value[0] : null;
    const properties = isRecord(filter) && isRecord(filter.filter_dict) ? filter.filter_dict : null;
    if (properties === null || Object.keys(properties).length === 0) {
      throw new Error(
        `${at}: needs one filter, [{ "filter_dict": { "<property>": ["<value>"] } }]; ` +
          'the driver does not add a second filter card yet'
      );
    }

    const picker = scanConfigPropertyFilter(field);

    for (const [property, values] of Object.entries(properties)) {
      if (!Array.isArray(values) || values.length === 0) {
        throw new Error(`${at}.${property}: needs at least one value to pick`);
      }

      await expect(async () => {
        if ((await picker.property(property).count()) > 0) return;

        await this.page.keyboard.press('Escape');
        await picker.addProperty.click({ ...NO_NAVIGATION, timeout: OPENS_WITHIN });
        await picker.propertyOption(property).click({ ...NO_NAVIGATION, timeout: OPENS_WITHIN });
        await expect(picker.property(property)).toBeVisible({ timeout: OPENS_WITHIN });
      }, `${at}: the filter offers no property "${property}".`).toPass();

      for (const wanted of values) {
        await expect(
          picker.value(String(wanted)),
          `${at}.${property}: no "${wanted}" to pick.`
        ).toBeVisible();
        await picker.value(String(wanted)).click(NO_NAVIGATION);
      }
    }
  }

  /**
   * Selects several entities in the editor's catalogue and confirms them together.
   *
   * Workflows without a browse step need this. For example, e-feature extraction selects its
   * recordings here.
   */
  private async pickEntities(field: Locator, value: unknown, at: string): Promise<void> {
    if (!Array.isArray(value)) {
      throw new Error(`${at}: needs a list of entities to pick, one entry each`);
    }

    const wanted = await Promise.all(
      value.map((entry, index) => entityToPick(entry, `${at}[${index}]`))
    );

    const picker = scanConfigModelPicker(this.page);
    await field.getByTestId('scan-config-select-model').first().click(NO_NAVIGATION);

    const catalogue = picker.panel;
    await expect(catalogue).toBeVisible();

    for (const entity of wanted) {
      await catalogue.getByTestId('data-grid-search').fill(entity.name);
      await tickRow(picker, entity, at);
    }
    await expect(picker.confirm).toBeEnabled();

    await confirmPicker(picker, at);

    for (const entity of wanted) {
      await expect(field).toContainText(entity.name);
    }
  }

  /**
   * Selects the protocols to extract e-features from.
   *
   * The chosen recordings decide which protocols and amplitudes are available. Always set the
   * amplitudes: without any, the launch is accepted but the extraction fails in the service.
   */
  private async selectProtocols(field: Locator, value: unknown, at: string): Promise<void> {
    const protocols = isRecord(value) ? value.protocols : null;
    if (!Array.isArray(protocols) || protocols.length === 0) {
      throw new Error(`${at}: needs "protocols", one entry per protocol to extract from`);
    }

    for (const [index, entry] of protocols.entries()) {
      const where = `${at}.protocols[${index}]`;
      if (!isRecord(entry) || typeof entry.type !== 'string') {
        throw new Error(`${where}: needs the protocol's "type", such as "IDRestProtocol"`);
      }

      // The card's label has no "Protocol" suffix: `IDRestProtocol` is shown as "IDRest".
      const label = entry.type.replace(/Protocol$/, '');
      const protocol = scanConfigProtocol(field, entry.type);

      await expect(
        protocol.select,
        `The chosen recordings offer no "${label}" protocol for ${where}.`
      ).toBeVisible();
      await protocol.select.check(NO_NAVIGATION);

      await this.checkProtocolFeatures(protocol, label, entry.features, where);
      await this.setProtocolAmplitudes(protocol, label, entry.extraction_amplitudes, where);
    }
  }

  /**
   * Checks the number of features of a selected protocol. The editor fills them in, so none are
   * set.
   */
  private async checkProtocolFeatures(
    protocol: ReturnType<typeof scanConfigProtocol>,
    label: string,
    features: unknown,
    at: string
  ): Promise<void> {
    if (!Array.isArray(features)) return;

    if ((await protocol.expand.getAttribute('aria-expanded')) === 'false') {
      await protocol.expand.click(NO_NAVIGATION);
    }

    await expect(
      protocol.features,
      `${at}: "${label}" carries a different set of features than the fixture expects.`
    ).toHaveCount(features.length);
  }

  /**
   * Selects the amplitudes for one protocol and unselects all others.
   *
   * @param amplitudes - Pairs of `[amplitude, forValidation]`, with the amplitude in nA. When
   * `forValidation` is true, the amplitude is also marked for validation.
   */
  private async setProtocolAmplitudes(
    protocol: ReturnType<typeof scanConfigProtocol>,
    label: string,
    amplitudes: unknown,
    at: string
  ): Promise<void> {
    if (!Array.isArray(amplitudes)) return;

    const wanted = new Map(
      amplitudes.map((pair, index) => {
        if (!Array.isArray(pair) || typeof pair[0] !== 'number') {
          throw new Error(
            `${at}.extraction_amplitudes[${index}]: needs [amplitude, forValidation]`
          );
        }
        return [String(pair[0]), pair[1] === true];
      })
    );

    await protocol.settings.click(NO_NAVIGATION);

    const panel = scanConfigAmplitudes(this.page);

    await expect(
      panel.rows,
      `${at}: "${label}" offers no amplitudes, so this extraction has nothing to run on.`
    ).not.toHaveCount(0);

    const offered = new Set<string>();

    for (const row of await panel.rows.all()) {
      const amplitude = await panel.amplitudeOf(row);
      offered.add(amplitude);

      const forValidation = wanted.get(amplitude);
      const extract = panel.extract(row);

      if (forValidation === undefined) {
        await extract.uncheck(NO_NAVIGATION);
        continue;
      }

      await extract.check(NO_NAVIGATION);
      const validation = panel.validation(row);
      if (forValidation) await validation.check(NO_NAVIGATION);
      else await validation.uncheck(NO_NAVIGATION);
    }

    const missing = [...wanted.keys()].filter((amplitude) => !offered.has(amplitude));
    if (missing.length > 0) {
      throw new Error(
        `${at}: the chosen recordings no longer hold ${missing.join(', ')} nA for "${label}". ` +
          `They offer ${[...offered].join(', ') || 'nothing'}.`
      );
    }

    // The open panel covers the card of the next protocol.
    await this.page.keyboard.press('Escape');
  }

  /**
   * Selects one entity in the editor's catalogue, by name or by id.
   *
   * Use an id when several entities share the name. `scope` selects the public entities or those of
   * the project, where a run registers its results. The catalogue keeps the scope it showed last,
   * so a selection that follows one from the project must also set its scope.
   */
  private async pickModel(field: Locator, value: unknown, at: string): Promise<void> {
    const entity = await entityToPick(value, at);

    const scope = isRecord(value) ? value.scope : undefined;
    if (scope !== undefined && scope !== 'public' && scope !== 'project') {
      throw new Error(`${at}: "scope" must be "public" or "project", got ${JSON.stringify(scope)}`);
    }

    const picker = scanConfigModelPicker(this.page);
    await field.getByTestId('scan-config-select-model').first().click(NO_NAVIGATION);

    const catalogue = picker.panel;
    await expect(catalogue).toBeVisible();

    if (scope !== undefined) {
      const control = picker.scope(scope);
      await clickUntil(control.target, control.shown);
    }

    await catalogue.getByRole('textbox', { name: 'Search' }).fill(entity.name);

    await tickRow(picker, entity, at);
    await expect(
      picker.confirm,
      `${at}: "${entity.name}" was selected but the picker cannot confirm it.`
    ).toBeEnabled();

    await confirmPicker(picker, at);
  }

  /** Selects an e-type by its label, such as "bAC". */
  private async pickEType(field: Locator, value: unknown, at: string): Promise<void> {
    if (!isRecord(value) || typeof value.name !== 'string') {
      throw new Error(`${at}: needs a { "name": … } naming the e-type, such as "bAC"`);
    }

    const picker = scanConfigETypePicker(field);

    await clickUntil(picker.open, picker.search);
    await picker.search.fill(value.name);

    await expect(
      picker.option(value.name),
      `${at}: no e-type is called "${value.name}".`
    ).toBeVisible();
    await picker.option(value.name).click(NO_NAVIGATION);

    await expect(
      field,
      `${at}: "${value.name}" was picked but the field does not show it.`
    ).toContainText(value.name);
  }

  /**
   * Fills the Mechanisms section of the e-model optimisation form.
   *
   * The driver uses three of its four tabs:
   *
   * - Mechanism Selection: selects the ion channel models.
   * - Region Assignment: assigns models to each section list.
   * - Parameters Selection: sets which parameters the optimizer can change, and their bounds.
   *
   * The global and passive parameters keep the form's own values. A seed that sets them is refused.
   */
  private async fillEModelMechanisms(
    rootElement: string,
    value: Record<string, unknown>
  ): Promise<void> {
    const unsupported = ['global_parameters', 'base_parameters', 'distribution_parameters'].filter(
      (key) => key in value
    );
    if (unsupported.length > 0) {
      throw new Error(
        `${rootElement}: the driver keeps the form's own ${unsupported.join(', ')}. ` +
          'Leave them out of the seed, or teach the driver the Global Parameters tab.'
      );
    }

    const mechanisms = isRecord(value.mechanisms) ? value.mechanisms : null;
    const models = mechanisms?.ion_channel_models;
    const regions = mechanisms?.mechanism_regions;
    if (!Array.isArray(models) || models.length === 0 || !isRecord(regions)) {
      throw new Error(
        `${rootElement}.mechanisms: needs "ion_channel_models" and the "mechanism_regions" ` +
          'each of them goes to'
      );
    }

    const section = scanConfigEModelMechanisms(this.page);
    const middle = this.page.getByTestId('scan-config-middle-content');
    const at = `${rootElement}.mechanisms`;

    // The drawers show each model by its entity name, so read the name of every id first.
    const picked = new Map<string, MechanismModel>();
    for (const [index, entry] of models.entries()) {
      const model = await entityToPick(entry, `${at}.ion_channel_models[${index}]`);
      picked.set(model.id ?? model.name, model);
    }
    const modelOf = (reference: unknown, where: string): MechanismModel => {
      const key = isRecord(reference) ? (reference.id_str ?? reference.name) : undefined;
      const model = typeof key === 'string' ? picked.get(key) : undefined;
      if (model === undefined) {
        throw new Error(`${where}: assigns a model "ion_channel_models" does not list`);
      }
      return model;
    };

    await this.openMechanismsTab(section, 'mechanism_selection');
    await this.pickEntities(middle, models, `${at}.ion_channel_models`);

    const assignments = Object.entries(regions).map(([region, entries]) => {
      if (!Array.isArray(entries) || entries.length === 0) {
        throw new Error(`${at}.mechanism_regions.${region}: needs at least one model`);
      }
      return { region, entries: entries.filter(isRecord) };
    });

    if (assignments.length === 0) {
      throw new Error(`${at}.mechanism_regions: names no section list`);
    }

    await this.openMechanismsTab(section, 'region_assignment');
    for (const { region, entries } of assignments) {
      await openDrawer(section.sectionList(region));
      for (const [index, entry] of entries.entries()) {
        const model = modelOf(
          entry.ion_channel_model,
          `${at}.mechanism_regions.${region}[${index}]`
        );
        await section.assign(model).check(NO_NAVIGATION);
        await expect(section.assign(model)).toBeChecked();
      }
    }

    await this.openMechanismsTab(section, 'parameters_selection');
    for (const { region, entries } of assignments) {
      for (const [index, entry] of entries.entries()) {
        const where = `${at}.mechanism_regions.${region}[${index}]`;
        const parameters = isRecord(entry.parameters) ? Object.entries(entry.parameters) : [];
        if (parameters.length === 0) continue;

        await openDrawer(section.sectionList(region));
        await openDrawer(section.model(modelOf(entry.ion_channel_model, where)));

        for (const [parameter, selection] of parameters) {
          await this.setOptimizationParameter(
            section,
            parameter,
            selection,
            `${where}.parameters.${parameter}`
          );
        }
      }
    }
  }

  /**
   * Opens one of the Mechanisms tabs and retries until it is active.
   *
   * It checks the tab's own `data-active` mark, because two of the tabs show the same cards.
   */
  private async openMechanismsTab(
    section: ReturnType<typeof scanConfigEModelMechanisms>,
    tab: string
  ): Promise<void> {
    const item = section.tab(tab);

    await expect(async () => {
      await this.page.keyboard.press('Escape');
      await item.click(NO_NAVIGATION);
      await expect(item).toHaveAttribute('data-active', 'true', { timeout: OPENS_WITHIN });
    }, `The Mechanisms section never opened "${tab}".`).toPass();
  }

  /**
   * Sets one parameter: bounds the optimizer can search between, or a fixed value.
   *
   * Selecting a parameter adds it as a fixed value. "Bounds" replaces that value with a lower and
   * an upper one.
   */
  private async setOptimizationParameter(
    section: ReturnType<typeof scanConfigEModelMechanisms>,
    name: string,
    selection: unknown,
    at: string
  ): Promise<void> {
    const optimization = isRecord(selection) && isRecord(selection.value) ? selection.value : null;
    const bounds = optimization?.bounds;
    const fixed = optimization?.value;

    const parameter = section.parameter(name);
    await expect(parameter.row, `${at}: the model offers no parameter "${name}".`).toBeVisible();

    await parameter.include.check(NO_NAVIGATION);

    if (optimization?.mode === 'bounds') {
      if (
        !Array.isArray(bounds) ||
        bounds.length !== 2 ||
        !bounds.every((b) => typeof b === 'number')
      ) {
        throw new Error(`${at}: "bounds" mode needs "bounds": [lower, upper]`);
      }
      await parameter.mode('Bounds').check(NO_NAVIGATION);
      await parameter.min.fill(String(bounds[0]));
      await parameter.max.fill(String(bounds[1]));
      return;
    }

    if (typeof fixed !== 'number') {
      throw new Error(`${at}: needs { "mode": "bounds", "bounds": […] } or a fixed "value"`);
    }
    await parameter.value.fill(String(fixed));
  }

  /** Selects one value from a dropdown. A field without a value in the seed is left as it is. */
  private async setSelection(field: Locator, value: unknown, at: string): Promise<void> {
    const option = this.optionValue(value, at);
    if (option === null) return;

    const control = scanConfigControl(field);

    // A tooltip can intercept the click that opens the list, so Escape closes it and the retry
    // clicks again.
    //
    // Click the option inside the retry: a closing list stays visible during its animation, so the
    // option can disappear between the check and the click. The retry ends only when the control
    // shows the value as selected.
    //
    // Find the control's options again on each attempt, because opening the list can remount the
    // field and change its owner id.
    let options = await scanConfigOptions(control);
    let wanted = options.option(option);

    const held = scanConfigHeld(control, option);
    // The list's search box, if the control has one.
    const search = control.getByRole('combobox');

    await expect(async () => {
      // The app fills the field by itself when there is only one choice. In a list with several
      // values, a second click would remove it.
      if ((await held.count()) > 0) return;

      await this.page.keyboard.press('Escape');
      await control.click(NO_NAVIGATION);

      options = await scanConfigOptions(control);
      wanted = options.option(option);

      // A long list renders only the visible options. Search for the option when it is not
      // rendered.
      if (!(await wanted.isVisible()) && (await search.count()) > 0) {
        await search.pressSequentially(option);
      }
      await expect(wanted).toBeVisible({ timeout: OPENS_WITHIN });
      await wanted.click({ ...NO_NAVIGATION, timeout: OPENS_WITHIN });

      await expect(held).toHaveCount(1, { timeout: OPENS_WITHIN });
    }, `${at}: "${option}" could not be picked from the control.`).toPass({
      // Without this limit, a value that the list never offers would block the test until its own
      // timeout.
      timeout: PICKS_WITHIN,
    });

    // The search hides the other selected values. Clear it so that `keepOnly` can see and remove
    // them.
    if ((await search.count()) > 0 && (await search.inputValue()) !== '') {
      await search.fill('');
    }
    await this.keepOnly(field, options.chosenBesides(option, wanted));

    await expect(control).not.toHaveText(/^Select /);
  }

  /**
   * Removes every value the seed did not ask for from a list that accepts several.
   *
   * The app selects the first option by itself when such a field is empty, and a new selection adds
   * to it. An extra value would add runs to the campaign. Clicking a selected option again removes
   * it.
   *
   * A list with a single value needs no change.
   */
  private async keepOnly(field: Locator, extra: Locator): Promise<void> {
    // A list with a single value is already closed here.
    const multiple = field
      .locator(MULTIPLE_VALUE_CONTROL)
      .or(field.and(this.page.locator(MULTIPLE_VALUE_CONTROL)));
    if ((await multiple.count()) === 0) return;

    for (let dropped = 0; dropped < MAX_EXTRA_SELECTIONS; dropped += 1) {
      if ((await extra.count()) === 0) return;
      await extra.first().click({ ...NO_NAVIGATION, force: true });
    }

    expect(await extra.count(), 'The list kept offering values that were never asked for.').toBe(0);
  }

  /**
   * Returns the text of the option to select, or `null` when the seed gives no value.
   *
   * A reference to another block becomes the name the editor gave that block.
   */
  private optionValue(value: unknown, at: string): string | null {
    if (value === null || value === undefined) return null;
    if (typeof value === 'string') return value;

    if (isRecord(value) && typeof value.block_name === 'string') {
      const dictionary = String(value.block_dict_name ?? '');
      const created = this.entryNames.get(`${dictionary}/${value.block_name}`);
      if (!created) {
        throw new Error(
          `${at}: references "${dictionary}.${value.block_name}", which the fixture never adds. ` +
            'A referenced block must appear earlier in the configuration.'
        );
      }
      return created;
    }

    throw new Error(`${at}: cannot select from ${JSON.stringify(value)}`);
  }
}

/** Confirms the picker's selection and waits for the picker to close. */
async function confirmPicker(
  picker: ReturnType<typeof scanConfigModelPicker>,
  at: string
): Promise<void> {
  await picker.confirm.click(NO_NAVIGATION);
  await expect(picker.overlay, `${at}: the picker never closed.`).toHaveCount(0);
}

/**
 * Opens one drawer of the Mechanisms section if it is closed.
 *
 * A click toggles the drawer, and the open drawer stays open across tabs. A click on an open one
 * would close it.
 */
async function openDrawer(card: Locator): Promise<void> {
  await expect(card).toBeVisible();
  if ((await card.getAttribute('aria-pressed')) !== 'true') await card.click(NO_NAVIGATION);
  await expect(card).toHaveAttribute('aria-pressed', 'true');
}

/** The entity to select: the name to search for, and the id when the seed gives one. */
type PickedEntity = { name: string; id?: string };

/**
 * Reads the entity a seed entry names, by name or by id.
 *
 * The catalogue searches by name, so an id is turned into a name. The id is kept too, because
 * several entities can share a name.
 */
async function entityToPick(entry: unknown, at: string): Promise<PickedEntity> {
  if (isRecord(entry) && typeof entry.name === 'string') return { name: entry.name };

  if (isRecord(entry) && typeof entry.id_str === 'string') {
    const type = entityTypeOf(entry.type, at);
    return { id: entry.id_str, name: await entityName(type, entry.id_str) };
  }

  throw new Error(
    `${at}: needs a { "name": … } naming the entity, or a { "id_str": …, "type": … } ` +
      'such as "ElectricalCellRecordingFromID"'
  );
}

/**
 * Returns the entity type of a `…FromID` reference: "ElectricalCellRecordingFromID" is an
 * `ElectricalCellRecording`.
 */
function entityTypeOf(type: unknown, at: string): EntityTypeName {
  const named = typeof type === 'string' ? type.replace(/FromID$/, '') : '';
  if (!(named in EntityTypeDict)) {
    throw new Error(
      `${at}: "type" must name an entity, such as "ElectricalCellRecordingFromID", ` +
        `got ${JSON.stringify(type)}`
    );
  }
  return named as EntityTypeName;
}

/** Selects the row of one entity in the picker and checks that it is selected. */
async function tickRow(
  picker: ReturnType<typeof scanConfigModelPicker>,
  entity: PickedEntity,
  at: string
): Promise<void> {
  const { name, id } = entity;

  // `first()`: the grid renders its fixed selection column as a separate row, so an id matches
  // twice.
  const row = id ? picker.rowWithId(id).first() : picker.row(name);
  await expect(row, `No exact "${name}" row to pick for ${at}.`).toBeVisible();

  const rowId = id ?? (await row.getAttribute('row-id'));
  if (!rowId) {
    throw new Error(`The "${name}" row for ${at} has no stable selection ID.`);
  }

  const control = picker.selectionControl(rowId);
  await expect(control, `No selection control for "${name}" in ${at}.`).toBeVisible();
  await control.click(NO_NAVIGATION);
  await expect(row, `The "${name}" row in ${at} was not selected.`).toHaveAttribute(
    'aria-selected',
    'true'
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Clicks points in the 3D viewer until the neuron has `count` locations.
 *
 * @throws When too few of the sampled points are on the neuron.
 */
export async function addLocationsFromViewer(page: Page, count: number): Promise<void> {
  const scene = morphologyViewer(page).scene;
  await expect(scene).toBeVisible();

  const box = await scene.boundingBox();
  if (!box) throw new Error('The 3D viewer has no size, so there is nothing to click.');

  const rows = morphologyLocations(page).rows;
  let placed = await rows.count();

  for (const y of [0.35, 0.45, 0.3, 0.55, 0.25, 0.6, 0.4, 0.65]) {
    for (const x of [0.45, 0.55, 0.4, 0.6, 0.35, 0.65, 0.5, 0.3]) {
      if (placed >= count) return;

      await page.mouse.click(box.x + box.width * x, box.y + box.height * y);

      const landed = await expect(async () => {
        expect(await rows.count()).not.toBe(placed);
      })
        .toPass({ timeout: 1_500 })
        .then(() => true)
        .catch(() => false);

      if (landed) placed = await rows.count();
    }
  }

  if (placed < count) {
    throw new Error(
      `Only ${placed} of ${count} locations could be placed: no more of the sampled points ` +
        'landed on a neurite.'
    );
  }
}
