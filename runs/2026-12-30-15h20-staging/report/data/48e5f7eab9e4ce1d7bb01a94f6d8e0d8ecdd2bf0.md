# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/single-neuron-simulation/browse/browse.spec.ts >> Single neuron (legacy) listing >> The Single neuron (legacy) table offers no columns beyond these
- Location: scenarios/data/single-neuron-simulation/browse/browse.spec.ts:71:3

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
- button "Columns":
  - img
- text: No entities to show
- grid:
  - rowgroup:
    - row "Name Filter Name ME-model Filter ME-model Stimulus Response Injection location Recording location Brain region Filter Brain region Created by Filter Created by Registration date Filter Registration date Lifecycle status Filter Lifecycle status":
      - columnheader "Name Filter Name":
        - button "Name":
          - text: Name
          - img
        - button "Filter Name":
          - img
      - columnheader "ME-model Filter ME-model":
        - button "ME-model"
        - button "Filter ME-model":
          - img
      - columnheader "Stimulus":
        - button "Stimulus"
      - columnheader "Response":
        - button "Response"
      - columnheader "Injection location":
        - button "Injection location"
      - columnheader "Recording location":
        - button "Recording location"
      - columnheader "Brain region Filter Brain region":
        - button "Brain region":
          - text: Brain region
          - img
        - button "Filter Brain region":
          - img
      - columnheader "Created by Filter Created by":
        - button "Created by":
          - text: Created by
          - img
        - button "Filter Created by":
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
  - rowgroup
  - rowgroup
  - rowgroup
  - rowgroup
  - text: No entities to show
- text: 0 results
- button "expand AI assistant":
  - img
  - text: OBI Assistant
- alert
- tooltip "Select all Reset to default Name ME-model Stimulus Response Injection location Recording location Brain region Created by Registration date Lifecycle status":
  - checkbox "Select all" [checked]
  - text: Select all
  - button "Reset to default" [disabled]
  - separator
  - checkbox "Name" [checked]
  - text: Name
  - checkbox "ME-model" [checked]
  - text: ME-model
  - checkbox "Stimulus" [checked]
  - text: Stimulus
  - checkbox "Response" [checked]
  - text: Response
  - checkbox "Injection location" [checked]
  - text: Injection location
  - checkbox "Recording location" [checked]
  - text: Recording location
  - checkbox "Brain region" [checked]
  - text: Brain region
  - checkbox "Created by" [checked]
  - text: Created by
  - checkbox "Registration date" [checked]
  - text: Registration date
  - checkbox "Lifecycle status" [checked]
  - text: Lifecycle status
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
  12  |   'Name',
  13  |   'ME-model',
  14  |   'Stimulus',
  15  |   'Response',
  16  |   'Injection location',
  17  |   'Recording location',
  18  |   'Brain region',
  19  |   'Created by',
  20  |   'Registration date',
  21  |   'Lifecycle status',
  22  | ];
  23  | 
  24  | const SHOWN_COLUMNS = [
  25  |   'Visibility',
  26  |   'Name',
  27  |   'ME-model',
  28  |   'Stimulus',
  29  |   'Response',
  30  |   'Injection location',
  31  |   'Recording location',
  32  |   'Brain region',
  33  |   'Created by',
  34  |   'Registration date',
  35  |   'Lifecycle status',
  36  | ];
  37  | 
  38  | const HIDDEN_COLUMNS = ['Project'];
  39  | 
  40  | const FILTERS = [
  41  |   'Name',
  42  |   'ME-model',
  43  |   'Brain region',
  44  |   'Created by',
  45  |   'Registration date',
  46  |   'Lifecycle status',
  47  | ];
  48  | 
  49  | test.use(WIDE_VIEWPORT);
  50  | 
  51  | test.describe('Single neuron (legacy) listing', () => {
  52  |   test.beforeEach(async ({ page, workspace }) => {
  53  |     await page.goto(
  54  |       routes.dataEntity(
  55  |         workspace.labId,
  56  |         workspace.projectId,
  57  |         entitySlug(Type.SingleNeuronSimulation)
  58  |       )
  59  |     );
  60  |     await expectListing(page);
  61  |   });
  62  | 
  63  |   test('See the Single neuron (legacy) table', { tag: AUTHENTICATED }, async ({ page }) => {
  64  |     const listing = entityListing(page);
  65  | 
  66  |     for (const column of COLUMNS) {
  67  |       await expect(listing.columnHeader(column)).toBeVisible();
  68  |     }
  69  |   });
  70  | 
  71  |   test(
  72  |     'The Single neuron (legacy) table offers no columns beyond these',
  73  |     { tag: AUTHENTICATED },
  74  |     async ({ page }) => {
  75  |       const listing = entityListing(page);
  76  | 
  77  |       await listing.columns.click();
  78  |       await expect(listing.columnsMenu).toBeVisible();
  79  | 
  80  |       for (const column of SHOWN_COLUMNS) {
> 81  |         await expect(listing.columnToggle(column)).toBeChecked();
      |                                                    ^ Error: expect(locator).toBeChecked() failed
  82  |       }
  83  |       for (const column of HIDDEN_COLUMNS) {
  84  |         await expect(listing.columnToggle(column)).not.toBeChecked();
  85  |       }
  86  | 
  87  |       await expect(listing.columnToggles).toHaveCount(toggleCount(SHOWN_COLUMNS, HIDDEN_COLUMNS));
  88  |     }
  89  |   );
  90  | 
  91  |   test('See the Single neuron (legacy) results', { tag: AUTHENTICATED }, async ({ page }) => {
  92  |     const listing = entityListing(page);
  93  | 
  94  |     await expect(listing.resultCount).toHaveText(/^0 results/);
  95  |     await expect(listing.toolbar).toBeVisible();
  96  |   });
  97  | 
  98  |   test(
  99  |     'Every Single neuron (legacy) filter narrows the listing',
  100 |     { tag: AUTHENTICATED },
  101 |     async ({ page }) => {
  102 |       test.slow();
  103 |       await expectListing(page);
  104 | 
  105 |       for (const column of FILTERS) {
  106 |         await test.step(column, () => checkFilter(page, column));
  107 |       }
  108 |     }
  109 |   );
  110 | });
  111 | 
```