/**
 * Film of the Paired neurons simulation, from the Workflows page to the results.
 *
 * `video-recording.md` beside this file is the storyboard. Each scene is one `test.step` here.
 *
 * Usage: `bun run test:video scenarios/workflows/simulate-paired-neurons`
 */

import { NO_NAVIGATION } from '@fixtures/interactions';
import { film, lastFrame } from '@fixtures/recording';
import { callout } from '@fixtures/recording/callout';
import { focusOn, pullBack } from '@fixtures/recording/camera';
import {
  tourCircuitViewer,
  tourInputFiles,
  tourRecording,
  tourSpikes,
} from '@fixtures/recording/steps';
import { loadSeed, notDeployedHere, runsOnThisDeployment } from '@fixtures/scan-config';
import { CAMPAIGN_TIMEOUT, runCampaign } from '@fixtures/steps/campaign';
import {
  entityNameCell,
  openEntityListing,
  openWorkflowsHub,
  pickEntity,
  pickedEntity,
  searchEntity,
  startWorkflow,
  useChosenEntities,
} from '@fixtures/steps/workflows';
import { CREDITS } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { entityListing } from '@locators/listing';
import { scanConfigEditor, scanConfigField, scanConfigResults } from '@locators/scan-config';
import { circuitViewer } from '@locators/viewer';
import { workflowsHub } from '@locators/workflows';

/** Time each action stays on screen, in milliseconds. */
const PACE = 2_000;
test.use(film({ pace: PACE }));

/** Input files to open, by their name in the campaign, each with a text it contains. */
const INPUTS = [
  { file: 'Node sets', shows: 'Mosaic' },
  { file: 'OBI-ONE Config', shows: 'obi_one_version' },
];
const RECORDING = 'Recording 0';
const SPIKES = 'S1nonbarrel_neurons';

const fixture = loadSeed(import.meta.dir);

test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));

// Each action also waits for the pace, so a film needs more time than its spec.
test.describe.configure({ timeout: CAMPAIGN_TIMEOUT + 5 * 60_000 });

test('Paired neurons simulation, in one take', { tag: CREDITS }, async ({ page, workspace }) => {
  await test.step('The Workflows page', async () => {
    await openWorkflowsHub(page, workspace);
    await callout(
      page,
      workflowsHub(page).category(fixture.activity),
      'Workflows are grouped by what they do. Simulate runs a model: one neuron, a pair, a microcircuit, a brain region.',
      { title: 'Workflows' }
    );
    await startWorkflow(page, fixture.activity, fixture.workflow);
  });

  await test.step('The circuit', async () => {
    const { selection } = fixture;
    await openEntityListing(page, selection);

    // The steps of `chooseEntities`, one by one, so the camera can move between them.
    const entities = selection.mode === 'none' ? [] : selection.entities;
    for (const entity of entities) {
      const { name } = entity;
      await focusOn(page, entityListing(page).search);
      const row = await searchEntity(page, pickedEntity(entity));
      test.skip(row === null, `This project holds no "${name}" to simulate.`);
      await expect(row!).toBeVisible();
      await pullBack(page);

      await focusOn(page, entityNameCell(row!, name));
      const unpickable = await pickEntity(page, selection, name, row!);
      test.skip(unpickable !== null, unpickable ?? '');
      await pullBack(page);
    }

    await useChosenEntities(page, selection);
    await expect(page).toHaveURL(new RegExp(`/configure/${fixture.workflow.type}/`));
  });

  await test.step('The circuit viewer', async () => {
    await callout(
      page,
      circuitViewer(page).colourBy,
      'The two neurons of the circuit, drawn from their morphologies. Colour them by any property, show the other populations, pick a node in the table.',
      { title: 'The circuit viewer', align: 'end' }
    );
    await tourCircuitViewer(page);
  });

  await test.step('The form, up close', async () => {
    const editor = scanConfigEditor(page);
    const field = (key: string) => scanConfigField(editor.block(), key);

    // No `pullBack` between these: the camera moves from one field straight to the next.
    await focusOn(page, editor.rootElement('info'));
    await editor.rootElement('info').click(NO_NAVIGATION);
    await expect(field('campaign_name')).toBeVisible();
    await focusOn(page, field('campaign_name'));
    await focusOn(page, field('campaign_description'));

    await focusOn(page, editor.rootElement('initialize'));
    await editor.rootElement('initialize').click(NO_NAVIGATION);
    await expect(field('simulation_length')).toBeVisible();
    await focusOn(page, field('simulation_length'));

    await focusOn(page, editor.rootElement('timestamps'));
    await pullBack(page);
  });

  // This supports one configuration only. After the first, the button reads "New simulation
  // campaign", and `runCampaign` does not handle that.
  for (const configuration of fixture.cases) {
    await test.step(`The form, the campaign and the results: ${configuration.name}`, async () => {
      await callout(
        page,
        scanConfigEditor(page).submit,
        'obi-one describes the form, section by section. The button enables once every section is complete.',
        { title: 'The form', side: 'top' }
      );
      await runCampaign(page, fixture, configuration);
    });
  }

  await test.step('The input files', async () => {
    await callout(
      page,
      scanConfigResults(page).status,
      'Each coordinate is one simulation. Its status goes from created to running to done, and its files arrive as it runs.',
      { title: 'The campaign' }
    );
    await tourInputFiles(page, INPUTS);
  });

  await test.step('The recording', async () => {
    await tourRecording(page, RECORDING);
    await callout(
      page,
      scanConfigResults(page).chart.groupBy,
      'The soma voltage of each cell. Group by a property to compare classes; pick a row to see one cell alone.',
      { title: 'The recording' }
    );
  });

  await test.step('The spikes', () => tourSpikes(page, SPIKES));

  await lastFrame(page, PACE);
});
