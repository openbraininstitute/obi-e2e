import { expectWillNotGenerate } from '@fixtures/checks/campaign-form';
import { loadSeed, notDeployedHere, runsOnThisDeployment } from '@fixtures/scan-config';
import { scanConfigWords } from '@fixtures/scan-config/activities';
import { ScanConfigDriver } from '@fixtures/scan-config/driver';
import { CAMPAIGN_TIMEOUT, campaignTags } from '@fixtures/steps/campaign';
import { chooseEntities, openWorkflowsHub, startWorkflow } from '@fixtures/steps/workflows';
import { CREDITS } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { scanConfigEditor } from '@locators/scan-config';
import type { Page } from '@playwright/test';

const fixture = loadSeed(import.meta.dir);
const words = scanConfigWords[fixture.activity];

test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));

/*
 * Quarantined for the time being. The case is marked `slow` in its seed, so it
 * belongs to the slow job rather than the nightly suite; it is held back there
 * until someone asks for it again. Delete this line to bring it back — the
 * scenario underneath it is unchanged.
 */
test.skip(true, 'Quarantined: Whole brain simulation is on hold.');

test.describe.configure({ timeout: CAMPAIGN_TIMEOUT });

/** Starts the workflow and picks the circuit, leaving the form open. */
async function openEditor(page: Page, selection = fixture.selection): Promise<void> {
  await startWorkflow(page, fixture.activity, fixture.workflow);

  const missing = await chooseEntities(page, selection);
  test.skip(missing !== null, missing ?? '');

  await expect(page).toHaveURL(new RegExp(`/configure/${fixture.workflow.type}/`));
}

test.describe('Whole brain simulation', () => {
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
      `Configure a whole brain simulation without generating it: ${configuration.name}`,
      { tag: campaignTags(configuration) },
      async ({ page }) => {
        await openEditor(page, configuration.selection);

        await new ScanConfigDriver(page).apply(configuration);

        const editor = scanConfigEditor(page);
        await expect(editor.submit).toHaveText(words.generate);
        await expect(editor.submit).toBeEnabled();
      }
    );
  }
});
