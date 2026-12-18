import { expectWillNotGenerate } from '@fixtures/checks/campaign-form';
import { checkCircuitDownloads } from '@fixtures/checks/circuit-downloads';
import { checkProvenance } from '@fixtures/checks/provenance';
import { clickUntil } from '@fixtures/interactions';
import {
  cardCount,
  completedRun,
  expectedPopulationNames,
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

test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));
test.describe.configure({ timeout: campaignTimeout(fixture) });

/** Starts the workflow and picks the parent circuit, leaving the form open. */
async function openEditor(page: Page, selection = fixture.selection): Promise<void> {
  await startWorkflow(page, fixture.activity, fixture.workflow);
  const missing = await chooseEntities(page, selection);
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
    await expectWillNotGenerate(page);
  });

  for (const configuration of fixture.cases) {
    test(
      `Generate an extraction campaign and launch it: ${configuration.name}`,
      { tag: campaignTags(configuration) },
      async ({ page }) => {
        await openEditor(page, configuration.selection);
        await runCampaign(page, fixture, configuration);

        const run = completedRun(configuration);
        const names = expectedPopulationNames(configuration);

        // runCampaign leaves the card of the circuit the seed names open.
        await checkCircuitDownloads(page, { connectivityMatrix: true, populations: names });

        // Last, because the details open in this tab and the campaign is left behind.
        await openCircuitDetails(page);
        const nodes = detailsNodesTable(page);
        if (names.length === 1) {
          // The viewer draws no populations menu for a circuit of one population
          // (core-web-app circuit-scene.tsx), so the table, loaded, says there is none.
          await expect(nodes.grid).toBeVisible();
          await expect(nodes.menuTrigger).toHaveCount(0);
          const total = cardCount(configuration, 'Number of neurons').toLocaleString('en-US');
          await expect(nodes.count).toHaveText(
            new RegExp(`^0/${total} selected\\s*${total}/${total} showing$`)
          );
        } else {
          await clickUntil(nodes.menuTrigger, nodes.menu);
          // Every population the seed names, and no other: the virtual ones are
          // told apart by name, all being of type "virtual".
          await expect(nodes.rows).toHaveCount(names.length);
          for (const name of names) {
            await expect(nodes.named(name)).toHaveCount(1);
          }
        }
        await checkProvenance(page, run);
      }
    );
  }
});
