import { expectWillNotGenerate } from '@fixtures/checks/campaign-form';
import { loadSeed, notDeployedHere, runsOnThisDeployment } from '@fixtures/scan-config';
import { scanConfigWords } from '@fixtures/scan-config/activities';
import { CAMPAIGN_TIMEOUT, campaignTags, runCampaign } from '@fixtures/steps/campaign';
import { enableFeature } from '@fixtures/steps/feature-flags';
import { chooseEntities, openWorkflowsHub, startWorkflow } from '@fixtures/steps/workflows';
import { CREDITS } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { scanConfigEditor } from '@locators/scan-config';
import type { BrowserContext, Page } from '@playwright/test';

const fixture = loadSeed(import.meta.dir);
const words = scanConfigWords[fixture.activity];

test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));

// Skipped while the workflow is on hold. Delete this line to run the scenario again, in the slow
// job (the seed marks the case `slow`).
test.skip(true, 'Quarantined: Brain region simulation is on hold.');

test.describe.configure({ timeout: CAMPAIGN_TIMEOUT });

type Workspace = { labId: string; projectId: string };

/**
 * Turns on the feature flag, starts the workflow and picks the circuit. The form stays open.
 *
 * The flag must be set before the hub loads, or the card is disabled.
 */
async function openEditor(
  page: Page,
  context: BrowserContext,
  workspace: Workspace,
  baseURL: string | undefined,
  selection = fixture.selection
): Promise<void> {
  const flag = fixture.requires?.featureFlag;
  if (flag && baseURL) await enableFeature(context, flag, baseURL);

  await openWorkflowsHub(page, workspace);

  await startWorkflow(page, fixture.activity, fixture.workflow);

  const missing = await chooseEntities(page, selection);
  test.skip(missing !== null, missing ?? '');

  await expect(page).toHaveURL(new RegExp(`/configure/${fixture.workflow.type}/`));
}

test.describe('Brain region simulation', () => {
  test(
    'The form will not launch until it is complete',
    { tag: CREDITS },
    async ({ page, context, workspace, baseURL }) => {
      await openEditor(page, context, workspace, baseURL);

      await expect(scanConfigEditor(page).submit).toHaveText(words.generate);
      await expectWillNotGenerate(page);
    }
  );

  for (const configuration of fixture.cases) {
    test(
      `Generate a simulation campaign without launching it: ${configuration.name}`,
      { tag: campaignTags(configuration) },
      async ({ page, context, workspace, baseURL }) => {
        await openEditor(page, context, workspace, baseURL, configuration.selection);
        await runCampaign(page, fixture, configuration);
      }
    );
  }
});
