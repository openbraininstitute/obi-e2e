import { clickUntil, NO_NAVIGATION } from '@fixtures/interactions';
import {
  cardCount,
  loadSeed,
  notDeployedHere,
  runsOnThisDeployment,
  type ScanConfigCase,
} from '@fixtures/scan-config';
import { scanConfigWords } from '@fixtures/scan-config/activities';
import { campaignTags, campaignTimeout, runCampaign } from '@fixtures/steps/campaign';
import { chooseEntities, openWorkflowsHub, startWorkflow } from '@fixtures/steps/workflows';
import { CREDITS } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { circuitDownloads } from '@locators/circuit-downloads';
import { detailsNodesTable } from '@locators/details-nodes-table';
import { scanConfigEditor, scanConfigResults } from '@locators/scan-config';
import type { Page } from '@playwright/test';

const fixture = loadSeed(import.meta.dir);
const words = scanConfigWords[fixture.activity];

/** What formatBytes prints in core-web-app: "512.3 KB". */
const FILE_SIZE = /\d+(\.\d+)? (Bytes|KB|MB|GB)/;

/** The file obi-one writes the connectivity matrix of a circuit of more than one neuron to. */
const CONNECTIVITY_MATRIX = 'connectivity_matrix.h5';

/**
 * The values the seed's neuron set filters each property on, such as
 * `{ synapse_class: ['INH'] }`: every neuron the extraction keeps holds one.
 */
function filteredValues(configuration: ScanConfigCase): Record<string, string[]> {
  const sets = Object.values(configuration.config.neuron_sets ?? {}) as {
    property_filter?: { filter_dict?: Record<string, unknown[]> }[];
  }[];
  const filter = sets.find((set) => set.property_filter)?.property_filter?.[0]?.filter_dict;
  if (!filter || Object.keys(filter).length === 0) {
    throw new Error(`"${configuration.name}" extracts no neuron set filtered by property.`);
  }
  return Object.fromEntries(
    Object.entries(filter).map(([property, values]) => [property, values.map(String)])
  );
}

/** A cell reading exactly one of `values`. */
function oneOf(values: string[]): RegExp {
  const escaped = values.map((value) => value.replaceAll(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return new RegExp(`^(${escaped.join('|')})$`);
}

test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));
test.describe.configure({ timeout: campaignTimeout(fixture) });

/** Starts the workflow and picks the parent circuit, leaving the form open. */
async function openEditor(page: Page): Promise<void> {
  await startWorkflow(page, fixture.activity, fixture.workflow);
  const missing = await chooseEntities(page, fixture.selection);
  test.skip(missing !== null, missing ?? '');
  await expect(page).toHaveURL(new RegExp(`/configure/${fixture.workflow.type}/`));
}

test.describe('Circuit extraction from rCA1-CYLINDER-REF-1PC-8PV-01', () => {
  test.beforeEach(async ({ page, workspace }) => {
    await openWorkflowsHub(page, workspace);
  });

  test('The form will not launch until it is complete', { tag: CREDITS }, async ({ page }) => {
    await openEditor(page);
    await expect(scanConfigEditor(page).submit).toHaveText(words.generate);
    await expect(scanConfigEditor(page).submit).toBeDisabled();
  });

  for (const configuration of fixture.cases) {
    test(
      `Generate an extraction campaign and launch it: ${configuration.name}`,
      { tag: campaignTags(configuration) },
      async ({ page }) => {
        await openEditor(page);
        await runCampaign(page, fixture, configuration);

        // runCampaign leaves the card of the circuit the seed names open.
        const card = scanConfigResults(page).preview.entity;
        await card.download.click(NO_NAVIGATION);
        const downloads = circuitDownloads(page);
        await expect(downloads.panel).toBeVisible();
        await expect(downloads.fullCircuit).toContainText('Download full circuit');
        await expect(downloads.fullCircuit).toContainText(FILE_SIZE);
        await expect(downloads.file(CONNECTIVITY_MATRIX)).toBeVisible();
        await downloads.close.click(NO_NAVIGATION);
        await expect(downloads.panel).toBeHidden();

        // Last, because the details open in this tab and the campaign is left behind.
        await card.viewDetails.click(NO_NAVIGATION);
        await page.waitForURL(/\/data\/view\//);
        const nodes = detailsNodesTable(page);
        await clickUntil(nodes.show, nodes.grid);
        // Every row, each read: a neuron added or dropped fails here as well. A
        // property's column is named after it, so the filter names the column.
        const neurons = cardCount(configuration, 'Number of neurons');
        for (const [property, values] of Object.entries(filteredValues(configuration))) {
          await expect(nodes.column(property)).toHaveText(Array(neurons).fill(oneOf(values)));
        }
      }
    );
  }
});
