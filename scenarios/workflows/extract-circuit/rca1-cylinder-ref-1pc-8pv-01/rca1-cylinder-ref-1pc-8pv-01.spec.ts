import { expectWillNotGenerate } from '@fixtures/checks/campaign-form';
import { checkCircuitDownloads } from '@fixtures/checks/circuit-downloads';
import { checkProvenance } from '@fixtures/checks/provenance';
import { clickUntil, NO_NAVIGATION } from '@fixtures/interactions';
import {
  cardCount,
  loadSeed,
  notDeployedHere,
  runsOnThisDeployment,
  type ScanConfigCase,
} from '@fixtures/scan-config';
import { scanConfigWords } from '@fixtures/scan-config/activities';
import {
  CAMPAIGN_TIMEOUT,
  campaignTags,
  runCampaign,
  showCoordinate,
} from '@fixtures/steps/campaign';
import { openCircuitDetails } from '@fixtures/steps/circuit-details';
import { chooseEntities, openWorkflowsHub, startWorkflow } from '@fixtures/steps/workflows';
import { CREDITS } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { detailsNodesTable } from '@locators/details-nodes-table';
import { escapeRegExp } from '@locators/helpers';
import { scanConfigEditor, scanConfigResults } from '@locators/scan-config';
import type { Page } from '@playwright/test';

const fixture = loadSeed(import.meta.dir);
const words = scanConfigWords[fixture.activity];

/**
 * Returns the property filter of the neuron set in the seed, such as `{ synapse_class: ['INH'] }`.
 *
 * Every extracted neuron must have one of these values.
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

/** Returns a pattern that matches a text equal to one of `values`. */
function oneOf(values: string[]): RegExp {
  return new RegExp(`^(${values.map(escapeRegExp).join('|')})$`);
}

test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));
test.describe.configure({ timeout: CAMPAIGN_TIMEOUT });

/** Starts the workflow and picks the parent circuit. The form stays open. */
async function openEditor(page: Page, selection = fixture.selection): Promise<void> {
  await startWorkflow(page, fixture.activity, fixture.workflow);
  const missing = await chooseEntities(page, selection);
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
    await expectWillNotGenerate(page);
  });

  for (const configuration of fixture.cases) {
    test(
      `Generate an extraction campaign and launch it: ${configuration.name}`,
      { tag: campaignTags(configuration) },
      async ({ page }) => {
        await openEditor(page, configuration.selection);
        await runCampaign(page, fixture, configuration);

        // For each coordinate, check its card, its downloads, then its nodes table.
        const results = scanConfigResults(page);
        for (const [index, run] of (configuration.expect.completed ?? []).entries()) {
          const [circuit] = Object.keys(run.views ?? {});
          if (!circuit) throw new Error(`Coordinate ${index + 1} names no circuit to read.`);
          await showCoordinate(page, index, run);
          await results.file(circuit).click(NO_NAVIGATION);

          await checkCircuitDownloads(page, { connectivityMatrix: true });

          // Use a new tab, so the campaign stays open for the next coordinate.
          const details = await openCircuitDetails(page, { newTab: true });
          const nodes = detailsNodesTable(details);
          await clickUntil(nodes.show, nodes.grid);
          // This checks every row, so an extra or missing neuron also fails. Each column has the
          // name of its property.
          const neurons = cardCount(configuration, 'Number of neurons', index);
          for (const [property, values] of Object.entries(filteredValues(configuration))) {
            await expect(nodes.column(property)).toHaveText(Array(neurons).fill(oneOf(values)));
          }
          await checkProvenance(details, run);
          await details.close();
        }
      }
    );
  }
});
