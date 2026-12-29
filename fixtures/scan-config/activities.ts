/** The editor's labels for each activity. */

import type { ScanConfigActivity } from './index';

/** The labels that change with the activity: the results tab and the main buttons. */
export type ScanConfigWords = {
  resultsTab: string;
  generate: string;
  newCampaign: string;
  launch: string;
};

/** The editor labels of each activity. */
export const scanConfigWords: Record<ScanConfigActivity, ScanConfigWords> = {
  build: {
    resultsTab: 'results',
    generate: 'Generate build(s)',
    newCampaign: 'New build campaign',
    launch: 'Launch builds',
  },
  simulate: {
    resultsTab: 'simulations',
    generate: 'Generate simulation(s)',
    newCampaign: 'New simulation campaign',
    launch: 'Launch simulations',
  },
  extract: {
    resultsTab: 'extractions',
    generate: 'Generate extraction(s)',
    newCampaign: 'New extraction campaign',
    launch: 'Launch extractions',
  },
  process: {
    resultsTab: 'skeletonizations',
    generate: 'Generate skeletonization(s)',
    newCampaign: 'New skeletonization campaign',
    launch: 'Launch skeletonizations',
  },
  optimize: {
    resultsTab: 'optimizations',
    generate: 'Generate optimization(s)',
    newCampaign: 'New optimization campaign',
    launch: 'Launch optimizations',
  },
};
