# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/experimental-synapses-per-connection/browse/browse.spec.ts >> Synapse per connection listing >> The Synapse per connection table offers no columns beyond these
- Location: scenarios/data/experimental-synapses-per-connection/browse/browse.spec.ts:77:3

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
- menubar "t1/e2e-53309683871-1":
  - button "CI Test User":
    - img "UserFilled"
  - button "t1":
    - heading "t1" [level=3]
  - img
  - button "e2e-53309683871-1"
  - button "toggle-workspace-panel":
    - img
- link "Coins 2000.00":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/9debe06d-53e8-4835-88e4-60ee338bc12f/credits
  - img "Coins"
  - text: "2000.00"
- link "Home":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/9debe06d-53e8-4835-88e4-60ee338bc12f
  - img "Home"
- link "Learn Learn":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/9debe06d-53e8-4835-88e4-60ee338bc12f/learn
  - text: Learn
  - img "Learn"
- link "Data Explore":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/9debe06d-53e8-4835-88e4-60ee338bc12f/data
  - text: Data
  - img "Explore"
- link "Workflows Workflow":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/9debe06d-53e8-4835-88e4-60ee338bc12f/workflows
  - text: Workflows
  - img "Workflow"
- link "Notebooks Notebook":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/9debe06d-53e8-4835-88e4-60ee338bc12f/notebooks
  - text: Notebooks
  - img "Notebook"
- link "Reports":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/9debe06d-53e8-4835-88e4-60ee338bc12f/reports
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
    - row "Brain Region [From] Filter Brain Region [From] Brain Region [To] Filter Brain Region [To] Cell Type [From] Filter Cell Type [From] Cell Type [To] Filter Cell Type [To] Mean ± STD [µm⁻¹] Species Filter Species Age Contributors Filter Contributors Lifecycle status Filter Lifecycle status":
      - columnheader "Brain Region [From] Filter Brain Region [From]":
        - button "Brain Region [From]":
          - text: Brain Region [From]
          - img
        - button "Filter Brain Region [From]":
          - img
      - columnheader "Brain Region [To] Filter Brain Region [To]":
        - button "Brain Region [To]":
          - text: Brain Region [To]
          - img
        - button "Filter Brain Region [To]":
          - img
      - columnheader "Cell Type [From] Filter Cell Type [From]":
        - button "Cell Type [From]":
          - text: Cell Type [From]
          - img
        - button "Filter Cell Type [From]":
          - img
      - columnheader "Cell Type [To] Filter Cell Type [To]":
        - button "Cell Type [To]":
          - text: Cell Type [To]
          - img
        - button "Filter Cell Type [To]":
          - img
      - columnheader "Mean ± STD [µm⁻¹]":
        - button "Mean ± STD [µm⁻¹]"
      - columnheader "Species Filter Species":
        - button "Species":
          - text: Species
          - img
        - button "Filter Species":
          - img
      - columnheader "Age":
        - button "Age":
          - text: Age
          - img
      - columnheader "Contributors Filter Contributors":
        - button "Contributors"
        - button "Filter Contributors":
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
    - row "Press Space to toggle row selection (unchecked)":
      - gridcell "Press Space to toggle row selection (unchecked)":
        - checkbox "Press Space to toggle row selection (unchecked)"
  - rowgroup:
    - row "Cornu ammonis 3 Cornu ammonis 1 Schaffer collateral associated cell PV+ 1.19 ± 0.48 Rattus norvegicus — Alberto Antonietti Active":
      - gridcell "Cornu ammonis 3"
      - gridcell "Cornu ammonis 1"
      - gridcell "Schaffer collateral associated cell"
      - gridcell "PV+"
      - gridcell "1.19 ± 0.48"
      - gridcell "Rattus norvegicus"
      - gridcell "—"
      - gridcell "Alberto Antonietti"
      - gridcell "Active"
    - row "Cornu ammonis 1 Cornu ammonis 1 SP_PC SP_PC 6.1 ± Rattus norvegicus — Armando Romani Active":
      - gridcell "Cornu ammonis 1"
      - gridcell "Cornu ammonis 1"
      - gridcell "SP_PC"
      - gridcell "SP_PC"
      - gridcell "6.1 ±"
      - gridcell "Rattus norvegicus"
      - gridcell "—"
      - gridcell "Armando Romani"
      - gridcell "Active"
    - row "Cornu ammonis 1 Cornu ammonis 1 SR_SCA SR_SCA 3.5 ± 1.5 Rattus norvegicus — Armando Romani Active":
      - gridcell "Cornu ammonis 1"
      - gridcell "Cornu ammonis 1"
      - gridcell "SR_SCA"
      - gridcell "SR_SCA"
      - gridcell "3.5 ± 1.5"
      - gridcell "Rattus norvegicus"
      - gridcell "—"
      - gridcell "Armando Romani"
      - gridcell "Active"
    - row "Cornu ammonis 1 Cornu ammonis 1 SR_SCA SP_PC 5.3333 ± 1.1547 Rattus norvegicus — Armando Romani Active":
      - gridcell "Cornu ammonis 1"
      - gridcell "Cornu ammonis 1"
      - gridcell "SR_SCA"
      - gridcell "SP_PC"
      - gridcell "5.3333 ± 1.1547"
      - gridcell "Rattus norvegicus"
      - gridcell "—"
      - gridcell "Armando Romani"
      - gridcell "Active"
    - row "Cornu ammonis 1 Cornu ammonis 1 SP_PVBC PV+ 1.5469 ± 1.0832 Rattus norvegicus — Armando Romani Active":
      - gridcell "Cornu ammonis 1"
      - gridcell "Cornu ammonis 1"
      - gridcell "SP_PVBC"
      - gridcell "PV+"
      - gridcell "1.5469 ± 1.0832"
      - gridcell "Rattus norvegicus"
      - gridcell "—"
      - gridcell "Armando Romani"
      - gridcell "Active"
    - row "Cornu ammonis 1 Cornu ammonis 1 SP_CCKBC SP_PC 8.3 ± 2.3048 Rattus norvegicus — Armando Romani Active":
      - gridcell "Cornu ammonis 1"
      - gridcell "Cornu ammonis 1"
      - gridcell "SP_CCKBC"
      - gridcell "SP_PC"
      - gridcell "8.3 ± 2.3048"
      - gridcell "Rattus norvegicus"
      - gridcell "—"
      - gridcell "Armando Romani"
      - gridcell "Active"
    - row "Cornu ammonis 1 Cornu ammonis 1 SO_BS SP_PC 6 ± 0 Rattus norvegicus — Armando Romani Active":
      - gridcell "Cornu ammonis 1"
      - gridcell "Cornu ammonis 1"
      - gridcell "SO_BS"
      - gridcell "SP_PC"
      - gridcell "6 ± 0"
      - gridcell "Rattus norvegicus"
      - gridcell "—"
      - gridcell "Armando Romani"
      - gridcell "Active"
    - row "Cornu ammonis 1 Cornu ammonis 1 SP_PC SP_PC 1.1667 ± 0.4082 Rattus norvegicus — Armando Romani Active":
      - gridcell "Cornu ammonis 1"
      - gridcell "Cornu ammonis 1"
      - gridcell "SP_PC"
      - gridcell "SP_PC"
      - gridcell "1.1667 ± 0.4082"
      - gridcell "Rattus norvegicus"
      - gridcell "—"
      - gridcell "Armando Romani"
      - gridcell "Active"
    - row "Cornu ammonis 1 Cornu ammonis 1 SP_PVBC SP_PC 11 ± 1.99 Rattus norvegicus — Armando Romani Active":
      - gridcell "Cornu ammonis 1"
      - gridcell "Cornu ammonis 1"
      - gridcell "SP_PVBC"
      - gridcell "SP_PC"
      - gridcell "11 ± 1.99"
      - gridcell "Rattus norvegicus"
      - gridcell "—"
      - gridcell "Armando Romani"
      - gridcell "Active"
    - row "Cornu ammonis 1 Cornu ammonis 1 SP_PC SO_OLM 2.83 ± 1.9351 Rattus norvegicus — Armando Romani Active":
      - gridcell "Cornu ammonis 1"
      - gridcell "Cornu ammonis 1"
      - gridcell "SP_PC"
      - gridcell "SO_OLM"
      - gridcell "2.83 ± 1.9351"
      - gridcell "Rattus norvegicus"
      - gridcell "—"
      - gridcell "Armando Romani"
      - gridcell "Active"
    - row "Cornu ammonis 1 Cornu ammonis 1 SP_BS SP_PC 6 ± 0 Rattus norvegicus — Armando Romani Active":
      - gridcell "Cornu ammonis 1"
      - gridcell "Cornu ammonis 1"
      - gridcell "SP_BS"
      - gridcell "SP_PC"
      - gridcell "6 ± 0"
      - gridcell "Rattus norvegicus"
      - gridcell "—"
      - gridcell "Armando Romani"
      - gridcell "Active"
    - row "Cornu ammonis 1 Cornu ammonis 1 SO_OLM SP_PC 10 ± 9.8995 Rattus norvegicus — Armando Romani Active":
      - gridcell "Cornu ammonis 1"
      - gridcell "Cornu ammonis 1"
      - gridcell "SO_OLM"
      - gridcell "SP_PC"
      - gridcell "10 ± 9.8995"
      - gridcell "Rattus norvegicus"
      - gridcell "—"
      - gridcell "Armando Romani"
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
  - listitem "Next Page":
    - button "right" [disabled]:
      - img "right"
- combobox: 30 / page
- text: 12 results
- button "expand AI assistant":
  - img
  - text: OBI Assistant
- alert
- tooltip "Select all Reset to default Brain Region [From] Brain Region [To] Cell Type [From] Cell Type [To] Mean ± STD Species Age Contributors Lifecycle status Name Brain region Brain region acronym Strain Subject name":
  - checkbox "Select all" [checked=mixed]
  - text: Select all
  - button "Reset to default" [disabled]
  - separator
  - checkbox "Brain Region [From]" [checked]
  - text: Brain Region [From]
  - checkbox "Brain Region [To]" [checked]
  - text: Brain Region [To]
  - checkbox "Cell Type [From]" [checked]
  - text: Cell Type [From]
  - checkbox "Cell Type [To]" [checked]
  - text: Cell Type [To]
  - checkbox "Mean ± STD" [checked]
  - text: Mean ± STD
  - checkbox "Species" [checked]
  - text: Species
  - checkbox "Age" [checked]
  - text: Age
  - checkbox "Contributors" [checked]
  - text: Contributors
  - checkbox "Lifecycle status" [checked]
  - text: Lifecycle status
  - separator
  - checkbox "Name"
  - text: Name
  - checkbox "Brain region"
  - text: Brain region
  - checkbox "Brain region acronym"
  - text: Brain region acronym
  - checkbox "Strain"
  - text: Strain
  - checkbox "Subject name"
  - text: Subject name
```

# Test source

```ts
  1   | import { checkFilter } from '@fixtures/checks/filter';
  2   | import { expectListing } from '@fixtures/checks/listing';
  3   | import { entitySlug, ExtendedEntitiesTypeDict as Type } from '@fixtures/entity-types';
  4   | import { routes } from '@fixtures/routes';
  5   | import { toggleCount } from '@fixtures/steps/listing-columns';
  6   | import { AUTHENTICATED } from '@fixtures/tags';
  7   | import { expect, test } from '@fixtures/test';
  8   | import { WIDE_VIEWPORT } from '@fixtures/viewport';
  9   | import { entityListing } from '@locators/listing';
  10  | 
  11  | const COLUMNS = [
  12  |   'Brain Region [From]',
  13  |   'Brain Region [To]',
  14  |   'Cell Type [From]',
  15  |   'Cell Type [To]',
  16  |   'Mean ± STD [µm⁻¹]',
  17  |   'Species',
  18  |   'Age',
  19  |   'Contributors',
  20  |   'Lifecycle status',
  21  | ];
  22  | 
  23  | const SHOWN_COLUMNS = [
  24  |   'Visibility',
  25  |   'Brain Region [From]',
  26  |   'Brain Region [To]',
  27  |   'Cell Type [From]',
  28  |   'Cell Type [To]',
  29  |   'Mean ± STD',
  30  |   'Species',
  31  |   'Age',
  32  |   'Contributors',
  33  |   'Lifecycle status',
  34  | ];
  35  | 
  36  | const HIDDEN_COLUMNS: string[] = [
  37  |   'Project',
  38  |   'Name',
  39  |   'Brain region',
  40  |   'Brain region acronym',
  41  |   'Strain',
  42  |   'Subject name',
  43  | ];
  44  | 
  45  | const FILTERS = [
  46  |   'Brain Region [From]',
  47  |   'Brain Region [To]',
  48  |   'Cell Type [From]',
  49  |   'Cell Type [To]',
  50  |   'Species',
  51  |   'Contributors',
  52  |   'Lifecycle status',
  53  | ];
  54  | 
  55  | test.use(WIDE_VIEWPORT);
  56  | 
  57  | test.describe('Synapse per connection listing', () => {
  58  |   test.beforeEach(async ({ page, workspace }) => {
  59  |     await page.goto(
  60  |       routes.dataEntity(
  61  |         workspace.labId,
  62  |         workspace.projectId,
  63  |         entitySlug(Type.ExperimentalSynapsesPerConnection)
  64  |       )
  65  |     );
  66  |     await expectListing(page);
  67  |   });
  68  | 
  69  |   test('See the Synapse per connection table', { tag: AUTHENTICATED }, async ({ page }) => {
  70  |     const listing = entityListing(page);
  71  | 
  72  |     for (const column of COLUMNS) {
  73  |       await expect(listing.columnHeader(column)).toBeVisible();
  74  |     }
  75  |   });
  76  | 
  77  |   test(
  78  |     'The Synapse per connection table offers no columns beyond these',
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
  98  |     'Add a hidden column to the Synapse per connection table',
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
  125 |   test('See the Synapse per connection results', { tag: AUTHENTICATED }, async ({ page }) => {
  126 |     const listing = entityListing(page);
  127 | 
  128 |     await expect(listing.resultCount).toBeVisible();
  129 |     await expect(listing.cells.first()).toBeVisible();
  130 |   });
  131 | 
  132 |   test('Search the Synapse per connection listing', { tag: AUTHENTICATED }, async ({ page }) => {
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
  145 |     'Every Synapse per connection filter narrows the listing',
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
  156 | });
  157 | 
```