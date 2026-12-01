import { checkLineage } from '@fixtures/checks/lineage';
import { clickUntil, NO_NAVIGATION } from '@fixtures/interactions';
import {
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
import { circuitDownloads } from '@locators/circuit-downloads';
import { detailsNodesTable } from '@locators/details-nodes-table';
import { scanConfigEditor, scanConfigResults } from '@locators/scan-config';
import type { Page } from '@playwright/test';

const fixture = loadSeed(import.meta.dir);
const words = scanConfigWords[fixture.activity];

/** What formatBytes prints in core-web-app: "512.3 KB". */
const FILE_SIZE = /\d+(\.\d+)? (Bytes|KB|MB|GB)/;

/** The file obi-one writes the connectivity matrix of a circuit whose neurons connect to. */
const CONNECTIVITY_MATRIX = 'connectivity_matrix.h5';

/** The population types a circuit can extract from. Virtual ones may come along. */
const NON_VIRTUAL_TYPES = ['biophysical', 'point_process'];

test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));
test.describe.configure({ timeout: campaignTimeout(fixture) });

/** Starts the workflow and picks the parent circuit, leaving the form open. */
async function openEditor(page: Page): Promise<void> {
  await startWorkflow(page, fixture.activity, fixture.workflow);
  const missing = await chooseEntities(page, fixture.selection);
  test.skip(missing !== null, missing ?? '');
  await expect(page).toHaveURL(new RegExp(`/configure/${fixture.workflow.type}/`));
}

test.describe('Circuit extraction from Allen-V1', () => {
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
        await clickUntil(nodes.populations, nodes.menu);
        // Each type the seed names is there once, holding as many nodes as it
        // says; a non-virtual type it does not name is not there at all.
        const populations = configuration.expect.completed?.[0]?.populations ?? {};
        for (const [type, count] of Object.entries(populations)) {
          await expect(nodes.ofType(type)).toHaveCount(1);
          await nodes.choose(type).click(NO_NAVIGATION);
          await expect(nodes.count).toHaveText(`${count.toLocaleString('en-US')} nodes`);
        }
        for (const absent of NON_VIRTUAL_TYPES.filter((type) => !(type in populations))) {
          await expect(nodes.ofType(absent)).toHaveCount(0);
        }
        await checkLineage(page, completedRun(configuration));
      }
    );
  }
});
