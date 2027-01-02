# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/ion-channel-model/browse/browse.spec.ts >> Ion channel model listing >> The Ion channel model table offers no columns beyond these
- Location: scenarios/data/ion-channel-model/browse/browse.spec.ts:77:3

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
- menubar "t1/e2e-52987966674-1":
  - button "CI Test User":
    - img "UserFilled"
  - button "t1":
    - heading "t1" [level=3]
  - img
  - button "e2e-52987966674-1"
  - button "toggle-workspace-panel":
    - img
- link "Coins 2000.00":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/b6117b81-2fd4-46c4-8069-4e11afabdf02/credits
  - img "Coins"
  - text: "2000.00"
- link "Home":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/b6117b81-2fd4-46c4-8069-4e11afabdf02
  - img "Home"
- link "Learn Learn":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/b6117b81-2fd4-46c4-8069-4e11afabdf02/learn
  - text: Learn
  - img "Learn"
- link "Data Explore":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/b6117b81-2fd4-46c4-8069-4e11afabdf02/data
  - text: Data
  - img "Explore"
- link "Workflows Workflow":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/b6117b81-2fd4-46c4-8069-4e11afabdf02/workflows
  - text: Workflows
  - img "Workflow"
- link "Notebooks Notebook":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/b6117b81-2fd4-46c4-8069-4e11afabdf02/notebooks
  - text: Notebooks
  - img "Notebook"
- link "Reports":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/b6117b81-2fd4-46c4-8069-4e11afabdf02/reports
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
    - row "Column with Header Selection":
      - columnheader "Column with Header Selection":
        - checkbox "Column with Header Selection"
  - rowgroup:
    - row "Preview Name Filter Name Brain region Filter Brain region Species Filter Species Temperature [°C] Filter Temperature Temperature dependent Filter Temperature dependent LJP corrected Filter LJP corrected Registration date Filter Registration date Lifecycle status Filter Lifecycle status":
      - columnheader "Preview":
        - button "Preview"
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
      - columnheader "Temperature [°C] Filter Temperature":
        - button "Temperature [°C]":
          - text: Temperature [°C]
          - img
        - button "Filter Temperature":
          - img
      - columnheader "Temperature dependent Filter Temperature dependent":
        - button "Temperature dependent":
          - text: Temperature dependent
          - img
        - button "Filter Temperature dependent":
          - img
      - columnheader "LJP corrected Filter LJP corrected":
        - button "LJP corrected":
          - text: LJP corrected
          - img
        - button "Filter LJP corrected":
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
    - row "Press Space to toggle row selection (unchecked)":
      - gridcell "Press Space to toggle row selection (unchecked)":
        - checkbox "Press Space to toggle row selection (unchecked)"
    - row "Press Space to toggle row selection (unchecked)":
      - gridcell "Press Space to toggle row selection (unchecked)":
        - checkbox "Press Space to toggle row selection (unchecked)"
    - row "Press Space to toggle row selection (unchecked)":
      - gridcell "Press Space to toggle row selection (unchecked)":
        - checkbox "Press Space to toggle row selection (unchecked)"
    - row "Press Space to toggle row selection (unchecked)":
      - gridcell "Press Space to toggle row selection (unchecked)":
        - checkbox "Press Space to toggle row selection (unchecked)"
    - row "Press Space to toggle row selection (unchecked)":
      - gridcell "Press Space to toggle row selection (unchecked)":
        - checkbox "Press Space to toggle row selection (unchecked)"
    - row "Press Space to toggle row selection (unchecked)":
      - gridcell "Press Space to toggle row selection (unchecked)":
        - checkbox "Press Space to toggle row selection (unchecked)"
    - row "Press Space to toggle row selection (unchecked)":
      - gridcell "Press Space to toggle row selection (unchecked)":
        - checkbox "Press Space to toggle row selection (unchecked)"
    - row "Press Space to toggle row selection (unchecked)":
      - gridcell "Press Space to toggle row selection (unchecked)":
        - checkbox "Press Space to toggle row selection (unchecked)"
    - row "Press Space to toggle row selection (unchecked)":
      - gridcell "Press Space to toggle row selection (unchecked)":
        - checkbox "Press Space to toggle row selection (unchecked)"
    - row "Press Space to toggle row selection (unchecked)":
      - gridcell "Press Space to toggle row selection (unchecked)":
        - checkbox "Press Space to toggle row selection (unchecked)"
    - row "Press Space to toggle row selection (unchecked)":
      - gridcell "Press Space to toggle row selection (unchecked)":
        - checkbox "Press Space to toggle row selection (unchecked)"
  - rowgroup:
    - row "Kv3.2 Kv3.2 Root Cricetulus griseus 22 °C False False Aug 29, 2025 Active":
      - gridcell "Kv3.2":
        - img "Kv3.2"
      - gridcell "Kv3.2"
      - gridcell "Root"
      - gridcell "Cricetulus griseus"
      - gridcell "22 °C"
      - gridcell "False"
      - gridcell "False"
      - gridcell "Aug 29, 2025"
      - gridcell "Active"
    - row "HCN3 HCN3 Basic cell groups and regions Mus musculus — False False Aug 29, 2025 Active":
      - gridcell "HCN3":
        - img "HCN3"
      - gridcell "HCN3"
      - gridcell "Basic cell groups and regions"
      - gridcell "Mus musculus"
      - gridcell "—"
      - gridcell "False"
      - gridcell "False"
      - gridcell "Aug 29, 2025"
      - gridcell "Active"
    - row "HCN2 HCN2 Basic cell groups and regions Mus musculus — False False Aug 29, 2025 Active":
      - gridcell "HCN2":
        - img "HCN2"
      - gridcell "HCN2"
      - gridcell "Basic cell groups and regions"
      - gridcell "Mus musculus"
      - gridcell "—"
      - gridcell "False"
      - gridcell "False"
      - gridcell "Aug 29, 2025"
      - gridcell "Active"
    - row "Kv1.3 Kv1.3 Root Rattus norvegicus — False False Aug 29, 2025 Active":
      - gridcell "Kv1.3":
        - img "Kv1.3"
      - gridcell "Kv1.3"
      - gridcell "Root"
      - gridcell "Rattus norvegicus"
      - gridcell "—"
      - gridcell "False"
      - gridcell "False"
      - gridcell "Aug 29, 2025"
      - gridcell "Active"
    - row "HCN4 HCN4 Basic cell groups and regions Mus musculus — False False Aug 29, 2025 Active":
      - gridcell "HCN4":
        - img "HCN4"
      - gridcell "HCN4"
      - gridcell "Basic cell groups and regions"
      - gridcell "Mus musculus"
      - gridcell "—"
      - gridcell "False"
      - gridcell "False"
      - gridcell "Aug 29, 2025"
      - gridcell "Active"
    - row "Km3 Km3 Root Rattus norvegicus — False False Aug 29, 2025 Active":
      - gridcell "Km3":
        - img "Km3"
      - gridcell "Km3"
      - gridcell "Root"
      - gridcell "Rattus norvegicus"
      - gridcell "—"
      - gridcell "False"
      - gridcell "False"
      - gridcell "Aug 29, 2025"
      - gridcell "Active"
    - row "Km2 Km2 Root Rattus norvegicus — False False Aug 29, 2025 Active":
      - gridcell "Km2":
        - img "Km2"
      - gridcell "Km2"
      - gridcell "Root"
      - gridcell "Rattus norvegicus"
      - gridcell "—"
      - gridcell "False"
      - gridcell "False"
      - gridcell "Aug 29, 2025"
      - gridcell "Active"
    - row "No data No thumbnail available Ih Root Rattus norvegicus 34 °C False False Aug 29, 2025 Active":
      - gridcell "No data No thumbnail available":
        - img "No data"
        - text: No thumbnail available
      - gridcell "Ih"
      - gridcell "Root"
      - gridcell "Rattus norvegicus"
      - gridcell "34 °C"
      - gridcell "False"
      - gridcell "False"
      - gridcell "Aug 29, 2025"
      - gridcell "Active"
    - row "No data No thumbnail available Kv3.4 Root Xenopus laevis 23 °C False False Aug 29, 2025 Active":
      - gridcell "No data No thumbnail available":
        - img "No data"
        - text: No thumbnail available
      - gridcell "Kv3.4"
      - gridcell "Root"
      - gridcell "Xenopus laevis"
      - gridcell "23 °C"
      - gridcell "False"
      - gridcell "False"
      - gridcell "Aug 29, 2025"
      - gridcell "Active"
    - row "No data No thumbnail available Km1 Root Rattus norvegicus — False False Aug 29, 2025 Active":
      - gridcell "No data No thumbnail available":
        - img "No data"
        - text: No thumbnail available
      - gridcell "Km1"
      - gridcell "Root"
      - gridcell "Rattus norvegicus"
      - gridcell "—"
      - gridcell "False"
      - gridcell "False"
      - gridcell "Aug 29, 2025"
      - gridcell "Active"
    - row "No data No thumbnail available Generic Ca Root Rattus norvegicus 35 °C False False Aug 29, 2025 Active":
      - gridcell "No data No thumbnail available":
        - img "No data"
        - text: No thumbnail available
      - gridcell "Generic Ca"
      - gridcell "Root"
      - gridcell "Rattus norvegicus"
      - gridcell "35 °C"
      - gridcell "False"
      - gridcell "False"
      - gridcell "Aug 29, 2025"
      - gridcell "Active"
  - rowgroup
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
  - listitem "6"
  - listitem "Next Page":
    - button "right":
      - img "right"
- combobox: 30 / page
- text: 176 results
- button "expand AI assistant":
  - img
  - text: OBI Assistant
- alert
- tooltip "Select all Reset to default Preview Name Brain region Species Temperature Temperature dependent LJP corrected Registration date Lifecycle status NMODL suffix Conductance name Max permeability name Stochastic Strain Subject name Contributors":
  - checkbox "Select all" [checked=mixed]
  - text: Select all
  - button "Reset to default" [disabled]
  - separator
  - checkbox "Preview" [checked]
  - text: Preview
  - checkbox "Name" [checked]
  - text: Name
  - checkbox "Brain region" [checked]
  - text: Brain region
  - checkbox "Species" [checked]
  - text: Species
  - checkbox "Temperature" [checked]
  - text: Temperature
  - checkbox "Temperature dependent" [checked]
  - text: Temperature dependent
  - checkbox "LJP corrected" [checked]
  - text: LJP corrected
  - checkbox "Registration date" [checked]
  - text: Registration date
  - checkbox "Lifecycle status" [checked]
  - text: Lifecycle status
  - separator
  - checkbox "NMODL suffix"
  - text: NMODL suffix
  - checkbox "Conductance name"
  - text: Conductance name
  - checkbox "Max permeability name"
  - text: Max permeability name
  - checkbox "Stochastic"
  - text: Stochastic
  - checkbox "Strain"
  - text: Strain
  - checkbox "Subject name"
  - text: Subject name
  - checkbox "Contributors"
  - text: Contributors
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
  13  |   'Preview',
  14  |   'Name',
  15  |   'Brain region',
  16  |   'Species',
  17  |   'Temperature [°C]',
  18  |   'Temperature dependent',
  19  |   'LJP corrected',
  20  |   'Registration date',
  21  |   'Lifecycle status',
  22  | ];
  23  | 
  24  | const SHOWN_COLUMNS = [
  25  |   'Visibility',
  26  |   'Preview',
  27  |   'Name',
  28  |   'Brain region',
  29  |   'Species',
  30  |   'Temperature',
  31  |   'Temperature dependent',
  32  |   'LJP corrected',
  33  |   'Registration date',
  34  |   'Lifecycle status',
  35  | ];
  36  | 
  37  | const HIDDEN_COLUMNS: string[] = [
  38  |   'Project',
  39  |   'NMODL suffix',
  40  |   'Conductance name',
  41  |   'Max permeability name',
  42  |   'Stochastic',
  43  |   'Strain',
  44  |   'Subject name',
  45  |   'Contributors',
  46  | ];
  47  | 
  48  | const FILTERS = [
  49  |   'Name',
  50  |   'Brain region',
  51  |   'Species',
  52  |   'Temperature',
  53  |   'Temperature dependent',
  54  |   'LJP corrected',
  55  |   'Registration date',
  56  |   'Lifecycle status',
  57  | ];
  58  | 
  59  | test.use(WIDE_VIEWPORT);
  60  | 
  61  | test.describe('Ion channel model listing', () => {
  62  |   test.beforeEach(async ({ page, workspace }) => {
  63  |     await page.goto(
  64  |       routes.dataEntity(workspace.labId, workspace.projectId, entitySlug(Type.IonChannelModel))
  65  |     );
  66  |     await expectListing(page);
  67  |   });
  68  | 
  69  |   test('See the Ion channel model table', { tag: AUTHENTICATED }, async ({ page }) => {
  70  |     const listing = entityListing(page);
  71  | 
  72  |     for (const column of COLUMNS) {
  73  |       await expect(listing.columnHeader(column)).toBeVisible();
  74  |     }
  75  |   });
  76  | 
  77  |   test(
  78  |     'The Ion channel model table offers no columns beyond these',
  79  |     { tag: AUTHENTICATED },
  80  |     async ({ page }) => {
  81  |       const listing = entityListing(page);
  82  | 
  83  |       await listing.columns.click();
  84  |       await expect(listing.columnsMenu).toBeVisible();
  85  | 
  86  |       for (const column of SHOWN_COLUMNS) {
> 87  |         await expect(listing.columnToggle(column)).toBeChecked();
      |                                                    ^ Error: expect(locator).toBeChecked() failed
  88  |       }
  89  |       for (const column of HIDDEN_COLUMNS) {
  90  |         await expect(listing.columnToggle(column)).not.toBeChecked();
  91  |       }
  92  | 
  93  |       await expect(listing.columnToggles).toHaveCount(toggleCount(SHOWN_COLUMNS, HIDDEN_COLUMNS));
  94  |     }
  95  |   );
  96  | 
  97  |   test(
  98  |     'Add a hidden column to the Ion channel model table',
  99  |     { tag: AUTHENTICATED },
  100 |     async ({ page }) => {
  101 |       const listing = entityListing(page);
  102 | 
  103 |       await listing.columns.click();
  104 |       await expect(listing.columnsMenu).toBeVisible();
  105 | 
  106 |       // Visibility (core-web-app #1998) and the two columns this test always kept stay on.
  107 | 
  108 |       for (const column of SHOWN_COLUMNS.slice(3)) {
  109 |         await listing.columnToggle(column).click();
  110 |       }
  111 | 
  112 |       for (const column of HIDDEN_COLUMNS) {
  113 |         const toggle = listing.columnToggle(column);
  114 | 
  115 |         await toggle.click();
  116 |         await expect(toggle).toBeChecked();
  117 |         await expect(listing.columnHeader(column)).toBeVisible();
  118 | 
  119 |         await toggle.click();
  120 |         await expect(toggle).not.toBeChecked();
  121 |       }
  122 |     }
  123 |   );
  124 | 
  125 |   test('See the Ion channel model results', { tag: AUTHENTICATED }, async ({ page }) => {
  126 |     const listing = entityListing(page);
  127 | 
  128 |     await expect(listing.resultCount).toBeVisible();
  129 |     await expect(listing.cells.first()).toBeVisible();
  130 |   });
  131 | 
  132 |   test('Search the Ion channel model listing', { tag: AUTHENTICATED }, async ({ page }) => {
  133 |     const listing = entityListing(page);
  134 |     await expect(listing.cells.first()).toBeVisible();
  135 |     const before = await listing.resultCount.innerText();
  136 | 
  137 |     await listing.search.fill('zzzz-no-such-entity');
  138 |     await expect(listing.resultCount).toHaveText(/^0 results/);
  139 | 
  140 |     await listing.search.clear();
  141 |     await expect(listing.resultCount).toHaveText(before);
  142 |   });
  143 | 
  144 |   test(
  145 |     'Every Ion channel model filter narrows the listing',
  146 |     { tag: AUTHENTICATED },
  147 |     async ({ page }) => {
  148 |       test.slow();
  149 |       await expectListing(page);
  150 | 
  151 |       for (const column of FILTERS) {
  152 |         await test.step(column, () => checkFilter(page, column));
  153 |       }
  154 |     }
  155 |   );
  156 | 
  157 |   test('Page through the Ion channel model listing', { tag: AUTHENTICATED }, async ({ page }) => {
  158 |     await checkPagination(page);
  159 |   });
  160 | });
  161 | 
```