# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/em-cell-mesh/browse/browse.spec.ts >> EM mesh listing >> The EM mesh table offers no columns beyond these
- Location: scenarios/data/em-cell-mesh/browse/browse.spec.ts:72:3

# Error details

```
Error: expect(locator).toBeChecked() failed

Locator: getByTestId('column-chooser-panel').or(getByRole('tooltip').filter({ hasNot: getByTestId('column-chooser-panel') })).getByTestId('column-chooser-option-Visibility').or(getByTestId('column-chooser-panel').or(getByRole('tooltip').filter({ hasNot: getByTestId('column-chooser-panel') })).getByRole('checkbox', { name: 'Visibility', exact: true }))
Expected: checked
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeChecked" getByTestId('column-chooser-panel').or(getByRole('tooltip').filter({ hasNot: getByTestId('column-chooser-panel') })).getByTestId('column-chooser-option-Visibility').or(getByTestId('column-chooser-panel').or(getByRole('tooltip').filter({ hasNot: getByTestId('column-chooser-panel') })).getByRole('checkbox', { name: 'Visibility', exact: true })) with timeout 30000ms
  - waiting for getByTestId('column-chooser-panel').or(getByRole('tooltip').filter({ hasNot: getByTestId('column-chooser-panel') })).getByTestId('column-chooser-option-Visibility').or(getByTestId('column-chooser-panel').or(getByRole('tooltip').filter({ hasNot: getByTestId('column-chooser-panel') })).getByRole('checkbox', { name: 'Visibility', exact: true }))

```

```yaml
- menubar "t1/e2e-51958104052-1":
  - button "CI Test User":
    - img "UserFilled"
  - button "t1":
    - heading "t1" [level=3]
  - img
  - button "e2e-51958104052-1"
  - button "toggle-workspace-panel":
    - img
- link "Coins 2000.00":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/credits
  - img "Coins"
  - text: "2000.00"
- link "Home":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45
  - img "Home"
- link "Learn Learn":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/learn
  - text: Learn
  - img "Learn"
- link "Data Explore":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/data
  - text: Data
  - img "Explore"
- link "Workflows Workflow":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/workflows
  - text: Workflows
  - img "Workflow"
- link "Notebooks Notebook":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/notebooks
  - text: Notebooks
  - img "Notebook"
- link "Reports":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/reports
- img "Feedback star"
- text: Feedback
- tablist:
  - tab "Public" [selected]
  - tab "Project"
- combobox: Species All
- tablist:
  - tab "Experimental" [selected]
  - tab "Model"
  - tab "Simulations"
- button "Morphology 6225 of 6225"
- button "Single cell electrophysiology 2674 of 2674"
- button "Ion channel electrophysiology 33198 of 33198"
- button "Neuron density 62 of 62"
- button "Bouton density 6 of 6"
- button "Synapse per connection 12 of 12"
- button "EM mesh 2739 of 2739"
- button "Extracted intracellular e-features 135 of 135"
- button "Close search":
  - img
- textbox "Search":
  - /placeholder: Search for entities…
- button "Filters":
  - img
- button "Columns":
  - img
- text: No entities to show
- grid:
  - rowgroup:
    - row "Name Filter Name Brain region Filter Brain region Species Filter Species Version Filter Version Dataset Filter Dataset Registration date Filter Registration date Lifecycle status Filter Lifecycle status":
      - columnheader "Name Filter Name":
        - button "Name":
          - text: Name
          - img
        - button "Filter Name":
          - img
      - columnheader "Brain region Filter Brain region":
        - button "Brain region":
          - text: Brain region
          - img
        - button "Filter Brain region":
          - img
      - columnheader "Species Filter Species":
        - button "Species":
          - text: Species
          - img
        - button "Filter Species":
          - img
      - columnheader "Version Filter Version":
        - button "Version":
          - text: Version
          - img
        - button "Filter Version":
          - img
      - columnheader "Dataset Filter Dataset":
        - button "Dataset":
          - text: Dataset
          - img
        - button "Filter Dataset":
          - img
      - columnheader "Registration date Filter Registration date":
        - button "Registration date":
          - text: Registration date
          - img
        - button "Filter Registration date":
          - img
      - columnheader "Lifecycle status Filter Lifecycle status":
        - button "Lifecycle status"
        - button "Filter Lifecycle status":
          - img
  - rowgroup:
    - row "h01_v20210601_7052969349 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_7052969349"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_3680152874 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_3680152874"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_2889815798 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_2889815798"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_3751392341 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_3751392341"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_5832764277 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_5832764277"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_5061320552 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_5061320552"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_3432315514 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_3432315514"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_5352961465 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_5352961465"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_2903686765 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_2903686765"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_4260528559 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_4260528559"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_7196644737 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_7196644737"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_2074305737 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_2074305737"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_4582188328 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_4582188328"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_620880207 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_620880207"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_3111823553 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_3111823553"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_4437316933 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_4437316933"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_4535129012 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_4535129012"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_1787105373 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_1787105373"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_3329117097 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_3329117097"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_1900905433 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_1900905433"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_3836078296 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_3836078296"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
    - row "h01_v20210601_5173982155 Temporal lobe Homo sapiens 20210601 H01 Dataset (Human Female) Jul 8, 2026 Active":
      - gridcell "h01_v20210601_5173982155"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "20210601"
      - gridcell "H01 Dataset (Human Female)"
      - gridcell "Jul 8, 2026"
      - gridcell "Active"
  - rowgroup
  - rowgroup
  - rowgroup
- list:
  - listitem "Previous Page":
    - button "left" [disabled]:
      - img "left"
  - listitem "1"
  - listitem "2"
  - listitem "3"
  - listitem "4"
  - listitem "5"
  - listitem "Next 5 Pages":
    - img "double-right"
    - text: •••
  - listitem "92"
  - listitem "Next Page":
    - button "right":
      - img "right"
- combobox: 30 / page
- text: 2,739 results
- button "expand AI assistant":
  - img
  - text: OBI Assistant
- alert
- tooltip "Select all Reset to default Name Brain region Species Version Dataset Registration date Lifecycle status Mesh type Level of detail M-type Dataset published in Dataset experiment date Strain Subject name":
  - checkbox "Select all" [checked=mixed]
  - text: Select all
  - button "Reset to default" [disabled]
  - separator
  - checkbox "Name" [checked]
  - text: Name
  - checkbox "Brain region" [checked]
  - text: Brain region
  - checkbox "Species" [checked]
  - text: Species
  - checkbox "Version" [checked]
  - text: Version
  - checkbox "Dataset" [checked]
  - text: Dataset
  - checkbox "Registration date" [checked]
  - text: Registration date
  - checkbox "Lifecycle status" [checked]
  - text: Lifecycle status
  - separator
  - checkbox "Mesh type"
  - text: Mesh type
  - checkbox "Level of detail"
  - text: Level of detail
  - checkbox "M-type"
  - text: M-type
  - checkbox "Dataset published in"
  - text: Dataset published in
  - checkbox "Dataset experiment date"
  - text: Dataset experiment date
  - checkbox "Strain"
  - text: Strain
  - checkbox "Subject name"
  - text: Subject name
```

# Test source

```ts
  1   | import { checkFilter } from '@fixtures/checks/filter';
  2   | import { expectListing } from '@fixtures/checks/listing';
  3   | import { checkPagination } from '@fixtures/checks/pagination';
  4   | import { entitySlug, ExtendedEntitiesTypeDict as Type } from '@fixtures/entity-types';
  5   | import { routes } from '@fixtures/routes';
  6   | import { toggleCount } from '@fixtures/steps/listing-columns';
  7   | import { AUTHENTICATED } from '@fixtures/tags';
  8   | import { expect, test } from '@fixtures/test';
  9   | import { WIDE_VIEWPORT } from '@fixtures/viewport';
  10  | import { entityListing } from '@locators/listing';
  11  | 
  12  | const COLUMNS = [
  13  |   'Name',
  14  |   'Brain region',
  15  |   'Species',
  16  |   'Version',
  17  |   'Dataset',
  18  |   'Registration date',
  19  |   'Lifecycle status',
  20  | ];
  21  | 
  22  | const SHOWN_COLUMNS = [
  23  |   'Visibility',
  24  |   'Name',
  25  |   'Brain region',
  26  |   'Species',
  27  |   'Version',
  28  |   'Dataset',
  29  |   'Registration date',
  30  |   'Lifecycle status',
  31  | ];
  32  | 
  33  | const HIDDEN_COLUMNS: string[] = [
  34  |   'Project',
  35  |   'Mesh type',
  36  |   'Level of detail',
  37  |   'M-type',
  38  |   'Dataset published in',
  39  |   'Dataset experiment date',
  40  |   'Strain',
  41  |   'Subject name',
  42  | ];
  43  | 
  44  | const FILTERS = [
  45  |   'Name',
  46  |   'Brain region',
  47  |   'Species',
  48  |   'Version',
  49  |   'Dataset',
  50  |   'Registration date',
  51  |   'Lifecycle status',
  52  | ];
  53  | 
  54  | test.use(WIDE_VIEWPORT);
  55  | 
  56  | test.describe('EM mesh listing', () => {
  57  |   test.beforeEach(async ({ page, workspace }) => {
  58  |     await page.goto(
  59  |       routes.dataEntity(workspace.labId, workspace.projectId, entitySlug(Type.EMCellMesh))
  60  |     );
  61  |     await expectListing(page);
  62  |   });
  63  | 
  64  |   test('See the EM mesh table', { tag: AUTHENTICATED }, async ({ page }) => {
  65  |     const listing = entityListing(page);
  66  | 
  67  |     for (const column of COLUMNS) {
  68  |       await expect(listing.columnHeader(column)).toBeVisible();
  69  |     }
  70  |   });
  71  | 
  72  |   test(
  73  |     'The EM mesh table offers no columns beyond these',
  74  |     { tag: AUTHENTICATED },
  75  |     async ({ page }) => {
  76  |       const listing = entityListing(page);
  77  | 
  78  |       await listing.columns.click();
  79  |       await expect(listing.columnsMenu).toBeVisible();
  80  | 
  81  |       for (const column of SHOWN_COLUMNS) {
> 82  |         await expect(listing.columnToggle(column)).toBeChecked();
      |                                                    ^ Error: expect(locator).toBeChecked() failed
  83  |       }
  84  |       for (const column of HIDDEN_COLUMNS) {
  85  |         await expect(listing.columnToggle(column)).not.toBeChecked();
  86  |       }
  87  | 
  88  |       await expect(listing.columnToggles).toHaveCount(toggleCount(SHOWN_COLUMNS, HIDDEN_COLUMNS));
  89  |     }
  90  |   );
  91  | 
  92  |   test('Add a hidden column to the EM mesh table', { tag: AUTHENTICATED }, async ({ page }) => {
  93  |     const listing = entityListing(page);
  94  | 
  95  |     await listing.columns.click();
  96  |     await expect(listing.columnsMenu).toBeVisible();
  97  | 
  98  |     // Visibility (core-web-app #1998) and the two columns this test always kept stay on.
  99  | 
  100 |     for (const column of SHOWN_COLUMNS.slice(3)) {
  101 |       await listing.columnToggle(column).click();
  102 |     }
  103 | 
  104 |     for (const column of HIDDEN_COLUMNS) {
  105 |       const toggle = listing.columnToggle(column);
  106 | 
  107 |       await toggle.click();
  108 |       await expect(toggle).toBeChecked();
  109 |       await expect(listing.columnHeader(column)).toBeVisible();
  110 | 
  111 |       await toggle.click();
  112 |       await expect(toggle).not.toBeChecked();
  113 |     }
  114 |   });
  115 | 
  116 |   test('See the EM mesh results', { tag: AUTHENTICATED }, async ({ page }) => {
  117 |     const listing = entityListing(page);
  118 | 
  119 |     await expect(listing.resultCount).toBeVisible();
  120 |     await expect(listing.cells.first()).toBeVisible();
  121 |   });
  122 | 
  123 |   test('Search the EM mesh listing', { tag: AUTHENTICATED }, async ({ page }) => {
  124 |     const listing = entityListing(page);
  125 |     await expect(listing.cells.first()).toBeVisible();
  126 |     const before = await listing.resultCount.innerText();
  127 | 
  128 |     await listing.search.fill('zzzz-no-such-entity');
  129 |     await expect(listing.resultCount).toHaveText(/^0 results/);
  130 | 
  131 |     await listing.search.clear();
  132 |     await expect(listing.resultCount).toHaveText(before);
  133 |   });
  134 | 
  135 |   test('Every EM mesh filter narrows the listing', { tag: AUTHENTICATED }, async ({ page }) => {
  136 |     test.slow();
  137 |     await expectListing(page);
  138 | 
  139 |     for (const column of FILTERS) {
  140 |       await test.step(column, () => checkFilter(page, column));
  141 |     }
  142 |   });
  143 | 
  144 |   test('Page through the EM mesh listing', { tag: AUTHENTICATED }, async ({ page }) => {
  145 |     await checkPagination(page);
  146 |   });
  147 | });
  148 | 
```