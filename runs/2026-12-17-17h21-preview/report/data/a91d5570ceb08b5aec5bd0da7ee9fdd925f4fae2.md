# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/small-microcircuit-simulation/browse/browse.spec.ts >> Small microcircuit listing >> The Small microcircuit table offers no columns beyond these
- Location: scenarios/data/small-microcircuit-simulation/browse/browse.spec.ts:57:2

# Error details

```
Error: expect(locator).toHaveCount(expected) failed

Locator:  getByTestId('column-chooser-panel').or(getByRole('tooltip').filter({ hasNot: getByTestId('column-chooser-panel') })).getByRole('checkbox')
Expected: 8
Received: 10
Timeout:  30000ms

Call log:
  - Expect "to.have.count" with timeout 30000ms
  - waiting for getByTestId('column-chooser-panel').or(getByRole('tooltip').filter({ hasNot: getByTestId('column-chooser-panel') })).getByRole('checkbox')
    63 × locator resolved to 10 elements
       - unexpected value "10"

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e7]:
    - generic [ref=e9]:
      - generic [ref=e10]:
        - menubar "t1/e2e-50103897267-1" [ref=e13]:
          - button "CI Test User" [ref=e14] [cursor=pointer]:
            - img "UserFilled" [ref=e15]
          - button [ref=e19] [cursor=pointer]:
            - heading "t1" [level=3] [ref=e20]
          - button "e2e-50103897267-1" [ref=e23] [cursor=pointer]
          - button "toggle-workspace-panel" [ref=e24] [cursor=pointer]
        - link "Coins 2000.00" [ref=e27] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/93543f74-a98c-4d83-a6be-d3668804fc14/credits
          - img "Coins"
          - generic [ref=e28]: "2000.00"
      - generic [ref=e29]:
        - link "Home" [ref=e32] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/93543f74-a98c-4d83-a6be-d3668804fc14
          - img "Home"
        - link "Learn Learn" [ref=e35] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/93543f74-a98c-4d83-a6be-d3668804fc14/learn
          - generic [ref=e36]: Learn
          - img "Learn"
        - link "Data Explore" [ref=e39] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/93543f74-a98c-4d83-a6be-d3668804fc14/data
          - generic [ref=e40]: Data
          - img "Explore"
        - link "Workflows Workflow" [ref=e43] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/93543f74-a98c-4d83-a6be-d3668804fc14/workflows
          - generic [ref=e44]: Workflows
          - img "Workflow"
        - link "Notebooks Notebook" [ref=e47] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/93543f74-a98c-4d83-a6be-d3668804fc14/notebooks
          - generic [ref=e48]: Notebooks
          - img "Notebook"
        - link "Reports" [ref=e51] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/93543f74-a98c-4d83-a6be-d3668804fc14/reports
        - generic [ref=e54]:
          - generic [ref=e55] [cursor=pointer]:
            - img "Feedback star"
          - generic [ref=e56]: Feedback
    - generic [ref=e59]:
      - generic [ref=e62]:
        - generic [ref=e63]:
          - generic [ref=e64]:
            - generic "Human" [ref=e66]
            - link "Open the 3D atlas" [ref=e72] [cursor=pointer]:
              - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/93543f74-a98c-4d83-a6be-d3668804fc14/data?s=all
          - combobox [ref=e78] [cursor=pointer]:
            - generic [ref=e79]:
              - generic [ref=e80]: Species
              - generic [ref=e81]: All
        - generic [ref=e84]:
          - generic [ref=e86]:
            - tablist "Data type" [ref=e87]:
              - tab "Experimental" [selected] [ref=e88] [cursor=pointer]
              - tab "Model" [ref=e89] [cursor=pointer]
              - tab "Simulations" [ref=e90] [cursor=pointer]
            - generic:
              - generic: Experimental
              - generic: Model
              - generic: Simulations
          - generic [ref=e91]:
            - generic [ref=e93]:
              - button "Morphology 6225 of 6225" [ref=e95] [cursor=pointer]:
                - generic [ref=e96]: Morphology
                - generic [ref=e98]:
                  - generic [ref=e99]: "6225"
                  - generic [ref=e100]: of
                  - generic [ref=e101]: "6225"
              - generic:
                - button "Upload Morphology":
                  - img "plus"
            - generic [ref=e103]:
              - button "Single cell electrophysiology 2674 of 2674" [ref=e105] [cursor=pointer]:
                - generic [ref=e106]: Single cell electrophysiology
                - generic [ref=e108]:
                  - generic [ref=e109]: "2674"
                  - generic [ref=e110]: of
                  - generic [ref=e111]: "2674"
              - generic:
                - button "Upload Single cell electrophysiology":
                  - img "plus"
            - button "Ion channel electrophysiology 33.2k of 33.2k" [ref=e115] [cursor=pointer]:
              - generic [ref=e116]: Ion channel electrophysiology
              - generic [ref=e118]:
                - generic [ref=e119]: 33.2k
                - generic [ref=e120]: of
                - generic [ref=e121]: 33.2k
            - generic [ref=e123]:
              - button "Neuron density 62 of 62" [ref=e125] [cursor=pointer]:
                - generic [ref=e126]: Neuron density
                - generic [ref=e128]:
                  - generic [ref=e129]: "62"
                  - generic [ref=e130]: of
                  - generic [ref=e131]: "62"
              - generic:
                - button "Upload Neuron density":
                  - img "plus"
            - generic [ref=e133]:
              - button "Bouton density 6 of 6" [ref=e135] [cursor=pointer]:
                - generic [ref=e136]: Bouton density
                - generic [ref=e138]:
                  - generic [ref=e139]: "6"
                  - generic [ref=e140]: of
                  - generic [ref=e141]: "6"
              - generic:
                - button "Upload Bouton density":
                  - img "plus"
            - generic [ref=e143]:
              - button "Synapse per connection 12 of 12" [ref=e145] [cursor=pointer]:
                - generic [ref=e146]: Synapse per connection
                - generic [ref=e148]:
                  - generic [ref=e149]: "12"
                  - generic [ref=e150]: of
                  - generic [ref=e151]: "12"
              - generic:
                - button "Upload Synapse per connection":
                  - img "plus"
            - generic [ref=e153]:
              - button "EM mesh 2739 of 2739" [ref=e155] [cursor=pointer]:
                - generic [ref=e156]: EM mesh
                - generic [ref=e158]:
                  - generic [ref=e159]: "2739"
                  - generic [ref=e160]: of
                  - generic [ref=e161]: "2739"
              - generic:
                - button "Upload EM mesh":
                  - img "plus"
            - button "Extracted intracellular e-features 135 of 135" [ref=e165] [cursor=pointer]:
              - generic [ref=e166]: Extracted intracellular e-features
              - generic [ref=e168]:
                - generic [ref=e169]: "135"
                - generic [ref=e170]: of
                - generic [ref=e171]: "135"
      - generic [ref=e173]:
        - generic [ref=e174]:
          - generic [ref=e175]:
            - button "Upload data plus" [ref=e177] [cursor=pointer]:
              - generic [ref=e178]:
                - generic [ref=e179]: Upload data
                - img "plus" [ref=e180]
            - generic [ref=e184]:
              - button "Download (select rows first)" [disabled]:
                - generic:
                  - generic:
                    - img "download"
                - generic: Download entities
          - generic [ref=e185]:
            - generic [ref=e186]:
              - button "Close search" [ref=e187] [cursor=pointer]
              - textbox "Search" [ref=e192]:
                - /placeholder: Search for entities…
            - button "Filters" [ref=e193] [cursor=pointer]
            - button "Columns" [active] [ref=e198] [cursor=pointer]
        - generic [ref=e205]:
          - grid [ref=e210]:
            - rowgroup [ref=e211]:
              - row [ref=e212]:
                - columnheader [ref=e213]:
                  - checkbox "Column with Header Selection" [ref=e214] [cursor=pointer]
            - rowgroup [ref=e215]:
              - row [ref=e216]:
                - columnheader "Visibility" [ref=e217]:
                  - group "Visibility" [ref=e219]:
                    - button "Public" [pressed] [ref=e220] [cursor=pointer]
                    - button "Private" [pressed] [ref=e225] [cursor=pointer]
                - columnheader "Name Filter Name" [ref=e231]:
                  - generic [ref=e233]:
                    - button "Name" [ref=e234] [cursor=pointer]
                    - button "Filter Name" [ref=e239] [cursor=pointer]
                - columnheader "Description" [ref=e242]:
                  - button "Description" [ref=e245]
                - columnheader "Circuit Filter Circuit" [ref=e247]:
                  - generic [ref=e249]:
                    - button "Circuit" [ref=e250] [cursor=pointer]
                    - button "Filter Circuit" [ref=e255] [cursor=pointer]
                - columnheader "Created by Filter Created by" [ref=e258]:
                  - generic [ref=e260]:
                    - button "Created by" [ref=e261] [cursor=pointer]
                    - button "Filter Created by" [ref=e266] [cursor=pointer]
                - columnheader "Registration date Filter Registration date" [ref=e269]:
                  - generic [ref=e271]:
                    - button "Registration date" [ref=e272] [cursor=pointer]
                    - button "Filter Registration date" [ref=e277] [cursor=pointer]
                - columnheader "Status" [ref=e280]:
                  - button "Status" [ref=e283]
                - columnheader "Lifecycle status Filter Lifecycle status" [ref=e285]:
                  - generic [ref=e287]:
                    - button "Lifecycle status" [ref=e288]
                    - button "Filter Lifecycle status" [ref=e290] [cursor=pointer]
            - rowgroup [ref=e293]:
              - row [ref=e294] [cursor=pointer]:
                - gridcell [ref=e295]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e296]
              - row [ref=e297] [cursor=pointer]:
                - gridcell [ref=e298]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e299]
            - rowgroup [ref=e300]:
              - row [ref=e301] [cursor=pointer]:
                - gridcell [ref=e302]:
                  - img "Public" [ref=e304]
                - gridcell "Small microcircuit simulation - empty template. 8 L5 Excitatory neurons extracted from a rat somatosensory cortex model." [ref=e309]
                - gridcell [ref=e310]:
                  - generic [ref=e311]:
                    - paragraph [ref=e312]: Design and run a simulation of 8 L5 Excitatory neurons from the rat somatosensory cortex model, extracted from the Isbister et al. 2026 eLife paper.
                    - button "Show the full description" [ref=e313]
                - gridcell [ref=e316]:
                  - link "Open nbS1-O1-sSub-pre-dim6-nCN-HEX0-L5-01 in a new tab" [ref=e317]:
                    - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/93543f74-a98c-4d83-a6be-d3668804fc14/data/view/circuit/1e1d11a4-582b-4d67-ae8c-58945fa8b346
                    - generic [ref=e318]: nbS1-O1-sSub-pre-dim6-nCN-HEX0-L5-01
                - gridcell "James Isbister" [ref=e321]
                - gridcell "Jun 22, 2026" [ref=e322]
                - gridcell [ref=e323]:
                  - button "Generated" [ref=e325]
                - gridcell "Active" [ref=e331]
              - row [ref=e333] [cursor=pointer]:
                - gridcell [ref=e334]:
                  - img "Public" [ref=e336]
                - gridcell "MS input" [ref=e341]
                - gridcell [ref=e342]:
                  - paragraph [ref=e344]: Best conditions
                - gridcell [ref=e345]:
                  - link "Open rCA1-CYLINDER-REF-1PC-8PV-01 in a new tab" [ref=e346]:
                    - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/93543f74-a98c-4d83-a6be-d3668804fc14/data/view/circuit/6ff826be-c7bf-40e3-93e3-00a3b5a59c63
                    - generic [ref=e347]: rCA1-CYLINDER-REF-1PC-8PV-01
                - gridcell "Armando Romani" [ref=e350]
                - gridcell "Mar 27, 2026" [ref=e351]
                - gridcell [ref=e352]:
                  - button "Done" [ref=e354]
                - gridcell "Active" [ref=e360]
            - rowgroup
            - rowgroup
            - rowgroup
            - rowgroup
          - generic [ref=e362]:
            - generic [ref=e363]:
              - list [ref=e364]:
                - listitem "Previous Page" [ref=e365]:
                  - button [disabled] [ref=e366]:
                    - img "left" [ref=e367]
                - listitem "1" [ref=e370] [cursor=pointer]
                - listitem "Next Page" [ref=e372]:
                  - button [disabled] [ref=e373]:
                    - img "right" [ref=e374]
              - combobox [ref=e377] [cursor=pointer]:
                - generic: 30 / page
            - generic [ref=e378]: 2 results
    - button "expand AI assistant" [ref=e381] [cursor=pointer]:
      - generic [ref=e384]: OBI Assistant
  - alert [ref=e385]
  - tooltip "Select all Reset to default Visibility Name Description Circuit Created by Registration date Status Lifecycle status Project" [ref=e388]:
    - generic [ref=e391]:
      - generic [ref=e392]:
        - generic [ref=e393] [cursor=pointer]:
          - checkbox "Select all" [checked=mixed] [ref=e395]
          - generic [ref=e397]: Select all
        - button "Reset to default" [disabled] [ref=e398]
      - separator [ref=e399]
      - generic [ref=e400]:
        - generic [ref=e401] [cursor=pointer]:
          - checkbox "Visibility" [checked] [ref=e403]
          - generic [ref=e405]: Visibility
        - generic [ref=e406] [cursor=pointer]:
          - checkbox "Name" [checked] [ref=e408]
          - generic [ref=e410]: Name
        - generic [ref=e411] [cursor=pointer]:
          - checkbox "Description" [checked] [ref=e413]
          - generic [ref=e415]: Description
        - generic [ref=e416] [cursor=pointer]:
          - checkbox "Circuit" [checked] [ref=e418]
          - generic [ref=e420]: Circuit
        - generic [ref=e421] [cursor=pointer]:
          - checkbox "Created by" [checked] [ref=e423]
          - generic [ref=e425]: Created by
        - generic [ref=e426] [cursor=pointer]:
          - checkbox "Registration date" [checked] [ref=e428]
          - generic [ref=e430]: Registration date
        - generic [ref=e431] [cursor=pointer]:
          - checkbox "Status" [checked] [ref=e433]
          - generic [ref=e435]: Status
        - generic [ref=e436] [cursor=pointer]:
          - checkbox "Lifecycle status" [checked] [ref=e438]
          - generic [ref=e440]: Lifecycle status
        - separator [ref=e441]
        - generic [ref=e442] [cursor=pointer]:
          - checkbox "Project" [ref=e444]
          - generic [ref=e446]: Project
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
  13  |   'Description',
  14  |   'Circuit',
  15  |   'Created by',
  16  |   'Registration date',
  17  |   'Status',
  18  |   'Lifecycle status',
  19  | ];
  20  | 
  21  | const SHOWN_COLUMNS = [
  22  |   'Name',
  23  |   'Description',
  24  |   'Circuit',
  25  |   'Created by',
  26  |   'Registration date',
  27  |   'Status',
  28  |   'Lifecycle status',
  29  | ];
  30  | 
  31  | const HIDDEN_COLUMNS: string[] = [];
  32  | 
  33  | const FILTERS = ['Name', 'Circuit', 'Created by', 'Registration date', 'Lifecycle status'];
  34  | 
  35  | test.use(WIDE_VIEWPORT);
  36  | 
  37  | test.describe('Small microcircuit listing', () => {
  38  |   test.beforeEach(async ({ page, workspace }) => {
  39  |     await page.goto(
  40  |       routes.dataEntity(
  41  |         workspace.labId,
  42  |         workspace.projectId,
  43  |         entitySlug(Type.SmallMicrocircuitSimulation)
  44  |       )
  45  |     );
  46  |     await expectListing(page);
  47  |   });
  48  | 
  49  |   test('See the Small microcircuit table', { tag: AUTHENTICATED }, async ({ page }) => {
  50  |     const listing = entityListing(page);
  51  | 
  52  |     for (const column of COLUMNS) {
  53  |       await expect(listing.columnHeader(column)).toBeVisible();
  54  |     }
  55  |   });
  56  | 
  57  |   test(
  58  |     'The Small microcircuit table offers no columns beyond these',
  59  |     { tag: AUTHENTICATED },
  60  |     async ({ page }) => {
  61  |       const listing = entityListing(page);
  62  | 
  63  |       await listing.columns.click();
  64  |       await expect(listing.columnsMenu).toBeVisible();
  65  | 
  66  |       for (const column of SHOWN_COLUMNS) {
  67  |         await expect(listing.columnToggle(column)).toBeChecked();
  68  |       }
  69  |       for (const column of HIDDEN_COLUMNS) {
  70  |         await expect(listing.columnToggle(column)).not.toBeChecked();
  71  |       }
  72  | 
> 73  |       await expect(listing.columnToggles).toHaveCount(toggleCount(SHOWN_COLUMNS, HIDDEN_COLUMNS));
      |                                          ^ Error: expect(locator).toHaveCount(expected) failed
  74  |     }
  75  |   );
  76  | 
  77  |   test('See the Small microcircuit results', { tag: AUTHENTICATED }, async ({ page }) => {
  78  |     const listing = entityListing(page);
  79  | 
  80  |     await expect(listing.resultCount).toBeVisible();
  81  |     await expect(listing.cells.first()).toBeVisible();
  82  |   });
  83  | 
  84  |   test('Search the Small microcircuit listing', { tag: AUTHENTICATED }, async ({ page }) => {
  85  |     const listing = entityListing(page);
  86  |     await expect(listing.cells.first()).toBeVisible();
  87  |     const before = await listing.resultCount.innerText();
  88  | 
  89  |     await listing.search.fill('zzzz-no-such-entity');
  90  |     await expect(listing.resultCount).toHaveText(/^0 results/);
  91  | 
  92  |     await listing.search.clear();
  93  |     await expect(listing.resultCount).toHaveText(before);
  94  |   });
  95  | 
  96  |   test(
  97  |     'Every Small microcircuit filter narrows the listing',
  98  |     { tag: AUTHENTICATED },
  99  |     async ({ page }) => {
  100 |       test.slow();
  101 |       await expectListing(page);
  102 | 
  103 |       for (const column of FILTERS) {
  104 |         await test.step(column, () => checkFilter(page, column));
  105 |       }
  106 |     }
  107 |   );
  108 | });
  109 | 
```