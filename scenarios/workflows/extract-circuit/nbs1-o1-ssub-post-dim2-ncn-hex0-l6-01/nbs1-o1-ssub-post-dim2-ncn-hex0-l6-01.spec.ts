import { checkLineage } from '@fixtures/checks/lineage';
import { clickUntil, NO_NAVIGATION } from '@fixtures/interactions';
import {
  cardCount,
  loadSeed,
  notDeployedHere,
  runsOnThisDeployment,
  completedRun,
} from '@fixtures/scan-config';
import { scanConfigWords } from '@fixtures/scan-config/activities';
import { campaignTags, campaignTimeout, runCampaign } from '@fixtures/steps/campaign';
import { chooseEntities, openWorkflowsHub, startWorkflow } from '@fixtures/steps/workflows';
import { CREDITS } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { CONNECTIVITY_MATRIX, FILE_SIZE, circuitDownloads } from '@locators/circuit-downloads';
import { detailsNodesTable } from '@locators/details-nodes-table';
import { scanConfigEditor, scanConfigResults } from '@locators/scan-config';
import type { Page } from '@playwright/test';

const fixture = loadSeed(import.meta.dir);
const words = scanConfigWords[fixture.activity];

test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));
test.describe.configure({ timeout: campaignTimeout(fixture) });

/** Starts the workflow and picks the parent circuit, leaving the form open. */
async function openEditor(page: Page): Promise<void> {
  await startWorkflow(page, fixture.activity, fixture.workflow);
  const missing = await chooseEntities(page, fixture.selection);
  test.skip(missing !== null, missing ?? '');
  await expect(page).toHaveURL(new RegExp(`/configure/${fixture.workflow.type}/`));
}

test.describe('Circuit extraction from nbS1-O1-sSub-post-dim2-nCN-HEX0-L6-01', () => {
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

        const run = completedRun(configuration);
        const names = run.populationNames;
        if (!names) throw new Error(`"${configuration.name}" names no populations to look for.`);

        // runCampaign leaves the card of the circuit the seed names open.
        const card = scanConfigResults(page).preview.entity;
        await card.download.click(NO_NAVIGATION);
        const downloads = circuitDownloads(page);
        await expect(downloads.panel).toBeVisible();
        await expect(downloads.fullCircuit).toContainText('Download full circuit');
        await expect(downloads.fullCircuit).toContainText(FILE_SIZE);
        await expect(downloads.file(CONNECTIVITY_MATRIX)).toBeVisible();
        // A node file per population, named: the one place that names a
        // circuit's only population, which gets no populations menu.
        await expect(downloads.nodePopulations).toHaveCount(names.length);
        for (const name of names) {
          await expect(downloads.nodePopulation(name)).toHaveCount(1);
        }
        await downloads.close.click(NO_NAVIGATION);
        await expect(downloads.panel).toBeHidden();

        // Last, because the details open in this tab and the campaign is left behind.
        await card.viewDetails.click(NO_NAVIGATION);
        await page.waitForURL(/\/data\/view\//);
        const nodes = detailsNodesTable(page);
        if (names.length === 1) {
          // The viewer draws no populations menu for a circuit of one population
          // (core-web-app circuit-scene.tsx), so the table, loaded, says there is none.
          await clickUntil(nodes.show, nodes.grid);
          await expect(nodes.populations).toHaveCount(0);
          const neurons = cardCount(configuration, 'Number of neurons');
          await expect(nodes.count).toHaveText(`${neurons.toLocaleString('en-US')} nodes`);
        } else {
          await clickUntil(nodes.populations, nodes.menu);
          // Every population the seed names, and no other: the virtual ones are
          // told apart by name, all being of type "virtual".
          await expect(nodes.rows).toHaveCount(names.length);
          for (const name of names) {
            await expect(nodes.named(name)).toHaveCount(1);
          }
        }
        await checkLineage(page, run);
      }
    );
  }
});
