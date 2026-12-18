# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/memodel/view/view.spec.ts >> ME-model details >> Open simulate page from details view
- Location: scenarios/data/memodel/view/view.spec.ts:69:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTestId('data-view-actions').getByTestId('data-view-action-simulate')
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "to.be.visible" with timeout 30000ms
  - waiting for getByTestId('data-view-actions').getByTestId('data-view-action-simulate')

```

```yaml
- menubar "t1/e2e-50307581192-1":
  - button "CI Test User":
    - img "UserFilled"
  - button "t1":
    - heading "t1" [level=3]
  - img
  - button "e2e-50307581192-1"
  - button "toggle-workspace-panel":
    - img
- link "Coins 2000.00":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/5045316d-9125-4e50-a27f-00bfe9655f8b/credits
  - img "Coins"
  - text: "2000.00"
- link "Home":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/5045316d-9125-4e50-a27f-00bfe9655f8b
  - img "Home"
- link "Learn Learn":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/5045316d-9125-4e50-a27f-00bfe9655f8b/learn
  - text: Learn
  - img "Learn"
- link "Data Explore":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/5045316d-9125-4e50-a27f-00bfe9655f8b/data
  - text: Data
  - img "Explore"
- link "Workflows Workflow":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/5045316d-9125-4e50-a27f-00bfe9655f8b/workflows
  - text: Workflows
  - img "Workflow"
- link "Notebooks Notebook":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/5045316d-9125-4e50-a27f-00bfe9655f8b/notebooks
  - text: Notebooks
  - img "Notebook"
- link "Reports":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/5045316d-9125-4e50-a27f-00bfe9655f8b/reports
- img "Feedback star"
- text: Feedback
- navigation "Breadcrumb":
  - list:
    - listitem:
      - link "Data":
        - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/5045316d-9125-4e50-a27f-00bfe9655f8b/data?s=all
    - listitem:
      - link "Model":
        - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/5045316d-9125-4e50-a27f-00bfe9655f8b/data?s=all&group=models
    - listitem:
      - link "ME-model":
        - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/5045316d-9125-4e50-a27f-00bfe9655f8b/data/browse/entity/memodel?s=all&group=models&scope=public
    - listitem: MEM__jy180314_B_idA__dNAD_lt b_VPM_TC
- link "close":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/5045316d-9125-4e50-a27f-00bfe9655f8b/data/browse/entity/memodel?group=models&scope=public
  - img "close"
- link "Overview":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/5045316d-9125-4e50-a27f-00bfe9655f8b/data/view/memodel/9f521816-d2f5-4257-bf77-7da1de301063/overview?s=all
  - text: Overview
  - img
- link "Analysis":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/5045316d-9125-4e50-a27f-00bfe9655f8b/data/view/memodel/9f521816-d2f5-4257-bf77-7da1de301063/analysis?s=all
  - text: Analysis
  - img
- link "Configuration":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/5045316d-9125-4e50-a27f-00bfe9655f8b/data/view/memodel/9f521816-d2f5-4257-bf77-7da1de301063/configuration?s=all
  - text: Configuration
  - img
- link "Related artifacts":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/5045316d-9125-4e50-a27f-00bfe9655f8b/data/view/memodel/9f521816-d2f5-4257-bf77-7da1de301063/related-artifacts?s=all
  - text: Related artifacts
  - img
- text: Start workflow
- button "Simulate single neuron experiment":
  - text: Simulate single neuron
  - img "experiment"
- button "Build synaptome tool":
  - text: Build synaptome
  - img "tool"
- button "Copy ID copy":
  - text: Copy ID
  - img "copy"
- button "Download download":
  - text: Download
  - img "download"
- text: "MEM__jy180314_B_idA__dNAD_ltb_VPM_TC Thalamus mouse morpho-electrical model. Source of this model: Iavarone et al., 2023, Cell Reports 42, 112200. doi: https://doi.org/10.1016/j.celrep.2023.112200 Created by service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa Contributors service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa Institutional Contributors — Registration date 21.05.2025 Brain Region Thalamus Validated True M-Type VPM_TC E-Type dNAD_ltb Species Mus musculus Strain — Lifecycle status Active"
- button "expand AI assistant":
  - img
  - text: OBI Assistant
- alert: MEM__jy180314_B_idA__dNAD_ltb_VPM_TC
```

# Test source

```ts
  1  | import { expectDetailActions } from '@fixtures/checks/detail-actions';
  2  | import { detailActions } from '@fixtures/detail-actions';
  3  | import { entitySlug, ExtendedEntitiesTypeDict as Type } from '@fixtures/entity-types';
  4  | import { routes } from '@fixtures/routes';
  5  | import { AUTHENTICATED } from '@fixtures/tags';
  6  | import { expect, test } from '@fixtures/test';
  7  | import { WIDE_VIEWPORT } from '@fixtures/viewport';
  8  | import { dataView } from '@locators/data-view';
  9  | import { entityListing } from '@locators/listing';
  10 | import { scanConfigEditor } from '@locators/scan-config';
  11 | 
  12 | import { memodelViewLocators } from './locators';
  13 | 
  14 | const SLUG = entitySlug(Type.Memodel);
  15 | 
  16 | const PROPERTIES = [
  17 |   'brain_region',
  18 |   'mtype',
  19 |   'etype',
  20 |   'validation_status',
  21 |   'creation_date',
  22 |   'license',
  23 |   'lifecycle_status',
  24 | ];
  25 | 
  26 | const SECTIONS = ['metadata-grid'];
  27 | 
  28 | const CAMPAIGN_FIELDS = ['campaign_name', 'campaign_description'];
  29 | 
  30 | const SIMULATION_TABS = ['configuration', 'simulations'];
  31 | 
  32 | test.use(WIDE_VIEWPORT);
  33 | 
  34 | test.describe('ME-model details', () => {
  35 |   test.beforeEach(async ({ page, workspace }) => {
  36 |     const listing = entityListing(page);
  37 | 
  38 |     await page.goto(routes.dataEntity(workspace.labId, workspace.projectId, SLUG));
  39 |     await expect(listing.cells.first()).toBeVisible();
  40 | 
  41 |     await listing.cells.filter({ hasText: /\S/ }).first().click();
  42 |     await expect(dataView(page).viewDetails).toBeVisible();
  43 |   });
  44 | 
  45 |   test('Open one ME-model beside the listing', { tag: AUTHENTICATED }, async ({ page }) => {
  46 |     const view = dataView(page);
  47 | 
  48 |     await expect(view.miniName).toBeVisible();
  49 |     for (const property of PROPERTIES) {
  50 |       await expect(view.miniProperty(property)).toBeVisible();
  51 |     }
  52 |     await expect(view.miniDownload).toBeVisible();
  53 |   });
  54 | 
  55 |   test('Open the full ME-model page', { tag: AUTHENTICATED }, async ({ page }) => {
  56 |     test.slow();
  57 |     const view = dataView(page);
  58 | 
  59 |     await view.viewDetails.click();
  60 |     await expect(page).toHaveURL(new RegExp(`/data/view/${SLUG}/[0-9a-f-]+/`));
  61 | 
  62 |     await expectDetailActions(page, detailActions(Type.Memodel));
  63 | 
  64 |     for (const name of SECTIONS) {
  65 |       await expect(view.section(name).first()).toBeVisible();
  66 |     }
  67 |   });
  68 | 
  69 |   test('Open simulate page from details view', { tag: AUTHENTICATED }, async ({ page }) => {
  70 |     test.slow();
  71 |     const view = dataView(page);
  72 |     const memodel = memodelViewLocators(page);
  73 |     const editor = scanConfigEditor(page);
  74 | 
  75 |     await view.viewDetails.click();
  76 |     await expect(page).toHaveURL(new RegExp(`/data/view/${SLUG}/[0-9a-f-]+/`));
> 77 |     await expect(view.simulate).toBeVisible();
     |                                 ^ Error: expect(locator).toBeVisible() failed
  78 | 
  79 |     await view.simulate.click();
  80 |     await expect(page).toHaveURL(/\/workflows\/simulate\/configure\//);
  81 | 
  82 |     for (const name of SIMULATION_TABS) {
  83 |       await expect(editor.tab(name)).toBeVisible();
  84 |     }
  85 | 
  86 |     for (const key of CAMPAIGN_FIELDS) {
  87 |       await expect(memodel.campaignField(key)).toHaveValue('');
  88 |     }
  89 |   });
  90 | });
  91 | 
```