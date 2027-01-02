# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/electrical-cell-recording/browse/browse.spec.ts >> Single cell electrophysiology listing >> The Single cell electrophysiology table offers no columns beyond these
- Location: scenarios/data/electrical-cell-recording/browse/browse.spec.ts:75:3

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
- menubar "t1/e2e-52775138485-1":
  - button "CI Test User":
    - img "UserFilled"
  - button "t1":
    - heading "t1" [level=3]
  - img
  - button "e2e-52775138485-1"
  - button "toggle-workspace-panel":
    - img
- link "Coins 2000.00":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c79df2d8-3e35-40b9-8230-ffa13a5b5d7d/credits
  - img "Coins"
  - text: "2000.00"
- link "Home":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c79df2d8-3e35-40b9-8230-ffa13a5b5d7d
  - img "Home"
- link "Learn Learn":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c79df2d8-3e35-40b9-8230-ffa13a5b5d7d/learn
  - text: Learn
  - img "Learn"
- link "Data Explore":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c79df2d8-3e35-40b9-8230-ffa13a5b5d7d/data
  - text: Data
  - img "Explore"
- link "Workflows Workflow":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c79df2d8-3e35-40b9-8230-ffa13a5b5d7d/workflows
  - text: Workflows
  - img "Workflow"
- link "Notebooks Notebook":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c79df2d8-3e35-40b9-8230-ffa13a5b5d7d/notebooks
  - text: Notebooks
  - img "Notebook"
- link "Reports":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c79df2d8-3e35-40b9-8230-ffa13a5b5d7d/reports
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
    - row "Preview Brain region Filter Brain region Species Filter Species E-type Filter E-type Name Filter Name Contributors Filter Contributors Registration date Filter Registration date Lifecycle status Filter Lifecycle status":
      - columnheader "Preview":
        - button "Preview"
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
      - columnheader "E-type Filter E-type":
        - button "E-type":
          - text: E-type
          - img
        - button "Filter E-type":
          - img
      - columnheader "Name Filter Name":
        - button "Name":
          - text: Name
          - img
        - button "Filter Name":
          - img
      - columnheader "Contributors Filter Contributors":
        - button "Contributors"
        - button "Filter Contributors":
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
    - row "CR170316Human_A_2 Temporal lobe Homo sapiens — CR170316Human_A_2 École Polytechnique Fédérale de Lausanne 2 more contributors Dec 9, 2026 Active":
      - gridcell "CR170316Human_A_2":
        - img "CR170316Human_A_2"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "—"
      - gridcell "CR170316Human_A_2"
      - gridcell "École Polytechnique Fédérale de Lausanne 2 more contributors":
        - text: École Polytechnique Fédérale de Lausanne
        - button "2 more contributors": "+2"
      - gridcell "Dec 9, 2026"
      - gridcell "Active"
    - row "AK170607003_A_2 Temporal lobe Homo sapiens cNAC AK170607003_A_2 École Polytechnique Fédérale de Lausanne 2 more contributors Dec 9, 2026 Active":
      - gridcell "AK170607003_A_2":
        - img "AK170607003_A_2"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "cNAC"
      - gridcell "AK170607003_A_2"
      - gridcell "École Polytechnique Fédérale de Lausanne 2 more contributors":
        - text: École Polytechnique Fédérale de Lausanne
        - button "2 more contributors": "+2"
      - gridcell "Dec 9, 2026"
      - gridcell "Active"
    - row "AK170316003_B_3 Temporal lobe Homo sapiens — AK170316003_B_3 École Polytechnique Fédérale de Lausanne 2 more contributors Dec 9, 2026 Active":
      - gridcell "AK170316003_B_3":
        - img "AK170316003_B_3"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "—"
      - gridcell "AK170316003_B_3"
      - gridcell "École Polytechnique Fédérale de Lausanne 2 more contributors":
        - text: École Polytechnique Fédérale de Lausanne
        - button "2 more contributors": "+2"
      - gridcell "Dec 9, 2026"
      - gridcell "Active"
    - row "JY_160324_A_1_human Temporal lobe Homo sapiens — JY_160324_A_1_human École Polytechnique Fédérale de Lausanne 2 more contributors Dec 9, 2026 Active":
      - gridcell "JY_160324_A_1_human":
        - img "JY_160324_A_1_human"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "—"
      - gridcell "JY_160324_A_1_human"
      - gridcell "École Polytechnique Fédérale de Lausanne 2 more contributors":
        - text: École Polytechnique Fédérale de Lausanne
        - button "2 more contributors": "+2"
      - gridcell "Dec 9, 2026"
      - gridcell "Active"
    - row "JY_160324_A_3_human Temporal lobe Homo sapiens — JY_160324_A_3_human École Polytechnique Fédérale de Lausanne 2 more contributors Dec 9, 2026 Active":
      - gridcell "JY_160324_A_3_human":
        - img "JY_160324_A_3_human"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "—"
      - gridcell "JY_160324_A_3_human"
      - gridcell "École Polytechnique Fédérale de Lausanne 2 more contributors":
        - text: École Polytechnique Fédérale de Lausanne
        - button "2 more contributors": "+2"
      - gridcell "Dec 9, 2026"
      - gridcell "Active"
    - row "JY_160324_A_4_human Temporal lobe Homo sapiens — JY_160324_A_4_human École Polytechnique Fédérale de Lausanne 2 more contributors Dec 9, 2026 Active":
      - gridcell "JY_160324_A_4_human":
        - img "JY_160324_A_4_human"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "—"
      - gridcell "JY_160324_A_4_human"
      - gridcell "École Polytechnique Fédérale de Lausanne 2 more contributors":
        - text: École Polytechnique Fédérale de Lausanne
        - button "2 more contributors": "+2"
      - gridcell "Dec 9, 2026"
      - gridcell "Active"
    - row "JY_160324_A_2_human Temporal lobe Homo sapiens — JY_160324_A_2_human École Polytechnique Fédérale de Lausanne 2 more contributors Dec 9, 2026 Active":
      - gridcell "JY_160324_A_2_human":
        - img "JY_160324_A_2_human"
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "—"
      - gridcell "JY_160324_A_2_human"
      - gridcell "École Polytechnique Fédérale de Lausanne 2 more contributors":
        - text: École Polytechnique Fédérale de Lausanne
        - button "2 more contributors": "+2"
      - gridcell "Dec 9, 2026"
      - gridcell "Active"
    - row "No data No thumbnail available Temporal lobe Homo sapiens — RP161103Human_C_3-c3 École Polytechnique Fédérale de Lausanne 1 more contributors Dec 9, 2026 Active":
      - gridcell "No data No thumbnail available":
        - img "No data"
        - text: No thumbnail available
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "—"
      - gridcell "RP161103Human_C_3-c3"
      - gridcell "École Polytechnique Fédérale de Lausanne 1 more contributors":
        - text: École Polytechnique Fédérale de Lausanne
        - button "1 more contributors": "+1"
      - gridcell "Dec 9, 2026"
      - gridcell "Active"
    - row "No data No thumbnail available Temporal lobe Homo sapiens — RP170706Human_A_2-c11 École Polytechnique Fédérale de Lausanne 1 more contributors Dec 9, 2026 Active":
      - gridcell "No data No thumbnail available":
        - img "No data"
        - text: No thumbnail available
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "—"
      - gridcell "RP170706Human_A_2-c11"
      - gridcell "École Polytechnique Fédérale de Lausanne 1 more contributors":
        - text: École Polytechnique Fédérale de Lausanne
        - button "1 more contributors": "+1"
      - gridcell "Dec 9, 2026"
      - gridcell "Active"
    - row "No data No thumbnail available Temporal lobe Homo sapiens — RP170607Human_B_2 École Polytechnique Fédérale de Lausanne 1 more contributors Dec 9, 2026 Active":
      - gridcell "No data No thumbnail available":
        - img "No data"
        - text: No thumbnail available
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "—"
      - gridcell "RP170607Human_B_2"
      - gridcell "École Polytechnique Fédérale de Lausanne 1 more contributors":
        - text: École Polytechnique Fédérale de Lausanne
        - button "1 more contributors": "+1"
      - gridcell "Dec 9, 2026"
      - gridcell "Active"
    - row "No data No thumbnail available Temporal lobe Homo sapiens cIR CL190702_B_1 École Polytechnique Fédérale de Lausanne 2 more contributors Dec 9, 2026 Active":
      - gridcell "No data No thumbnail available":
        - img "No data"
        - text: No thumbnail available
      - gridcell "Temporal lobe"
      - gridcell "Homo sapiens"
      - gridcell "cIR"
      - gridcell "CL190702_B_1"
      - gridcell "École Polytechnique Fédérale de Lausanne 2 more contributors":
        - text: École Polytechnique Fédérale de Lausanne
        - button "2 more contributors": "+2"
      - gridcell "Dec 9, 2026"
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
  - listitem "Next 5 Pages":
    - img "double-right"
    - text: •••
  - listitem "90"
  - listitem "Next Page":
    - button "right":
      - img "right"
- combobox: 30 / page
- text: 2,674 results
- button "expand AI assistant":
  - img
  - text: OBI Assistant
- alert
- tooltip "Select all Reset to default Preview Brain region Species E-type Name Contributors Registration date Lifecycle status Recording type Recording origin Strain Subject name":
  - checkbox "Select all" [checked=mixed]
  - text: Select all
  - button "Reset to default" [disabled]
  - separator
  - checkbox "Preview" [checked]
  - text: Preview
  - checkbox "Brain region" [checked]
  - text: Brain region
  - checkbox "Species" [checked]
  - text: Species
  - checkbox "E-type" [checked]
  - text: E-type
  - checkbox "Name" [checked]
  - text: Name
  - checkbox "Contributors" [checked]
  - text: Contributors
  - checkbox "Registration date" [checked]
  - text: Registration date
  - checkbox "Lifecycle status" [checked]
  - text: Lifecycle status
  - separator
  - checkbox "Recording type"
  - text: Recording type
  - checkbox "Recording origin"
  - text: Recording origin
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
  13  |   'Preview',
  14  |   'Brain region',
  15  |   'Species',
  16  |   'E-type',
  17  |   'Name',
  18  |   'Contributors',
  19  |   'Registration date',
  20  |   'Lifecycle status',
  21  | ];
  22  | 
  23  | const SHOWN_COLUMNS = [
  24  |   'Visibility',
  25  |   'Preview',
  26  |   'Brain region',
  27  |   'Species',
  28  |   'E-type',
  29  |   'Name',
  30  |   'Contributors',
  31  |   'Registration date',
  32  |   'Lifecycle status',
  33  | ];
  34  | 
  35  | const HIDDEN_COLUMNS: string[] = [
  36  |   'Project',
  37  |   'Recording type',
  38  |   'Recording origin',
  39  |   'Strain',
  40  |   'Subject name',
  41  | ];
  42  | 
  43  | const FILTERS = [
  44  |   'Brain region',
  45  |   'Species',
  46  |   'E-type',
  47  |   'Name',
  48  |   'Contributors',
  49  |   'Registration date',
  50  |   'Lifecycle status',
  51  | ];
  52  | 
  53  | test.use(WIDE_VIEWPORT);
  54  | 
  55  | test.describe('Single cell electrophysiology listing', () => {
  56  |   test.beforeEach(async ({ page, workspace }) => {
  57  |     await page.goto(
  58  |       routes.dataEntity(
  59  |         workspace.labId,
  60  |         workspace.projectId,
  61  |         entitySlug(Type.ElectricalCellRecording)
  62  |       )
  63  |     );
  64  |     await expectListing(page);
  65  |   });
  66  | 
  67  |   test('See the Single cell electrophysiology table', { tag: AUTHENTICATED }, async ({ page }) => {
  68  |     const listing = entityListing(page);
  69  | 
  70  |     for (const column of COLUMNS) {
  71  |       await expect(listing.columnHeader(column)).toBeVisible();
  72  |     }
  73  |   });
  74  | 
  75  |   test(
  76  |     'The Single cell electrophysiology table offers no columns beyond these',
  77  |     { tag: AUTHENTICATED },
  78  |     async ({ page }) => {
  79  |       const listing = entityListing(page);
  80  | 
  81  |       await listing.columns.click();
  82  |       await expect(listing.columnsMenu).toBeVisible();
  83  | 
  84  |       for (const column of SHOWN_COLUMNS) {
> 85  |         await expect(listing.columnToggle(column)).toBeChecked();
      |                                                    ^ Error: expect(locator).toBeChecked() failed
  86  |       }
  87  |       for (const column of HIDDEN_COLUMNS) {
  88  |         await expect(listing.columnToggle(column)).not.toBeChecked();
  89  |       }
  90  | 
  91  |       await expect(listing.columnToggles).toHaveCount(toggleCount(SHOWN_COLUMNS, HIDDEN_COLUMNS));
  92  |     }
  93  |   );
  94  | 
  95  |   test(
  96  |     'Add a hidden column to the Single cell electrophysiology table',
  97  |     { tag: AUTHENTICATED },
  98  |     async ({ page }) => {
  99  |       const listing = entityListing(page);
  100 | 
  101 |       await listing.columns.click();
  102 |       await expect(listing.columnsMenu).toBeVisible();
  103 | 
  104 |       // Visibility (core-web-app #1998) and the two columns this test always kept stay on.
  105 | 
  106 |       for (const column of SHOWN_COLUMNS.slice(3)) {
  107 |         await listing.columnToggle(column).click();
  108 |       }
  109 | 
  110 |       for (const column of HIDDEN_COLUMNS) {
  111 |         const toggle = listing.columnToggle(column);
  112 | 
  113 |         await toggle.click();
  114 |         await expect(toggle).toBeChecked();
  115 |         await expect(listing.columnHeader(column)).toBeVisible();
  116 | 
  117 |         await toggle.click();
  118 |         await expect(toggle).not.toBeChecked();
  119 |       }
  120 |     }
  121 |   );
  122 | 
  123 |   test(
  124 |     'See the Single cell electrophysiology results',
  125 |     { tag: AUTHENTICATED },
  126 |     async ({ page }) => {
  127 |       const listing = entityListing(page);
  128 | 
  129 |       await expect(listing.resultCount).toBeVisible();
  130 |       await expect(listing.cells.first()).toBeVisible();
  131 |     }
  132 |   );
  133 | 
  134 |   test(
  135 |     'Search the Single cell electrophysiology listing',
  136 |     { tag: AUTHENTICATED },
  137 |     async ({ page }) => {
  138 |       const listing = entityListing(page);
  139 |       await expect(listing.cells.first()).toBeVisible();
  140 |       const before = await listing.resultCount.innerText();
  141 | 
  142 |       await listing.search.fill('zzzz-no-such-entity');
  143 |       await expect(listing.resultCount).toHaveText(/^0 results/);
  144 | 
  145 |       await listing.search.clear();
  146 |       await expect(listing.resultCount).toHaveText(before);
  147 |     }
  148 |   );
  149 | 
  150 |   test(
  151 |     'Every Single cell electrophysiology filter narrows the listing',
  152 |     { tag: AUTHENTICATED },
  153 |     async ({ page }) => {
  154 |       test.slow();
  155 |       await expectListing(page);
  156 | 
  157 |       for (const column of FILTERS) {
  158 |         await test.step(column, () => checkFilter(page, column));
  159 |       }
  160 |     }
  161 |   );
  162 | 
  163 |   test(
  164 |     'Page through the Single cell electrophysiology listing',
  165 |     { tag: AUTHENTICATED },
  166 |     async ({ page }) => {
  167 |       await checkPagination(page);
  168 |     }
  169 |   );
  170 | });
  171 | 
```