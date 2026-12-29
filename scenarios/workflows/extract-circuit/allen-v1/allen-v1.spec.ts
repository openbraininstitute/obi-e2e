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
import { CAMPAIGN_TIMEOUT, campaignTags, runCampaign } from '@fixtures/steps/campaign';
import { openCircuitDetails } from '@fixtures/steps/circuit-details';
import { chooseEntities, openWorkflowsHub, startWorkflow } from '@fixtures/steps/workflows';
import { CREDITS } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { detailsNodesTable } from '@locators/details-nodes-table';
import { scanConfigEditor } from '@locators/scan-config';
import type { Page } from '@playwright/test';

const fixture = loadSeed(import.meta.dir);
const words = scanConfigWords[fixture.activity];

/** Population types that an extraction can target. It can also keep virtual populations. */
const NON_VIRTUAL_TYPES = ['biophysical', 'point_process'];

test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));
test.describe.configure({ timeout: CAMPAIGN_TIMEOUT });

/** Starts the workflow and picks the parent circuit. The form stays open. */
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

        // `runCampaign` leaves the card of the extracted circuit open.
        await checkCircuitDownloads(page, { connectivityMatrix: true });

        // Do this last: the details open in the same tab and replace the campaign.
        await openCircuitDetails(page);
        const nodes = detailsNodesTable(page);
        await clickUntil(nodes.show, nodes.grid);
        await clickUntil(nodes.menuTrigger, nodes.menu);
        // Each type in the seed appears once, with the expected number of nodes. A non-virtual type
        // that is not in the seed must not appear.
        const populations = expectedPopulations(configuration);
        for (const [type, count] of Object.entries(populations)) {
          await expect(nodes.ofType(type)).toHaveCount(1);
          await nodes.choose(type).click(NO_NAVIGATION);
          await expect(nodes.count).toHaveText(`${count.toLocaleString('en-US')} nodes`);
        }
        for (const absent of NON_VIRTUAL_TYPES.filter((type) => !(type in populations))) {
          await expect(nodes.ofType(absent)).toHaveCount(0);
        }
        await checkProvenance(page, completedRun(configuration));
      }
    );
  }
});
