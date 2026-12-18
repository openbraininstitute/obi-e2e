import { readEntity } from '@api/entities';
import { expectDetailActions } from '@fixtures/checks/detail-actions';
import { detailActions, type ModelFlags } from '@fixtures/detail-actions';
import { entitySlug, ExtendedEntitiesTypeDict as Type } from '@fixtures/entity-types';
import { routes } from '@fixtures/routes';
import { AUTHENTICATED } from '@fixtures/tags';
import { expect, test } from '@fixtures/test';
import { WIDE_VIEWPORT } from '@fixtures/viewport';
import { dataView } from '@locators/data-view';
import { entityListing } from '@locators/listing';

const SLUG = entitySlug(Type.SingleNeuronCircuit);

const PROPERTIES = [
  'brain_region',
  'species',
  'number_synapses',
  'number_connections',
  'build_category',
  'creation_date',
  'license',
  'lifecycle_status',
];

const SECTIONS = ['viewer-scene', 'viewer-settings', 'metadata-grid', 'subject-details'];

test.use(WIDE_VIEWPORT);

test.describe('Synaptome details', () => {
  test.beforeEach(async ({ page, workspace }) => {
    const listing = entityListing(page);

    await page.goto(routes.dataEntity(workspace.labId, workspace.projectId, SLUG));
    await expect(listing.cells.first()).toBeVisible();

    await listing.cells.filter({ hasText: /\S/ }).first().click();
    await expect(dataView(page).viewDetails).toBeVisible();
  });

  test('Open one Synaptome beside the listing', { tag: AUTHENTICATED }, async ({ page }) => {
    const view = dataView(page);

    await expect(view.miniName).toBeVisible();
    for (const property of PROPERTIES) {
      await expect(view.miniProperty(property)).toBeVisible();
    }
    await expect(view.miniDownload).toBeVisible();
  });

  test('Open the full Synaptome page', { tag: AUTHENTICATED }, async ({ page }) => {
    test.slow();
    const view = dataView(page);

    await view.viewDetails.click();
    const opened = new RegExp(`/data/view/${SLUG}/([0-9a-f-]+)/`);
    await expect(page).toHaveURL(opened);

    const [, id = ''] = opened.exec(page.url()) ?? [];
    const circuit = await readEntity<ModelFlags>('Circuit', id);
    await expectDetailActions(page, detailActions(Type.SingleNeuronCircuit, circuit));

    for (const name of SECTIONS) {
      await expect(view.section(name).first()).toBeVisible();
    }
  });
});
