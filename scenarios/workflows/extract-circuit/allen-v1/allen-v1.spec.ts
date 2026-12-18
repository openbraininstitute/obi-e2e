import { expectWillNotGenerate } from '@fixtures/checks/campaign-form';
import { checkCircuitDownloads } from '@fixtures/checks/circuit-downloads';
import { checkProvenance } from '@fixtures/checks/provenance';
import { clickUntil, NO_NAVIGATION } from '@fixtures/interactions';
import {
  completedRun,
  expectedPopulations,
  loadSeed,
  notDeployedHere,
  runsOnThisDeployment,
} from '@fixtures/scan-config';
import { scanConfigWords } from '@fixtures/scan-config/activities';
import { campaignTags, campaignTimeout, runCampaign } from '@fixtures/steps/campaign';
import { openCircuitDetails } from '@fixtures/steps/circuit-details';
import { chooseEntities, openWorkflowsHub, startWorkflow } from '@fixtures/steps/workflows';
import { CREDITS } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { detailsNodesTable } from '@locators/details-nodes-table';
import { scanConfigEditor } from '@locators/scan-config';
import type { Page } from '@playwright/test';

const fixture = loadSeed(import.meta.dir);
const words = scanConfigWords[fixture.activity];

/** The population types a circuit can extract from. Virtual ones may come along. */
const NON_VIRTUAL_TYPES = ['biophysical', 'point_process'];

test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));
test.describe.configure({ timeout: campaignTimeout(fixture) });

/** Starts the workflow and picks the parent circuit, leaving the form open. */
async function openEditor(page: Page, selection = fixture.selection): Promise<void> {
  await startWorkflow(page, fixture.activity, fixture.workflow);
  const missing = await chooseEntities(page, selection);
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
    await expectWillNotGenerate(page);
  });

  for (const configuration of fixture.cases) {
    test(
      `Generate an extraction campaign and launch it: ${configuration.name}`,
      { tag: campaignTags(configuration) },
      async ({ page }) => {
        await openEditor(page, configuration.selection);
        await runCampaign(page, fixture, configuration);

        // runCampaign leaves the card of the circuit the seed names open.
        await checkCircuitDownloads(page, { connectivityMatrix: true });

        // Last, because the details open in this tab and the campaign is left behind.
        await openCircuitDetails(page);
        const nodes = detailsNodesTable(page);
        await expect(nodes.grid).toBeVisible();
        await clickUntil(nodes.menuTrigger, nodes.menu);
        // Each type the seed names is there once, holding as many nodes as it
        // says; a non-virtual type it does not name is not there at all.
        const populations = expectedPopulations(configuration);
        for (const [type, count] of Object.entries(populations)) {
          await expect(nodes.ofType(type)).toHaveCount(1);
          await nodes.choose(type).click(NO_NAVIGATION);
          const total = count.toLocaleString('en-US');
          await expect(nodes.count).toHaveText(
            new RegExp(`^0/${total} selected\\s*${total}/${total} showing$`)
          );
        }
        for (const absent of NON_VIRTUAL_TYPES.filter((type) => !(type in populations))) {
          await expect(nodes.ofType(absent)).toHaveCount(0);
        }
        await checkProvenance(page, completedRun(configuration));
      }
    );
  }
});
