/** Fills the scan config editor from a fixture. */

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

/** Types one configuration into the editor, field by field. */
/** More than this many unasked-for values means the list is not behaving as a list. */
const MAX_EXTRA_SELECTIONS = 20;

/** A control that holds several values at once, rather than one. */
const MULTIPLE_VALUE_CONTROL = '[data-scan-config-block-element$="__multiple"]';

/**
 * How long one attempt at opening a list waits before it is tried again.
 *
 * Short on purpose: the whole point of retrying is not to spend the assertion
 * timeout staring at a list the click never opened.
 */
const OPENS_WITHIN = 5_000;

/**
 * How long one value may take to pick from a list: a section type, or an option
 * of a dropdown. A swallowed click costs a retry or two; past this the list is
 * not coming, and the rest of the test's clock would be spent typing into it.
 */
const PICKS_WITHIN = 45_000;

/**
 * How long the scene beside the form may hold the main thread while it paints.
 *
 * A paint, not a download: the scene's data loads in a worker, and the form
 * needs none of it, so how big a circuit is never sets how long a test waits.
 */
const SCENE_PAINTS_WITHIN = 180_000;

/**
 * The type obi-one gives the e-model optimisation form's Mechanisms section.
 *
 * The one root element the editor does not generate from the schema, so the
 * seed's own type is what says it needs driving by hand.
 */
const E_MODEL_MECHANISMS = 'EModelOptimisationParameters';

export class ScanConfigDriver {
  private readonly editor: ReturnType<typeof scanConfigEditor>;

  constructor(private readonly page: Page) {
    this.editor = scanConfigEditor(page);
  }

  private readonly entryNames = new Map<string, string>();

  /** Fills every root element the configuration names. */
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
   * Opens one root element, and clicks again if the editor did not follow.
   *
   * A popper closing under the pointer swallows the click, and clicking once
   * and then staring spends the whole assertion timeout on a menu that never
   * changed. Escape dismisses what is showing; the retry is what gets there.
   */
  private async openRootElement(rootElement: string, shows: Locator): Promise<void> {
    await expect(async () => {
      await this.page.keyboard.press('Escape');
      await this.editor.rootElement(rootElement).click(NO_NAVIGATION);
      await expect(shows).toBeVisible();
    }, `The editor never opened "${rootElement}".`).toPass();
  }

  /**
   * Presses "add" on one root element.
   *
   * The editor scrolls its middle column to the element it just opened, and a
   * click arriving during that scroll can sit in "scrolling into view if
   * needed" until the action timeout runs out. Scrolling first and clicking on
   * a short clock retries while the column is still; pressing "add" twice only
   * reopens the chooser.
   */
  private async addAnEntry(rootElement: string): Promise<void> {
    const add = this.editor.addEntry(rootElement);

    await expect(async () => {
      /*
       * The scene beside the form paints on the main thread: when its data
       * arrives, and again after an edit such as this "add". A frozen page
       * cannot even be searched for the button, so on CI every 5 s attempt
       * below ran out with it on screen (nbS1, 2026-12-11 and 2026-12-17).
       * Each attempt waits for five quick frames first, ~80 ms on an idle page.
       * Never for the scene to finish loading: nbS1's is a 726 MB download
       * the form does not use, and a larger circuit would only wait longer.
       */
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
        // Reading the page can fail too, when the page is what went wrong.
        const choices = await this.editor.variants.allInnerTexts().catch(() => []);
        throw new Error(
          `The "${rootElement}" chooser offers no "${title ?? entry.type}". It offers: ` +
            `${choices.join(', ') || 'nothing, and could not be read at all'}. ` +
            'Name the one to pick with "$variant" in the fixture.'
        );
      }
      /*
       * The editor disables a variant the circuit does not support, and it
       * reads support from a call of its own. When that call fails the card
       * stays disabled for good, with nothing on the page to say so, and a
       * plain click reports thirty seconds of "element is not enabled".
       */
      await expect(
        variant,
        `The "${title ?? entry.type}" card is offered but disabled, so it cannot be picked. ` +
          'The editor disables a variant the circuit does not support — check whether the ' +
          'circuit properties call failed.'
      ).toBeEnabled();

      /*
       * The chooser can close between being read and being clicked: once on CI
       * the click then waited out its whole timeout for a card no longer on the
       * page. A click that lands creates the entry, so only a card that has
       * gone sends the driver back to "add".
       */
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

      // A task result is picked from the same catalogue a model is, as one row.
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

      // What the browse step already chose arrives filled in, and a fixture that
      // names nothing leaves it that way.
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
   * Types the neuron IDs into the field's editor and applies them.
   *
   * The field then reads how many it holds, which is what proves the editor
   * took them: a list the editor could not read leaves "No IDs" or a lower count.
   */
  private async setNeuronIds(field: Locator, value: unknown, at: string): Promise<void> {
    if (
      !Array.isArray(value) ||
      value.length === 0 ||
      !value.every((id) => Number.isInteger(id) && id >= 0)
    ) {
      throw new Error(`${at}: needs a list of neuron IDs, such as [0] for the first neuron`);
    }
    // The field counts each ID once, so a repeated one would read as a wrong count.
    if (new Set(value).size !== value.length) {
      throw new Error(`${at}: names a neuron ID twice`);
    }
    const ids = scanConfigNeuronIds(field);
    await ids.edit.click(NO_NAVIGATION);
    await ids.editor.focus();
    // Inserted in one event, not typed: under load the editor drops and reorders
    // keystrokes, and twenty five-digit IDs once came out as fifteen.
    await this.page.keyboard.insertText(value.join(', '));
    await ids.apply.click(NO_NAVIGATION);
    await expect(
      ids.count,
      `${at}: the field does not hold the ${value.length} IDs typed`
    ).toContainText(neuronIdCount(value.length));
  }

  /**
   * Adds one "Combine with" row per entry, `[<neuron set>, "union"]`, and picks
   * its neuron set. The operator is left at "Union", its default, and checked:
   * the dropdown draws its other choices with nothing but classes to tell them
   * apart, so a seed asking for another one is stopped rather than guessed at.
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

  /** A number that can be left unset: null clears it. Not a sweep — there is nothing to expand. */
  private async setOptionalNumber(field: Locator, value: unknown): Promise<void> {
    if (value === undefined) return;

    const number = scanConfigOptionalNumber(field);

    if (value === null) {
      await number.clear.click(NO_NAVIGATION);
      return;
    }

    await number.value.fill(String(value));
  }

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
    // Expanding opens the value already there plus one empty row (core-web-app
    // #2080, "one press is enough to start a scan"). Counting from one and
    // then pressing add once more leaves a row the seed never asked for.
    await expect(inputs).toHaveCount(2);
    for (let count = 2; count < value.length; count += 1) {
      await sweep.add.click(NO_NAVIGATION);
      await expect(inputs).toHaveCount(count + 1);
    }
    for (const [index, entry] of value.entries()) {
      await inputs.nth(index).fill(String(entry));
    }
  }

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
   * Ticks the section types locations may be generated on.
   *
   * The seed names them as the schema does, by SWC code — 3 for the basal
   * dendrites, 4 for the apical ones — and obi-one offers the ones the
   * morphology has, by label. The field has no default: since core-web-app
   * #1992 an untouched control holds nothing and the form stays incomplete, so
   * a seed that leaves it out never generates.
   *
   * Each label is typed into the search box and taken with Enter, the only
   * handle the control gives. The box is read-only until it has focus, so it
   * is clicked rather than filled, and like every control here the click can
   * be swallowed by a tooltip drawn under the pointer: Escape dismisses it and
   * the retry gets there. The tag the control then shows is what the retry
   * waits for, and a tag already there is left alone, since Enter on a held
   * value would drop it again.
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
        // Escape keeps what the last try typed: start from an empty search,
        // or every retry searches the label repeated and finds nothing.
        // fill, not Backspace: Backspace on an empty search drops a held tag.
        await picker.search.fill('');
        await picker.search.pressSequentially(label);
        await picker.search.press('Enter');
        await expect(held).toBeVisible({ timeout: OPENS_WITHIN });
      }, `${at}: "${label}" could not be picked. The morphology may have no such sections.`)
        .toPass({
          timeout: PICKS_WITHIN,
        })
        .catch(async (error: unknown) => {
          // The app asks obi-one for the list once and never again (its queries
          // do not retry), so one lost call leaves "No data" until a reload:
          // on 2 Dec this step retried for 18 minutes against an empty list.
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

    // The list stays open after a pick and covers the fields below.
    await this.page.keyboard.press('Escape');
  }

  /**
   * Builds a neuron set's property filter: `[{ "filter_dict": { property:
   * [values] } }]`, as obi-one's schema holds it.
   *
   * The form opens with one empty filter card. Each property is added from
   * the card's list, which closes once it is picked, and its values are then
   * picked as chips. A chip toggles, and shows that it is picked only by its
   * colour, so it is clicked exactly once and never retried: a second click
   * would unpick it. A second filter card ("Add a filter") is not driven yet.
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
   * Picks entities in the editor's own catalogue.
   *
   * Some workflows have no browse step — e-feature extraction chooses its
   * recordings here — so the field opens the same catalogue the browse page
   * shows, and confirms a whole selection at once.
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
   * Ticks the protocols to extract e-features from.
   *
   * Which protocols and amplitudes are offered comes from the chosen recordings.
   * The amplitudes are set rather than left alone because an extraction launched
   * with none is accepted and then fails in the service with "either targets or
   * autotargets should be set".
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

      // A card is labelled without the type's suffix: IDRestProtocol reads "IDRest".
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

  /** Counts the features a ticked protocol carries. The editor fills them in, so nothing is set. */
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
   * Ticks the amplitudes one protocol is extracted at, unticking the rest.
   *
   * Each pair is `[amplitude, forValidation]`: the second box marks an amplitude
   * for validation rather than extraction.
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

    // The open panel covers the next protocol's card.
    await this.page.keyboard.press('Escape');
  }

  /**
   * Picks one entity in the editor's catalogue, by name or by id.
   *
   * An id is for a name two entities share: the public morphologies come in
   * pairs, one registered for the rat and one for the mouse. `scope` says which
   * half of the catalogue holds it. The catalogue first opens on the public
   * entities, and what a run registered — the result of an extraction, say —
   * sits in the project. It then keeps whichever half it showed last, so a pick
   * that follows one from the project names its scope too.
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

  /** Picks an e-type by the label the taxonomy gives it, such as "bAC". */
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
   * It is not generated from the schema: four hand-built tabs, each writing its
   * own part of the value. Mechanism Selection picks the ion channel models,
   * Region Assignment gives each section list the ones it takes, and
   * Parameters Selection says which of their parameters the optimizer may
   * move, and between which bounds. The global and passive parameters arrive
   * filled in, and a seed that names them is refused rather than ignored.
   *
   * The section lists share one "open" drawer across the tabs, and a card
   * toggles it, so each is only pressed when it is not open already.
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

    // The drawers show a model by its entity name, so every id is read into one first.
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
   * Moves to one of the Mechanisms tabs, and clicks again if the editor did
   * not follow. The tab marks itself active: two of them show the same cards,
   * so what is on the page cannot tell them apart.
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
   * Lets the optimizer move one parameter, or pins it.
   *
   * A parameter is offered unticked; ticking it adds it as a fixed value, and
   * "Bounds" swaps that for a lower and an upper one.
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

  private async setSelection(field: Locator, value: unknown, at: string): Promise<void> {
    const option = this.optionValue(value, at);
    if (option === null) return;

    const control = scanConfigControl(field);

    /*
     * Opening a control is swallowed the same way opening a root element is:
     * every field is wrapped in a tooltip trigger, and a tooltip drawn under the
     * pointer takes the click. Clicking once and then waiting spends the whole
     * assertion timeout on a list that never opened — the recording array's
     * "Calculation Method" sat at "Select option" for thirty seconds that way.
     * Escape dismisses whatever is showing; the retry is what gets there.
     *
     * The option is clicked inside the retry, because a list that is closing
     * stays visible for the length of its animation. Asserting visibility here
     * and clicking after the loop reads that frame as "open" and then spends the
     * whole click timeout on an option already on its way out: hidden, for the
     * microcircuit's "Timestamps 0", and gone along with its owner id for the
     * recording array's "LineSource". What the retry waits for is the mark the
     * control puts on the value, which only a click that landed can produce.
     *
     * The ownership marker is resolved inside the retry because opening can
     * remount a schema-driven field, which mints a new one.
     */
    let options = await scanConfigOptions(control);
    let wanted = options.option(option);

    const held = scanConfigHeld(control, option);
    // The list's search box, where the control has one.
    const search = control.getByRole('combobox');

    await expect(async () => {
      // A field arrives filled in when it has one thing to reference, and a list
      // that adds rather than replaces would drop the value on a second click.
      if ((await held.count()) > 0) return;

      await this.page.keyboard.press('Escape');
      await control.click(NO_NAVIGATION);

      options = await scanConfigOptions(control);
      wanted = options.option(option);

      // A long list renders only the options in view, so one further down is
      // not on the page to click: typing it into the list's search brings it up.
      if (!(await wanted.isVisible()) && (await search.count()) > 0) {
        await search.pressSequentially(option);
      }
      await expect(wanted).toBeVisible({ timeout: OPENS_WITHIN });
      await wanted.click({ ...NO_NAVIGATION, timeout: OPENS_WITHIN });

      await expect(held).toHaveCount(1, { timeout: OPENS_WITHIN });
    }, `${at}: "${option}" could not be picked from the control.`).toPass({
      // Bounded: without a limit, a value the list never offers held a slow
      // case's page for its whole four hours.
      timeout: PICKS_WITHIN,
    });

    // A search filters out what else the list holds, the option the app chose
    // by itself among it; cleared, the list shows it again to be dropped.
    if ((await search.count()) > 0 && (await search.inputValue()) !== '') {
      await search.fill('');
    }
    await this.keepOnly(field, options.chosenBesides(option, wanted));

    await expect(control).not.toHaveText(/^Select /);
  }

  /**
   * Leaves a multi-value list holding only what the fixture asked for.
   *
   * A field that takes one value or several renders as a list that adds rather
   * than replaces, and the app picks its first option as soon as the field is
   * empty. Asking for one value therefore left two — the whole-brain drive was
   * generated for "All" as well as the sugar set it named, which is a sweep
   * over two coordinates and, for the "All" one, every neuron of the
   * connectome. Clicking a selected option again is how such a list drops it.
   *
   * A single-value list has closed by now, or holds exactly what was asked
   * for, so there is nothing here for it to do.
   */
  private async keepOnly(field: Locator, extra: Locator): Promise<void> {
    // Only a list that takes several values; a single-value one has closed by now.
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

/**
 * Confirms a picker, and clicks again if the overlay is still there.
 *
 * Confirm can be re-disabled between the check that it is enabled and the
 * click, which leaves the overlay open and the run staring at it for the whole
 * assertion timeout. Once it has closed there is nothing left to click.
 */
async function confirmPicker(
  picker: ReturnType<typeof scanConfigModelPicker>,
  at: string
): Promise<void> {
  await picker.confirm.click(NO_NAVIGATION);
  await expect(picker.overlay, `${at}: the picker never closed.`).toHaveCount(0);
}

/**
 * Opens one drawer of the Mechanisms section, unless it already is.
 *
 * A card toggles its drawer, and the open one is shared across the tabs, so a
 * plain click on the card the last tab left open closes it instead.
 */
async function openDrawer(card: Locator): Promise<void> {
  await expect(card).toBeVisible();
  if ((await card.getAttribute('aria-pressed')) !== 'true') await card.click(NO_NAVIGATION);
  await expect(card).toHaveAttribute('aria-pressed', 'true');
}

type PickedEntity = { name: string; id?: string };

/**
 * The entity a fixture entry points at, by name or by id.
 *
 * An id is read into a name because the catalogue searches by name, and kept
 * because two entities can share one.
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

/** The entity behind a `…FromID` reference: "ElectricalCellRecordingFromID" is a recording. */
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

async function tickRow(
  picker: ReturnType<typeof scanConfigModelPicker>,
  entity: PickedEntity,
  at: string
): Promise<void> {
  const { name, id } = entity;

  // The grid pins its selection column into a row of its own, so an id matches both halves.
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

/** Clicks the 3D viewer until that many locations sit on the neuron. */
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
