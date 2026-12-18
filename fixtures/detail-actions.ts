/**
 * The buttons on a public entity's detail page, one row per type the data
 * view tests open, by test id without its `data-view-action-` prefix.
 *
 * Taken from core-web-app's `ActionMenu`. Copy ID is always there, Download
 * follows `isDownloadable`, and Delete is offered only on a morphology the
 * project owns, so a public entity never has it. Since core-web-app #2037 the
 * "Start workflow" box above holds one button per workflow that takes the
 * type: Simulate keeps the id `simulate`, every other one is
 * `<activity>-<target type>`. A public entity can launch all of them.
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
  // Simulate too when the circuit has models: see `SIMULATE_IF_MODELS`.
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
 * A finished simulation opens its campaign editor, which has no action menu.
 * The check is that the menu stays absent.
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
 * Types whose Simulate core-web-app decides from the entity itself: their
 * `isSimulatable` is `has_electrical_cell_models`. Which one the listing shows
 * first changes as circuits are registered (on 18 Dec 2026 the newest gained
 * models and the button appeared), so the test reads the flag from the entity.
 */
const SIMULATE_IF_MODELS = new Set<TExtendedEntitiesTypeDict>([Type.SingleNeuronCircuit]);

/** What `isSimulatable` reads, for a type in `SIMULATE_IF_MODELS`. */
export type ModelFlags = { has_electrical_cell_models?: boolean };

/**
 * The buttons a public detail page of this type shows. `null` means the page
 * has no menu. A type in `SIMULATE_IF_MODELS` needs the opened `entity`.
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
