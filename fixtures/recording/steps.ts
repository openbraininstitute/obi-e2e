/**
 * Steps that only films take: short tours of what a page offers. Specs never import this file.
 *
 * Each tour asserts what it opened, which makes the film wait for it.
 */

import { openGroups } from '@fixtures/checks/campaign-output';
import { clickUntil, NO_NAVIGATION } from '@fixtures/interactions';
import { focusOn } from '@fixtures/recording/camera';
import { scanConfigEditor, scanConfigEntryRename, scanConfigResults } from '@locators/scan-config';
import { circuitViewer, nodesTable, sceneLoading } from '@locators/viewer';
import { expect, type Locator, type Page } from '@playwright/test';

/** Maximum time for the scene to load, in milliseconds. Until then the page ignores clicks. */
const SCENE_READY_WITHIN = 90_000;

/**
 * Tours the circuit viewer on the configuration tab.
 *
 * It colours the cells by m-type, opens the populations menu and the viewer settings, then selects
 * one node and deselects it. The form keeps its values.
 */
export async function tourCircuitViewer(page: Page): Promise<void> {
  const viewer = circuitViewer(page);
  const nodes = nodesTable(page.getByRole('tabpanel', { name: 'configuration' }));

  await expect(sceneLoading(page)).toHaveCount(0, { timeout: SCENE_READY_WITHIN });

  await clickUntil(viewer.colourBy, viewer.colourByOption('Mtype'));
  await viewer.colourByOption('Mtype').click(NO_NAVIGATION);
  await expect(viewer.colourBy).toContainText('Mtype');

  await clickUntil(viewer.populations, viewer.dialog);
  await expect(viewer.dialog).toContainText('Show');
  await page.keyboard.press('Escape');
  await expect(viewer.dialog).toBeHidden();

  await clickUntil(viewer.settings, viewer.dialog);
  await expect(viewer.dialog).toContainText('Zoom slider');
  await page.keyboard.press('Escape');
  await expect(viewer.dialog).toBeHidden();

  await nodes.select(0).click(NO_NAVIGATION);
  await expect(nodes.selection).toHaveText(/^Nodes: 1\//);
  await nodes.select(0).click(NO_NAVIGATION);
  await expect(nodes.selection).toHaveText(/^Nodes: 0\//);
}

/** A file of a finished campaign, and a text the viewer should see in it. */
export type FileToShow = { file: string; shows: string };

/**
 * Returns the file pane once it shows `text`.
 *
 * It filters the pane instead of searching inside it, so a text that repeats still matches one
 * element. The file is fetched on click, so wait for its content, not only for the pane.
 */
function paneShowing(page: Page, text: string | RegExp): Locator {
  return scanConfigResults(page).fileView.filter({ hasText: text });
}

/** Opens each input file in turn and waits for its content. */
export async function tourInputFiles(page: Page, inputs: FileToShow[]): Promise<void> {
  const results = scanConfigResults(page);

  // A simulation puts its files in groups that start closed.
  await openGroups(results.inputs);
  for (const { file, shows } of inputs) {
    await clickUntil(results.file(file), paneShowing(page, shows));
  }
}

/** Opens a recording, groups its traces by m-type, and selects one cell in the table. */
export async function tourRecording(page: Page, file: string): Promise<void> {
  const results = scanConfigResults(page);
  const { chart } = results;

  await openGroups(results.outputs);
  await clickUntil(results.file(file), paneShowing(page, 'cells recorded'));

  await clickUntil(chart.groupBy, chart.option('mtype'));
  await chart.option('mtype').click(NO_NAVIGATION);
  await expect(chart.groupBy).toContainText('mtype');

  await chart.nodes.select(0).click(NO_NAVIGATION);
  await expect(chart.nodes.selection).toHaveText(/^Nodes: 1\//);
}

/** Opens a spike file, orders it by firing rate, and shows only the cells that fired. */
export async function tourSpikes(page: Page, file: string): Promise<void> {
  const results = scanConfigResults(page);
  const { chart } = results;

  await openGroups(results.outputs);
  await clickUntil(results.file(file), paneShowing(page, /\d+ spikes/));

  await clickUntil(chart.orderBy, chart.option('Firing rate (Hz)'));
  await chart.option('Firing rate (Hz)').click(NO_NAVIGATION);
  await expect(chart.orderBy).toContainText('Firing rate');

  await chart.spiking.click(NO_NAVIGATION);
  await expect(chart.spiking).toHaveAttribute('aria-pressed', 'true');
  await expect(results.fileView).toContainText(/\d+ of \d+ spikes/);
}

/**
 * Renames a block in the form, with the camera on its tab.
 *
 * The form names blocks "Neuron set 0" and so on. References to the block follow the new name.
 *
 * @param root - Key of the root element that holds the block.
 */
export async function renameEntry(
  page: Page,
  root: string,
  from: string,
  to: string
): Promise<void> {
  const editor = scanConfigEditor(page);
  const entry = editor.entry(root, from);

  if (!(await entry.isVisible())) await editor.rootElement(root).click(NO_NAVIGATION);
  await focusOn(page, entry);

  const rename = scanConfigEntryRename(entry);
  await rename.edit.click(NO_NAVIGATION);
  await rename.name.fill(to);
  await rename.name.press('Enter');
  await expect(editor.entry(root, to)).toBeVisible();
}
