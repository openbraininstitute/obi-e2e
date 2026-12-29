/** Checks the files a campaign shows before and after it runs. */

import { scanConfigResults } from '@locators/scan-config';
import { expect, type Locator, type Page } from '@playwright/test';

import { NO_NAVIGATION } from '../interactions';
import type { ScanConfigCase, ScanConfigCompleted, ScanConfigView } from '../scan-config';

/** Name of the log file that every run writes. */
export const LOG_FILE = 'Task Log';

/**
 * Maximum time for a file list to settle, in milliseconds.
 *
 * The page fetches the outputs one by one after "done", and a circuit polls for its visualization
 * for 20 seconds.
 */
const FILES_SETTLE_WITHIN = 60_000;

/**
 * Marks a file name in a seed as a prefix, when it is the last character.
 *
 * Needed for names that contain an id: obi-one names a recording array after the circuit's id,
 * which differs on every deployment.
 */
const PREFIX = '*';

function fileSelector(name: string): string {
  return name.endsWith(PREFIX)
    ? `[data-file-name^="${name.slice(0, -PREFIX.length)}"]`
    : `[data-file-name="${name}"]`;
}

/**
 * Opens every closed group in a panel.
 *
 * A simulation puts its files in groups that start closed and render no file row until opened. A
 * build has no groups, so nothing happens. Only group buttons carry `aria-expanded`.
 *
 * The locator matches the attribute, not its value. A locator is resolved again on each use, so one
 * for closed groups would move to the next group as soon as this one opens.
 */
export async function openGroups(panel: Locator): Promise<void> {
  for (const group of await panel.locator('button[aria-expanded]').all()) {
    if ((await group.getAttribute('aria-expanded')) === 'true') continue;
    await group.click(NO_NAVIGATION);
    await expect(group).toHaveAttribute('aria-expanded', 'true');
  }
}

/**
 * Opens a simulation's spike file, so its row shows the name of its population.
 *
 * An ME-model has no circuit, so its row reads "spikes" until the file is opened, then "All"
 * (core-web-app `simulation-files/index.tsx`). A circuit's row already shows its population, and
 * opening it changes nothing. The row is found by its "Spikes" tag, because its name changes.
 *
 * @returns Whether the panel has a spike file.
 */
async function openSpikes(panel: Locator): Promise<boolean> {
  const spikes = panel
    .locator('[data-file-name]')
    .filter({ has: panel.page().getByText('Spikes', { exact: true }) });
  if ((await spikes.count()) === 0) return false;
  // first(): a circuit has one row per population, and all of them open the same file.
  await spikes.first().click(NO_NAVIGATION);
  return true;
}

/** Checks that a panel lists exactly these files, and waits for the list to settle. */
async function checkFiles(
  panel: Locator,
  names: string[],
  { opensSpikes = false }: { opensSpikes?: boolean } = {}
): Promise<void> {
  const files = panel.locator('[data-file-name]');
  let spikesOpened = false;

  // Compare names instead of a count, so a failure prints which file changed. The timeout is
  // needed: `toPass()` alone retries until the test times out. The groups are opened inside the
  // retry because the group of the results arrives closed, after the run's files.
  await expect(async () => {
    await openGroups(panel);
    // Open the spikes only once: a second click would remove the selection from a view that is
    // checked later.
    if (opensSpikes && !spikesOpened) spikesOpened = await openSpikes(panel);
    const shown = await files.evaluateAll((items) =>
      items.map((item) => item.getAttribute('data-file-name') ?? '')
    );
    expect(shown.map((file) => asNamed(file, names)).toSorted()).toEqual(names.toSorted());
  }).toPass({ timeout: FILES_SETTLE_WITHIN });

  for (const name of names) {
    await expect(panel.locator(fileSelector(name))).toBeVisible();
  }
}

/** Returns the seed's name for a shown file: the prefix entry that matches it, else its own name. */
export function asNamed(file: string, names: string[]): string {
  return (
    names.find((name) => name.endsWith(PREFIX) && file.startsWith(name.slice(0, -PREFIX.length))) ??
    file
  );
}

/** Checks the input and output files listed right after the campaign is generated. */
export async function checkGeneratedFiles(
  page: Page,
  configuration: ScanConfigCase
): Promise<void> {
  const results = scanConfigResults(page);
  const generated = configuration.expect.generated;

  // The seed of a workflow nobody has run names no files, so only check that there are some.
  if (!generated) {
    await expect(results.inputs.locator('[data-file-name]')).not.toHaveCount(0);
    return;
  }

  await checkFiles(results.inputs, generated.inputs);
  await checkFiles(results.outputs, generated.outputs);
}

/** Checks the files of a finished campaign, and what each one shows when opened. */
export async function checkCompletedOutput(
  page: Page,
  completed: ScanConfigCompleted
): Promise<void> {
  const results = scanConfigResults(page);

  await checkFiles(results.inputs, completed.inputs);
  await checkFiles(results.outputs, completed.outputs, { opensSpikes: true });

  if (completed.outputs.includes(LOG_FILE)) {
    await results.file(LOG_FILE).click(NO_NAVIGATION);
    await expect(results.logs).toContainText('Task execution completed.');
    await expect(results.preview.entity.card).toHaveCount(0);
  }

  for (const [file, shown] of Object.entries(completed.views ?? {})) {
    await results.file(file).click(NO_NAVIGATION);
    await checkView(page, shown);
  }
}

/**
 * Maximum time for a file's pane to show its content, in milliseconds.
 *
 * Longer than the assertion timeout, because the app may first have to build what it shows: the
 * service packs a skeletonized morphology when it is first opened.
 */
const VIEW_LOADS_WITHIN = 5 * 60_000;

/** Checks the open file: a list is text in the pane, a mapping is the properties on its card. */
async function checkView(page: Page, shown: ScanConfigView): Promise<void> {
  const results = scanConfigResults(page);

  if (Array.isArray(shown)) {
    for (const text of shown) {
      await expect(results.fileView).toContainText(text, { timeout: VIEW_LOADS_WITHIN });
    }
    return;
  }

  const entity = results.preview.entity;

  // Do not compare the card's title with the file's label: the label is the kind of file
  // ("Skeletonized morphology"), the title is the entity's name. The outputs list already checked
  // the label.
  await expect(entity.card).toBeVisible();
  await expect(entity.viewDetails).toBeVisible();
  await expect(entity.download).toBeVisible();

  for (const [label, text] of Object.entries(shown)) {
    await expect(entity.property(label)).toContainText(text);
  }
}
