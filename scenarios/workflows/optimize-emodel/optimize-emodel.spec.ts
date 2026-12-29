import { expectWillNotGenerate } from '@fixtures/checks/campaign-form';
import { loadSeed, notDeployedHere, runsOnThisDeployment } from '@fixtures/scan-config';
import { scanConfigWords } from '@fixtures/scan-config/activities';
import {
  CAMPAIGN_TIMEOUT,
  campaignTags,
  runCampaign,
  runForItsOutput,
} from '@fixtures/steps/campaign';
import { enableFeature } from '@fixtures/steps/feature-flags';
import { openWorkflowsHub, startWorkflow } from '@fixtures/steps/workflows';
import { CREDITS } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { scanConfigEditor } from '@locators/scan-config';
import type { Page } from '@playwright/test';

const fixture = loadSeed(import.meta.dir);
const words = scanConfigWords[fixture.activity];

/** The extraction that creates the e-features to optimize against. A new project has none. */
const targets = loadSeed(import.meta.dir, 'targets.json');
const [extraction] = targets.cases;

test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));
test.skip(!runsOnThisDeployment(targets), notDeployedHere(targets));

// obi-one rejects the "gNaTgbar" conductance in the seed ("the model offers no parameter"). Delete
// this line when the seed and the model agree on the parameters.
test.skip(true, 'E-model optimization is off while obi-one rejects the seed (gNaTgbar).');

// Each campaign test runs two campaigns: the extraction, then the optimization.
test.describe.configure({ timeout: 2 * CAMPAIGN_TIMEOUT });

/** Starts a workflow without a browse step, which opens its form directly. */
async function openForm(page: Page, of: typeof fixture): Promise<void> {
  await startWorkflow(page, of.activity, of.workflow);

  await expect(page).toHaveURL(new RegExp(`/configure/${of.workflow.type}`));
}

test.describe('E-model optimization', () => {
  test.beforeEach(async ({ page, context, workspace, baseURL }) => {
    // Set the flag before the hub loads, or the card of the extraction is disabled.
    const flag = targets.requires?.featureFlag;
    if (flag && baseURL) await enableFeature(context, flag, baseURL);

    await openWorkflowsHub(page, workspace);
  });

  test('The form will not launch until it is complete', { tag: CREDITS }, async ({ page }) => {
    await openForm(page, fixture);

    await expect(scanConfigEditor(page).submit).toHaveText(words.generate);
    await expectWillNotGenerate(page);
  });

  for (const configuration of fixture.cases) {
    test(
      `Optimize an e-model against extracted e-features and launch it: ${configuration.name}`,
      { tag: campaignTags(configuration) },
      async ({ page, workspace }) => {
        if (!extraction) throw new Error('targets.json holds no extraction to run.');

        await openForm(page, targets);
        await runForItsOutput(page, targets, extraction);

        await openWorkflowsHub(page, workspace);
        await openForm(page, fixture);
        await runCampaign(page, fixture, configuration);
      }
    );
  }
});
