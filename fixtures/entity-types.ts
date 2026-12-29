/** Entity type names, spelled as the backend spells them. */

import { kebabCase } from 'es-toolkit';

/** The entity types the backend defines, by the name the tests use for them. */
export const EntityTypeDict = {
  AnalysisNotebookResult: 'analysis_notebook_result',
  AnalysisNotebookTemplate: 'analysis_notebook_template',
  AnalysisSoftwareSourceCode: 'analysis_software_source_code',
  BrainAtlas: 'brain_atlas',
  BrainAtlasRegion: 'brain_atlas_region',
  CellComposition: 'cell_composition',
  CellMorphology: 'cell_morphology',
  Circuit: 'circuit',
  CircuitExtractionCampaign: 'circuit_extraction_campaign',
  CircuitExtractionConfig: 'circuit_extraction_config',
  EFeatureExtractionCampaign: 'efeature_extraction_campaign',
  EFeatureExtractionConfig: 'efeature_extraction_config',
  EFeatureExtractionResult: 'efeature_extraction_result',
  ElectricalCellRecording: 'electrical_cell_recording',
  EMCellMesh: 'em_cell_mesh',
  Emodel: 'emodel',
  EmSynapseMappingCampaign: 'em_synapse_mapping_campaign',
  EmSynapseMappingConfig: 'em_synapse_mapping_config',
  ExperimentalBoutonDensity: 'experimental_bouton_density',
  ExperimentalNeuronDensity: 'experimental_neuron_density',
  ExperimentalSynapsesPerConnection: 'experimental_synapses_per_connection',
  IonChannelModel: 'ion_channel_model',
  IonChannelModelingCampaign: 'ion_channel_modeling_campaign',
  IonChannelModelingConfig: 'ion_channel_modeling_config',
  IonChannelRecording: 'ion_channel_recording',
  Memodel: 'memodel',
  Mesh: 'mesh',
  Simulation: 'simulation',
  SimulatableExtracellularRecordingArray: 'simulatable_extracellular_recording_array',
  SimulationCampaign: 'simulation_campaign',
  SingleNeuronSimulation: 'single_neuron_simulation',
  SingleNeuronSynaptome: 'single_neuron_synaptome',
  SingleNeuronSynaptomeSimulation: 'single_neuron_synaptome_simulation',
  SkeletonizationCampaign: 'skeletonization_campaign',
  Subject: 'subject',
  SynapticPathway: 'synaptic_pathway',
  TaskConfig: 'task_config',
  TaskResult: 'task_result',
  ValidationResult: 'validation_result',
} as const;

/** The backend entity types plus more types the app uses, such as circuits by size. */
export const ExtendedEntitiesTypeDict = {
  ...EntityTypeDict,
  BrainRegion: 'brain_region',
  BrainSystems: 'brain_system',
  BuildSynaptomeCampaign: 'build_synaptome_campaign',
  ExtracellularRecordingArrayCampaign: 'extracellular_recording_array_campaign',
  IonChannelModelSimulation: 'ion_channel_model_simulation',
  MemodelCircuit: 'me_model_circuit',
  MemodelCircuitSimulation: 'me_model_circuit_simulation',
  Metabolism: 'metabolism',
  Microcircuit: 'micro_circuit',
  MicrocircuitSimulation: 'microcircuit_simulation',
  NGVCircuit: 'ngv_circuit',
  NGVUnit: 'ngv_unit',
  PairedNeuronCircuit: 'paired_neuron_circuit',
  PairedNeuronCircuitSimulation: 'paired_neuron_circuit_simulation',
  RegionCircuitSimulation: 'region_circuit_simulation',
  SingleNeuronCircuit: 'single_neuron_circuit',
  SingleNeuronCircuitSimulation: 'single_neuron_circuit_simulation',
  SmallMicrocircuit: 'small_micro_circuit',
  SmallMicrocircuitSimulation: 'small_microcircuit_simulation',
  SynthesizedCellMorphology: 'synthesized_cell_morphology',
  UniversalCellMorphology: 'universal_cell_morphology',
  WholeBrain: 'whole_brain',
  WholeBrainCircuitSimulation: 'whole_brain_circuit_simulation',
} as const;

/** Any type name in {@link ExtendedEntitiesTypeDict}. */
export type TExtendedEntitiesTypeDict =
  (typeof ExtendedEntitiesTypeDict)[keyof typeof ExtendedEntitiesTypeDict];

/** Returns the URL slug of the listing for an entity type. */
export function entitySlug(type: TExtendedEntitiesTypeDict): string {
  return kebabCase(type);
}
