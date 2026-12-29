import { loadSeed, notDeployedHere, runsOnThisDeployment } from '@fixtures/scan-config';
import {
  CAMPAIGN_TIMEOUT,
  campaignTags,
  registeredId,
  runCampaign,
  runForItsOutput,
} from '@fixtures/steps/campaign';
import { chooseEntities, openWorkflowsHub, startWorkflow } from '@fixtures/steps/workflows';
import { expect, test } from '@fixtures/test';

const fixture = loadSeed(import.meta.dir);

/** The skeletonization that creates the morphology for the build. */
const skeletonization = loadSeed(import.meta.dir, 'skeletonization.json');

/** Name of the morphology in the outputs of the skeletonization. */
const SKELETONIZED_MORPHOLOGY = 'Skeletonized morphology';

test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));

test.describe.configure({ timeout: 2 * CAMPAIGN_TIMEOUT });

test.describe('Electron microscopy circuit build', () => {
  for (const configuration of fixture.cases) {
    test(
      `Generate a build campaign and launch it: ${configuration.name}`,
      { tag: campaignTags(configuration) },
      async ({ page, workspace }) => {
        const [skeletonize] = skeletonization.cases;
        if (!skeletonize) throw new Error('skeletonization.json needs a configuration.');

        // No deployment has a morphology derived from the dataset, so create one in the project
        // first. obi-one names it after the id of the mesh and puts the id of the neuron in its
        // description. The seed searches for the id of the neuron.
        await openWorkflowsHub(page, workspace);
        await startWorkflow(page, skeletonization.activity, skeletonization.workflow);
        const noMesh = await chooseEntities(page, skeletonize.selection);
        test.skip(noMesh !== null, noMesh ?? '');
        await runForItsOutput(page, skeletonization, skeletonize);
        const morphologyId = await registeredId(page, SKELETONIZED_MORPHOLOGY);

        await openWorkflowsHub(page, workspace);
        await startWorkflow(page, fixture.activity, fixture.workflow);

        const missing = await chooseEntities(page, configuration.selection, morphologyId);
        expect(
          missing,
          'The skeletonization registered the morphology, but the build does not offer it.'
        ).toBeNull();

        await expect(page).toHaveURL(new RegExp(`/configure/${fixture.workflow.type}/`));

        await runCampaign(page, fixture, configuration);
      }
    );
  }
});
