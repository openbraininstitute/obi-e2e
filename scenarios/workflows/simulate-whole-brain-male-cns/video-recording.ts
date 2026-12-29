/**
 * Film of the Whole brain simulation of the male CNS, from the circuit to the results.
 *
 * `video-recording.md` beside this file is the storyboard. Each scene is one `test.step` here.
 *
 * Usage: `bun run test:video scenarios/workflows/simulate-whole-brain-male-cns`
 */

import { openGroups } from '@fixtures/checks/campaign-output';
import { clickUntil, NO_NAVIGATION } from '@fixtures/interactions';
import { film, lastFrame } from '@fixtures/recording';
import { callout } from '@fixtures/recording/callout';
import { focusOn, pullBack } from '@fixtures/recording/camera';
import { renameEntry } from '@fixtures/recording/steps';
import { routes } from '@fixtures/routes';
import { loadSeed, notDeployedHere, runsOnThisDeployment } from '@fixtures/scan-config';
import { CAMPAIGN_TIMEOUT, runCampaign } from '@fixtures/steps/campaign';
import { enableFeature } from '@fixtures/steps/feature-flags';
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
import { scanConfigEditor, scanConfigResults } from '@locators/scan-config';
import { circuitViewer, sceneLoading } from '@locators/viewer';
import { workflowsHub } from '@locators/workflows';
import type { Page } from '@playwright/test';

import { entityCard, morphologiesSwitch, nodeTableFilter, raster, spikePlayer } from './locators';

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

/** Name of the spike file, which is the name of the population. */
const SPIKES = 'drosophila';

/**
 * Offset of the plot inside the raster canvas, in pixels.
 *
 * It copies `MARGIN` in `spike-viewer/renderer/axis-overlay.ts` of core-web-app. The stimulus
 * marker is within 18 px of the top edge of the plot.
 */
const PLOT_MARGIN = { top: 36, left: 56 };

/** Names from the demo that replace the default block names of the form. */
const RENAMES = [
  { root: 'neuron_sets', from: 'Neuron set 0', to: 'front leg ppk 23' },
  { root: 'neuron_sets', from: 'Neuron set 1', to: 'fru dsx' },
  { root: 'stimuli', from: 'Stimulus 0', to: 'Front leg sine' },
];

/** Filters to apply to the node table of the viewer, in order. */
const TABLE_FILTERS = [
  { column: 'Entry nerve', value: 'ProLN' },
  { column: 'Receptor type', value: 'putative_ppk23' },
];

/** Filter that keeps only the courtship neurons, the ones the form records. */
const COURTSHIP_FILTER = { column: 'Fru dsx', value: 'coexpress_low' };

/** Neuron opacity to set in the 3D player, in percent. */
const DIMMED_OPACITY = 25;

const fixture = loadSeed(import.meta.dir);
const [seedCircuit] = fixture.selection.mode === 'none' ? [] : fixture.selection.entities;
if (!seedCircuit) throw new Error('The seed names no circuit to film.');
const circuit = pickedEntity(seedCircuit);
const circuitName = circuit.name;

test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));

// Each action also waits for the pace, so a film needs more time than its spec.
test.describe.configure({ timeout: CAMPAIGN_TIMEOUT + 8 * 60_000 });

/** Colours the cells three ways, opens the settings, then filters and selects rows in the table. */
async function tourCircuitViewer(page: Page): Promise<void> {
  const viewer = circuitViewer(page);
  const table = nodeTableFilter(page.getByRole('tabpanel', { name: 'configuration' }));

  await expect(sceneLoading(page)).toHaveCount(0, { timeout: SCENE_READY_WITHIN });

  for (const colour of ['Synapse Class', 'Cell Sub Class', 'Cell Type']) {
    await clickUntil(viewer.colourBy, viewer.colourByOption(colour));
    await viewer.colourByOption(colour).click(NO_NAVIGATION);
    await expect(viewer.colourBy).toContainText(colour);
  }

  // Only checks that the switch is there: a circuit of point neurons has no morphologies.
  await clickUntil(viewer.settings, viewer.dialog);
  await expect(morphologiesSwitch(page)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(viewer.dialog).toBeHidden();

  for (const { column, value } of TABLE_FILTERS) {
    await page.keyboard.press('Escape');
    await clickUntil(table.open(column), table.search);
    await table.clear.click(NO_NAVIGATION);
    await table.search.fill(value);
    await table.value(value).click(NO_NAVIGATION);
    await expect(table.value(value)).toHaveAttribute('aria-checked', 'true');
    await page.keyboard.press('Escape');
    await expect(table.selected).toBeVisible();
  }

  await table.tickAll.click(NO_NAVIGATION);
  await expect(table.ticked).toHaveText(/^Nodes: [1-9][\d,]*\//);

  // This also clears the row selection.
  await table.showAll.click(NO_NAVIGATION);
  await expect(table.selected).toBeHidden();

  await page.keyboard.press('Escape');
  await clickUntil(table.open(COURTSHIP_FILTER.column), table.search);
  await table.clear.click(NO_NAVIGATION);
  await table.search.fill(COURTSHIP_FILTER.value);
  await table.value(COURTSHIP_FILTER.value).click(NO_NAVIGATION);
  await page.keyboard.press('Escape');
  await expect(table.selected).toBeVisible();

  await table.showAll.click(NO_NAVIGATION);
  await expect(table.selected).toBeHidden();
}

/** Shows the raster: zoom, order, the cells that fired, row selection and the stimulus card. */
async function tourSpikes(page: Page): Promise<void> {
  const results = scanConfigResults(page);
  const { chart, fileView } = results;
  const plot = raster(fileView);

  await openGroups(results.outputs);
  await clickUntil(results.file(SPIKES), fileView.filter({ hasText: /\d+ spikes/ }));

  const box = await plot.canvas.boundingBox();
  if (!box) throw new Error('The raster has no size, so it cannot be zoomed.');
  const y = box.y + box.height / 2;
  await page.mouse.move(box.x + box.width * 0.15, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.4, y + box.height * 0.2, { steps: 20 });
  await page.mouse.up();
  await expect(plot.zoomWindow).toBeVisible();
  await page.mouse.dblclick(box.x + box.width * 0.5, y);
  await expect(plot.zoomWindow).toBeHidden();

  for (const order of ['cell_class', 'Node id']) {
    await clickUntil(chart.orderBy, chart.option(order));
    await chart.option(order).click(NO_NAVIGATION);
    await expect(chart.orderBy).toContainText(order);
  }

  await chart.spiking.click(NO_NAVIGATION);
  await expect(chart.spiking).toHaveAttribute('aria-pressed', 'true');
  await expect(fileView).toContainText(/\d+ of \d+ spikes/);

  // Selected after the "Spiking" filter, so the raster shows spikes for both cells.
  await chart.nodes.select(0).click(NO_NAVIGATION);
  await chart.nodes.select(1).click(NO_NAVIGATION);
  await expect(chart.nodes.selection).toHaveText(/^Nodes: 2\//);
  await chart.nodes.select(0).click(NO_NAVIGATION);
  await chart.nodes.select(1).click(NO_NAVIGATION);
  await expect(chart.nodes.selection).toHaveText(/^Nodes: 0\//);

  await clickUntil(chart.orderBy, chart.option('Firing rate (Hz)'));
  await chart.option('Firing rate (Hz)').click(NO_NAVIGATION);
  await expect(chart.orderBy).toContainText('Firing rate');

  // The stimulus marker is drawn on the canvas, so it has no element to locate. The stimulus
  // starts at 0 ms, so its marker is at the top-left corner of the plot. Its card opens on hover.
  const corner = await plot.canvas.boundingBox();
  if (!corner) throw new Error('The raster has no size, so its stimulus cannot be pointed at.');
  // Move along the top edge, over the marker and its name, until the card opens.
  const top = corner.y + PLOT_MARGIN.top + 9;
  for (let x = PLOT_MARGIN.left - 10; x <= PLOT_MARGIN.left + 90; x += 6) {
    await page.mouse.move(corner.x + x, top, { steps: 2 });
    if (await plot.stimulusCard.isVisible()) break;
  }
  await expect(plot.stimulusCard).toBeVisible();
}

/**
 * Shows the 3D player: plays the spikes, closes the raster column, sets the opacity, then opens
 * the raster again.
 */
async function tourSpikePlayer(page: Page): Promise<void> {
  const player = spikePlayer(page);
  const view = scanConfigResults(page).fileView;
  const { orderBy, spiking } = scanConfigResults(page).chart;
  const allCells = view.getByRole('button', { name: 'All', exact: true });

  // `tourSpikes` left the "Spiking" filter on. The player must open with all the cells.
  await allCells.click(NO_NAVIGATION);
  await expect(spiking).toHaveAttribute('aria-pressed', 'false');

  await player.open.click(NO_NAVIGATION);
  // The panel shows the scene, with the firing rate of the population under it.
  await expect(player.panel).not.toContainText(/neurons selected/);
  await expect(player.panel).toContainText('Rate (Hz)');
  await expect(sceneLoading(page)).toHaveCount(0, { timeout: SCENE_READY_WITHIN });

  await player.play.click(NO_NAVIGATION);
  await expect(player.pause).toBeVisible();

  // The divider between the columns has no role and no test id, so it is found by position, just
  // left of the panel. Dragging it to the left closes the raster column into a bar.
  const edge = await player.panel.boundingBox();
  if (!edge) throw new Error('The 3D player panel has no size, so its rule cannot be dragged.');
  const y = edge.y + edge.height / 2;
  await page.mouse.move(edge.x - 4, y);
  await page.mouse.down();
  await page.mouse.move(8, y, { steps: 30 });
  await page.mouse.up();
  // A closed column stays in the DOM and still counts as visible, so check its position in the
  // viewport instead.
  await expect(orderBy).not.toBeInViewport();
  await expect(player.reopenRaster).toBeVisible();

  await clickUntil(player.settings, page.getByRole('dialog'));
  await expect(page.getByRole('dialog')).toContainText('Spike afterglow');

  // Click the slider track at the target opacity. The slider goes from 5% to 100%
  // (`viewer-controls-menu.tsx` in core-web-app).
  const track = await player.opacity.getByRole('slider').locator('..').boundingBox();
  if (!track) throw new Error('The opacity slider has no size, so it cannot be set.');
  await page.mouse.click(
    track.x + (track.width * (DIMMED_OPACITY - 5)) / 95,
    track.y + track.height / 2
  );
  await expect(player.opacity).toContainText(`${DIMMED_OPACITY}%`);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();

  await player.reopenRaster.click(NO_NAVIGATION);
  await expect(orderBy).toBeInViewport();

  // The scene shows the same cells as the table.
  await spiking.click(NO_NAVIGATION);
  await expect(spiking).toHaveAttribute('aria-pressed', 'true');
  await expect(player.panel).toContainText(/of [\d,]+ neurons selected/);
  await expect(view).toContainText(/\d+ of \d+ spikes/);
}

test(
  'Whole brain simulation of the male CNS, in one take',
  { tag: CREDITS },
  async ({ page, context, baseURL, workspace }) => {
    if (!baseURL) throw new Error('The film needs a base URL to set the feature flag on.');
    await enableFeature(context, MORPHOLOGIES_FLAG, baseURL);
    await test.step('The fly circuits', async () => {
      const card = entityCard(page);

      await page.goto(routes.dataEntity(workspace.labId, workspace.projectId, 'circuit'));
      const row = await searchEntity(page, circuit);
      test.skip(row === null, `This deployment holds no "${circuitName}".`);
      await clickUntil(entityNameCell(row!, circuitName), card.card);
      await expect(card.name).toContainText(circuitName);
      await expect(card.neurons).toContainText(/164/);

      await callout(
        page,
        card.neurons,
        'The male fly CNS. 164,606 neurons and about 25 million synapses.',
        { title: 'The circuit', align: 'end' }
      );
    });

    await test.step('The Workflows page', async () => {
      await openWorkflowsHub(page, workspace);
      await callout(
        page,
        workflowsHub(page).category(fixture.activity),
        'Simulate runs a model. Whole brain is the one for a full connectome.',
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

      await useChosenEntities(page, selection);
      await expect(page).toHaveURL(new RegExp(`/configure/${fixture.workflow.type}/`));
    });

    await test.step('The circuit viewer', async () => {
      await callout(
        page,
        circuitViewer(page).colourBy,
        'Every neuron of the fly. Colour them by anything the connectome knows about them.',
        { title: 'The viewer', align: 'end' }
      );
      await tourCircuitViewer(page);
    });

    // `afterFill` renames the blocks before the campaign is generated. This supports one
    // configuration only. After the first, the button reads "New simulation campaign", and
    // `runCampaign` does not handle that.
    for (const configuration of fixture.cases) {
      await test.step(`Filling the form, and running the simulations: ${configuration.name}`, async () => {
        await callout(
          page,
          scanConfigEditor(page).submit,
          'Two groups of neurons: the ppk23 taste neurons of the front leg, and the fru dsx courtship neurons. We poke the first at 1, 2 and 8 nA and record the second.',
          { title: 'The form', side: 'top' }
        );
        await runCampaign(page, fixture, configuration, {
          afterFill: async () => {
            for (const { root, from, to } of RENAMES) await renameEntry(page, root, from, to);
            await pullBack(page);
          },
        });
      });
    }

    await test.step('The spikes', async () => {
      // `first()`: each simulation has a status, and `runCampaign` followed the first one.
      await callout(
        page,
        scanConfigResults(page).coordinates.first().getByTestId('scan-config-status'),
        'One simulation per amplitude. Each one runs the whole fly for one second, in about a minute and a half.',
        { title: 'The simulations' }
      );
      await tourSpikes(page);
    });

    await test.step('The 3D player', async () => {
      await callout(
        page,
        spikePlayer(page).open,
        'The spikes played back on the neurons, with the firing rate next to them.',
        { title: 'The 3D player', align: 'end' }
      );
      await tourSpikePlayer(page);
    });

    await lastFrame(page, PACE);
  }
);
