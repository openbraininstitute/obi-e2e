/**
 * The action buttons on the detail page of a public entity, one list per entity type.
 *
 * Each button is named by its test id without the `data-view-action-` prefix. The lists follow
 * core-web-app's `ActionMenu`:
 *
 * - Copy ID is always present.
 * - Download follows `isDownloadable`.
 * - Delete appears only on a morphology the project owns, so never on a public entity.
 * - The "Start workflow" box has one button per workflow that accepts the type. Simulate has the id
 *   `simulate`; the others are `<activity>-<target type>`.
 */

import { ExtendedEntitiesTypeDict as Type, type TExtendedEntitiesTypeDict } from './entity-types';

const PLAIN = ['copy-id', 'download'] as const;

const ACTIONS: Partial<Record<TExtendedEntitiesTypeDict, readonly string[]>> = {
  [Type.CellMorphology]: PLAIN,
  [Type.Circuit]: [
    'simulate',
    'build-extracellular_recording_array_campaign',
    'extract-circuit_extraction_campaign',
    ...PLAIN,
  ],
  [Type.ElectricalCellRecording]: ['extract-efeature_extraction_campaign', ...PLAIN],
  [Type.EMCellMesh]: ['process-skeletonization_campaign', ...PLAIN],
  [Type.Emodel]: ['build-memodel_build_campaign', ...PLAIN],
  [Type.ExperimentalBoutonDensity]: ['copy-id'],
  [Type.ExperimentalNeuronDensity]: PLAIN,
  [Type.ExperimentalSynapsesPerConnection]: PLAIN,
  [Type.IonChannelModel]: ['simulate', ...PLAIN],
  [Type.IonChannelRecording]: ['build-ion_channel_build_campaign', ...PLAIN],
  [Type.Memodel]: ['simulate', 'build-build_synaptome_campaign', ...PLAIN],
  // Simulate is added when the circuit has models: see `SIMULATE_IF_MODELS`.
  [Type.SingleNeuronCircuit]: [
    'build-extracellular_recording_array_campaign',
    'build-circuit_synaptic_physiology_campaign',
    'extract-circuit_extraction_campaign',
    ...PLAIN,
  ],
  [Type.SingleNeuronSimulation]: PLAIN,
  [Type.SingleNeuronSynaptome]: ['simulate', ...PLAIN],
  [Type.SingleNeuronSynaptomeSimulation]: PLAIN,
  [Type.SynthesizedCellMorphology]: ['build-memodel_build_campaign', ...PLAIN],
};

/**
 * Types whose detail page has no action menu.
 *
 * A finished simulation opens its campaign editor instead. Tests check that the menu is absent.
 */
const NO_MENU = new Set<TExtendedEntitiesTypeDict>([
  Type.IonChannelModelSimulation,
  Type.MemodelCircuitSimulation,
  Type.MicrocircuitSimulation,
  Type.PairedNeuronCircuitSimulation,
  Type.SingleNeuronCircuitSimulation,
  Type.SmallMicrocircuitSimulation,
  Type.WholeBrainCircuitSimulation,
]);

/**
 * Types that show Simulate only when the entity has `has_electrical_cell_models` set.
 *
 * The first entity in the listing changes over time, so the test reads the flag from the entity it
 * opened.
 */
const SIMULATE_IF_MODELS = new Set<TExtendedEntitiesTypeDict>([Type.SingleNeuronCircuit]);

/** The entity field that decides whether a type in `SIMULATE_IF_MODELS` shows Simulate. */
export type ModelFlags = { has_electrical_cell_models?: boolean };

/**
 * Lists the action buttons a public detail page of this type shows.
 *
 * @param entity - The opened entity. Required for the types in `SIMULATE_IF_MODELS`.
 * @returns The button ids, or `null` when the page has no action menu.
 * @throws When the type has no list in this file, or when a required `entity` is missing.
 */
export function detailActions(
  type: TExtendedEntitiesTypeDict,
  entity?: ModelFlags
): readonly string[] | null {
  if (NO_MENU.has(type)) return null;
  const actions = ACTIONS[type];
  if (!actions) {
    throw new Error(
      `No detail-action contract for "${type}". Add one in fixtures/detail-actions.ts ` +
        'from the buttons its detail page shows, for a public entity.'
    );
  }
  if (!SIMULATE_IF_MODELS.has(type)) return actions;

  if (!entity) {
    throw new Error(`A ${type} shows Simulate only when it has models: pass the opened entity.`);
  }
  return entity.has_electrical_cell_models ? ['simulate', ...actions] : actions;
}
