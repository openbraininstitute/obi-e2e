/** Steps shared by the workflow scenarios. */

import { entityListing } from '@locators/listing';
import { workflowBrowse, workflowsHub, workspaceNav } from '@locators/workflows';
import { expect, type Locator, type Page } from '@playwright/test';

import { clickUntil, NO_NAVIGATION } from '../interactions';
import { routes } from '../routes';
import type { ScanConfigSelection } from '../scan-config';

/** An entity to pick: the name to search for, and the id that identifies its row. */
export type PickedEntity = { name: string; id: string };

type Workspace = { labId: string; projectId: string };

const APPEARS_TIMEOUT = 15_000;

/** Maximum time for search results to load while several runs share the server, in milliseconds. */
const LISTING_LOADS_WITHIN = 90_000;

async function appears(locator: Locator, timeout = APPEARS_TIMEOUT): Promise<boolean> {
  return locator
    .waitFor({ state: 'visible', timeout })
    .then(() => true)
    .catch(() => false);
}

/**
 * Opens the workflows hub.
 *
 * If the server fails to fetch the project, the app redirects through `/app/virtual-lab/sync` to
 * the project home. This can happen after `/workflows` has loaded, so the URL proves nothing.
 * This waits for the hub itself, and uses the navigation link when the page is somewhere else.
 */
export async function openWorkflowsHub(page: Page, workspace: Workspace): Promise<void> {
  await page.goto(routes.workflows(workspace.labId, workspace.projectId), {
    waitUntil: 'domcontentloaded',
  });

  await expect(async () => {
    if (!page.url().endsWith('/workflows')) {
      const nav = workspaceNav(page);
      const link = (await nav.workflows.count())
        ? nav.workflows
        : page.getByRole('link', { name: /^Workflows/ }).first();
      await link.click();
    }
    await expect(workflowsHub(page).categoryMenu).toBeVisible({ timeout: APPEARS_TIMEOUT });
  }).toPass();
}

/**
 * Returns the checkbox of one row.
 *
 * The grid draws its pinned selection column as a separate row, so the row with the name has no
 * checkbox. Both rows carry the same `row-index`.
 */
function selectionCheckbox(
  listing: ReturnType<typeof entityListing>,
  rowIndex: string | null
): Locator {
  // first(): two rows share the index, and only the pinned one holds a checkbox.
  return listing.table
    .locator(`[role="row"][row-index="${rowIndex ?? ''}"]`)
    .getByRole('checkbox')
    .first();
}

/**
 * Picks a row, and picks it again if the grid ignored the click.
 *
 * The search is debounced, so the grid may replace the row during the click. Picking a row that is
 * already picked changes nothing, so the retry is safe.
 */
async function pickRow(
  name: string,
  pick: () => Promise<void>,
  took: () => Promise<void>
): Promise<void> {
  await expect(async () => {
    await pick();
    await took();
  }, `Selecting "${name}" did not take: the listing kept it unselected.`).toPass({
    timeout: 45_000,
  });
}

/** The reason a step could not run, or null when it ran. */
export type WorkflowUnavailable = string | null;

/** Starts a workflow from the hub, and waits for the page it opens. */
export async function startWorkflow(
  page: Page,
  activity: string,
  workflow: { label: string; type: string }
): Promise<void> {
  const hub = workflowsHub(page);

  await expect(hub.category(activity), `The hub offers no ${activity} workflows.`).toBeVisible();

  await expect(async () => {
    await hub.category(activity).click(NO_NAVIGATION);
    await expect(hub.typeMenu(activity)).toBeVisible({ timeout: 2_000 });
  }).toPass();

  const card = hub.type(workflow.type);
  await expect(card, `The ${activity} workflows do not include "${workflow.label}".`).toBeVisible();

  await expect(
    card,
    `"${workflow.label}" is disabled, so it cannot be started. A workflow behind a feature ` +
      'flag needs that flag set before the page loads.'
  ).not.toHaveAttribute('aria-disabled', 'true');

  // Click once and never retry. The card opens another page, and a retry during that navigation
  // would wait for a card that is gone until the test times out. The page is already hydrated:
  // the category click above opened its menu.
  await card.click();
  await page.waitForURL(new RegExp(`/workflows/${activity}/(new|configure)/`));
}

/** Returns the cell of `row` that shows `name`. A single pick clicks this cell. */
export function entityNameCell(row: Locator, name: string): Locator {
  // first(): the description cell can repeat the name.
  return row.getByRole('gridcell').filter({ hasText: name }).first();
}

/**
 * Opens the listing the workflow picks from, in the scope the selection names.
 *
 * Does nothing when the workflow picks no entity.
 */
export async function openEntityListing(page: Page, selection: ScanConfigSelection): Promise<void> {
  const browse = workflowBrowse(page);
  const listing = entityListing(page);

  if (selection.mode === 'none') return;

  // The prerequisite has its own page before the listing: the EM circuit build asks for the
  // dataset before it shows any morphology.
  if (selection.mode === 'multiple' && selection.prerequisite) {
    await browse.prerequisite(selection.prerequisite).click(NO_NAVIGATION);
  }

  await expect(listing.table).toBeVisible();

  // Click until the listing shows only that scope. The listing can ignore a click while it is
  // still loading. With both scopes on, a name can match a public entity and the project's copy.
  if (selection.scope) {
    const scope = browse.scope(selection.scope);
    await clickUntil(scope.target, scope.shown);
  }
}

/**
 * Checks whether `url` is a listing search for exactly `term`.
 *
 * The grid sends `ilike_search=*term*`, or `search=term` for a type without ilike search
 * (core-web-app `query-serializer.ts`).
 */
export function searchesFor(url: string, term: string): boolean {
  const params = new URL(url).searchParams;
  const sent = params.get('ilike_search') ?? params.get('search');
  return sent !== null && sent.replace(/^\*|\*$/g, '') === term;
}

/**
 * Searches the listing for the entity's name, then filters by its id.
 *
 * The name alone is not enough. It can be the start of other names ("nbS1" finds "nbS1-HEX0"),
 * every build of a circuit registers a copy under the same name, and the grid draws only the rows
 * in view. The id leaves one row.
 *
 * @returns The entity's row, or null when the listing does not have it.
 */
export async function searchEntity(page: Page, entity: PickedEntity): Promise<Locator | null> {
  const listing = entityListing(page);
  const { name, id } = entity;

  // The search is debounced: for about 300 ms after typing, the listing still shows the old rows
  // without a loading overlay, and the new rows would replace them during a click. So wait for the
  // answer to the search first. After that, no overlay means the rows are the new ones.
  const searched =
    (await listing.search.inputValue()) === name
      ? null
      : page.waitForResponse((response) => searchesFor(response.url(), name), {
          timeout: LISTING_LOADS_WITHIN,
        });
  await listing.search.fill(name);
  if (searched) {
    const answer = await searched.catch(() => null);
    expect(answer, `The listing never sent a search for "${name}".`).not.toBeNull();
    expect(answer?.ok(), `The search for "${name}" answered ${answer?.status()}.`).toBe(true);
  }
  await expect(listing.resultCount).toBeVisible();
  await expect(listing.loading, `The listing never finished loading "${name}".`).toBeHidden({
    timeout: LISTING_LOADS_WITHIN,
  });

  await filterById(page, entity);

  // Match by id, because the row can show another name: a search finds a skeletonized morphology by
  // the neuron id in its description, but its row shows the id of its mesh.
  // first(): a multiple pick can draw the row twice, with the pinned checkbox in its own row.
  const row = listing.rows.and(page.locator(`[row-id="${id}"]`)).first();
  return (await appears(row)) ? row : null;
}

/**
 * Filters the listing by one id, with the additional "ID" filter (sent as `id__in`).
 *
 * Keeps a filter that already holds this id, because Apply would then send no request to wait for.
 */
async function filterById(page: Page, { name, id }: PickedEntity): Promise<void> {
  const listing = entityListing(page);
  const filter = listing.idFilter;

  // Retried because a re-render of the toolbar can close the pane during the click.
  await expect(async () => {
    if (!(await filter.ids.isVisible())) {
      if (!(await listing.advancedFilters.isVisible())) {
        await listing.filters.click(NO_NAVIGATION);
      }
      await filter.entry.click({ timeout: 2_000 });
    }
    await expect(filter.ids).toBeVisible({ timeout: 2_000 });
  }, `The listing offers no "ID" filter to pick "${name}" by.`).toPass({ timeout: 30_000 });

  if ((await filter.ids.inputValue()).trim() === id) {
    await page.keyboard.press('Escape');
    await expect(listing.advancedFilters).toBeHidden();
    return;
  }

  const filtered = page.waitForResponse(
    (response) =>
      new URL(response.url()).searchParams.get('id__in') === id &&
      searchesFor(response.url(), name),
    { timeout: LISTING_LOADS_WITHIN }
  );
  await filter.ids.fill(id);
  await filter.apply.click(NO_NAVIGATION);

  const answer = await filtered.catch(() => null);
  expect(answer, `The listing never filtered "${name}" by its id ${id}.`).not.toBeNull();
  expect(answer?.ok(), `Filtering "${name}" by its id answered ${answer?.status()}.`).toBe(true);
  await expect(listing.loading, `The listing never finished filtering "${name}".`).toBeHidden({
    timeout: LISTING_LOADS_WITHIN,
  });
}

/**
 * Picks the row that {@link searchEntity} found for `name`.
 *
 * @returns The reason when the row has nothing to pick, else null.
 */
export async function pickEntity(
  page: Page,
  selection: ScanConfigSelection,
  name: string,
  row: Locator
): Promise<WorkflowUnavailable> {
  const browse = workflowBrowse(page);
  const listing = entityListing(page);

  if (selection.mode === 'multiple') {
    const checkbox = selectionCheckbox(listing, await row.getAttribute('row-index'));
    if ((await checkbox.count()) === 0) {
      return `The "${name}" listing offers nothing to tick, so nothing can be selected.`;
    }
    await pickRow(
      name,
      () => checkbox.check(NO_NAVIGATION),
      () => expect(checkbox).toBeChecked({ timeout: 5_000 })
    );
    return null;
  }

  await pickRow(
    name,
    () => entityNameCell(row, name).click(NO_NAVIGATION),
    () => expect(browse.useModel).toBeVisible({ timeout: 5_000 })
  );
  return null;
}

/** Confirms the picked entities and waits for the editor to open. */
export async function useChosenEntities(page: Page, selection: ScanConfigSelection): Promise<void> {
  const browse = workflowBrowse(page);

  await (selection.mode === 'single' ? browse.useModel : browse.useSelection).click();

  // The editor is a separate page, so wait with the navigation timeout, which is longer than the
  // assertion timeout.
  await page.waitForURL(/\/configure\//);
}

/**
 * Returns the entity to pick, with its id.
 *
 * @param registeredId - The id of an entity this run registered, which no seed can know. It
 *   replaces the seed's id.
 * @throws If neither the seed nor the caller gives an id.
 */
export function pickedEntity(
  entity: { name: string; id?: string },
  registeredId?: string
): PickedEntity {
  const id = registeredId ?? entity.id;
  if (!id) {
    throw new Error(
      `"${entity.name}" has no id. The seed gives one, or, for an entity the run ` +
        'registers, the spec passes the id it was registered under.'
    );
  }
  return { name: entity.name, id };
}

/**
 * Picks every entity the workflow needs and opens the editor.
 *
 * Each part is also exported as its own step above, so a film can move the camera between them.
 *
 * @returns The reason when an entity cannot be picked, else null.
 */
export async function chooseEntities(
  page: Page,
  selection: ScanConfigSelection,
  registeredId?: string
): Promise<WorkflowUnavailable> {
  if (selection.mode === 'none') return null;

  await openEntityListing(page, selection);

  for (const entity of selection.entities) {
    const picked = pickedEntity(entity, registeredId);
    const row = await searchEntity(page, picked);
    if (!row) return `This project holds no "${picked.name}" (${picked.id}) to build from.`;

    const unpickable = await pickEntity(page, selection, picked.name, row);
    if (unpickable) return unpickable;
  }

  await useChosenEntities(page, selection);
  return null;
}
