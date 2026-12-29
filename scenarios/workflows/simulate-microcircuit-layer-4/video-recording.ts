/**
 * Film of the layer 4 Microcircuit simulation. Like the demo, it stops before the launch.
 *
 * `video-recording.md` beside this file is the storyboard. Each scene is one `test.step` here.
 *
 * Usage: `bun run test:video scenarios/workflows/simulate-microcircuit-layer-4`
 */

import { clickUntil, NO_NAVIGATION } from '@fixtures/interactions';
import { film, lastFrame } from '@fixtures/recording';
import { callout } from '@fixtures/recording/callout';
import { focusOn, pullBack } from '@fixtures/recording/camera';
import { renameEntry } from '@fixtures/recording/steps';
import { loadSeed, notDeployedHere, runsOnThisDeployment } from '@fixtures/scan-config';
import { CAMPAIGN_TIMEOUT, runCampaign } from '@fixtures/steps/campaign';
import { enableFeature } from '@fixtures/steps/feature-flags';
import {
  entityNameCell,
  openEntityListing,
  pickEntity,
  pickedEntity,
  searchEntity,
  startWorkflow,
  useChosenEntities,
} from '@fixtures/steps/workflows';
import { CREDITS } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { entityListing } from '@locators/listing';
import { scanConfigEditor, scanConfigResults } from '@locators/scan-config';
import { circuitViewer, morphologyViewer, sceneLoading } from '@locators/viewer';
import { workflowBrowse, workflowsHub, workspaceNav } from '@locators/workflows';
import type { Page } from '@playwright/test';

/** Time each action stays on screen, in milliseconds. */
const PACE = 2_000;
test.use(film({ pace: PACE }));

/** Flag that the demo had on. It allows morphologies for more than a small microcircuit. */
const MORPHOLOGIES_FLAG = 'circuit-morphologies';

/**
 * Maximum time for the 3D scene to load, in milliseconds.
 *
 * Drawing blocks the main thread. The loading overlay disappears when the scene accepts clicks.
 */
const SCENE_READY_WITHIN = 90_000;

/** Names from the demo that replace the default block names of the form. */
const RENAMES = [
  { root: 'neuron_sets', from: 'Neuron set 0', to: 'L4 INH' },
  { root: 'neuron_sets', from: 'Neuron set 1', to: 'L4 EXC' },
  { root: 'neuron_sets', from: 'Neuron set 2', to: 'L23 EXC' },
  { root: 'recordings', from: 'Recording 0', to: 'L4 EXC Rec' },
  { root: 'recordings', from: 'Recording 1', to: 'L23 EXC Rec' },
];

const fixture = loadSeed(import.meta.dir);
const [seedCircuit] = fixture.selection.mode === 'none' ? [] : fixture.selection.entities;
if (!seedCircuit) throw new Error('The seed names no circuit to film.');
const circuit = pickedEntity(seedCircuit);
const circuitName = circuit.name;

test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));

// Each action also waits for the pace, so a film needs more time than its spec.
test.describe.configure({ timeout: CAMPAIGN_TIMEOUT + 5 * 60_000 });

/** Colours the neurons by layer, then rotates the column with the mouse. */
async function tourCircuitViewer(page: Page): Promise<void> {
  const viewer = circuitViewer(page);

  await expect(sceneLoading(page)).toHaveCount(0, { timeout: SCENE_READY_WITHIN });

  await clickUntil(viewer.colourBy, viewer.colourByOption('Layer'));
  await viewer.colourByOption('Layer').click(NO_NAVIGATION);
  await expect(viewer.colourBy).toContainText('Layer');

  const scene = await morphologyViewer(page).scene.boundingBox();
  if (!scene) throw new Error('The circuit viewer has no size, so the column cannot be turned.');
  const y = scene.y + scene.height / 2;
  await page.mouse.move(scene.x + scene.width * 0.35, y);
  await page.mouse.down();
  await page.mouse.move(scene.x + scene.width * 0.65, y - scene.height * 0.1, { steps: 30 });
  await page.mouse.up();
}

test(
  'Microcircuit simulation of layer 4, in one take',
  { tag: CREDITS },
  async ({ page, context, baseURL, workspace }) => {
    if (!baseURL) throw new Error('The film needs a base URL to set the feature flag on.');
    await enableFeature(context, MORPHOLOGIES_FLAG, baseURL);
    await test.step('The project home', async () => {
      await page.goto(`/app/virtual-lab/${workspace.labId}/${workspace.projectId}`);
      await clickUntil(workspaceNav(page).workflows, workflowsHub(page).categoryMenu);
      await expect(workflowsHub(page).category(fixture.activity)).toBeVisible();
    });

    await test.step('Starting a microcircuit simulation', async () => {
      await callout(
        page,
        workflowsHub(page).category(fixture.activity),
        'Simulate runs a model. Microcircuit is the one for a column of the cortex.',
        { title: 'Workflows' }
      );
      await startWorkflow(page, fixture.activity, fixture.workflow);
    });

    await test.step('Picking the circuit', async () => {
      const { selection } = fixture;
      await openEntityListing(page, selection);

      // The steps of `chooseEntities`, one by one, so the camera can move between them.
      await focusOn(page, entityListing(page).search);
      const row = await searchEntity(page, circuit);
      test.skip(row === null, `This project holds no "${circuitName}" to simulate.`);
      await expect(row!).toBeVisible();
      await pullBack(page);

      await focusOn(page, entityNameCell(row!, circuitName));
      const unpickable = await pickEntity(page, selection, circuitName, row!);
      test.skip(unpickable !== null, unpickable ?? '');
      await pullBack(page);

      await callout(
        page,
        workflowBrowse(page).useModel,
        "nbS1-HEX0, the column in the middle of the rat's hindlimb cortex. About 30,000 neurons.",
        { title: 'The circuit', side: 'top', align: 'end' }
      );
      await useChosenEntities(page, selection);
      await expect(page).toHaveURL(new RegExp(`/configure/${fixture.workflow.type}/`));
    });

    await test.step('The circuit viewer', async () => {
      await callout(
        page,
        circuitViewer(page).colourBy,
        'The neurons of the column. Colour them by layer to see the six layers.',
        { title: 'The viewer', align: 'end' }
      );
      await tourCircuitViewer(page);
    });

    // `runCampaign` fills the form and generates the campaign. `afterFill` renames the blocks in
    // between. The seed sets `launch: false`, so it stops before the launch.
    for (const configuration of fixture.cases) {
      await test.step(`Filling the form, and generating the simulation: ${configuration.name}`, async () => {
        await callout(
          page,
          scanConfigEditor(page).submit,
          'Three groups of neurons by layer and type. We poke the layer 4 inhibitory ones at 150% of their threshold, and record the excitatory ones in layer 4 and layers 2 and 3.',
          { title: 'The form', side: 'top' }
        );
        await runCampaign(page, fixture, configuration, {
          afterFill: async () => {
            for (const { root, from, to } of RENAMES) await renameEntry(page, root, from, to);
            await pullBack(page);
          },
        });
        await callout(
          page,
          scanConfigResults(page).launch,
          'One simulation, ready to go. We stop here: launching it would spend credits.',
          { title: 'Ready to launch', side: 'top' }
        );
      });
    }

    await lastFrame(page, PACE);
  }
);
