# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/ion-channel-model/browse/browse.spec.ts >> Ion channel model listing >> Add a hidden column to the Ion channel model table
- Location: scenarios/data/ion-channel-model/browse/browse.spec.ts:97:3

# Error details

```
TimeoutError: click: Timeout 30000ms exceeded.
Call log:
  - waiting for getByTestId('column-chooser-panel').or(getByRole('tooltip').filter({ hasNot: getByTestId('column-chooser-panel') })).getByTestId('column-chooser-option-Project').or(getByTestId('column-chooser-panel').or(getByRole('tooltip').filter({ hasNot: getByTestId('column-chooser-panel') })).getByRole('checkbox', { name: 'Project', exact: true }))

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e7]:
    - generic [ref=e9]:
      - generic [ref=e10]:
        - menubar "t1/e2e-51800857142-1" [ref=e13]:
          - button "CI Test User" [ref=e14] [cursor=pointer]:
            - img "UserFilled" [ref=e15]
          - button [ref=e19] [cursor=pointer]:
            - heading "t1" [level=3] [ref=e20]
          - button "e2e-51800857142-1" [ref=e23] [cursor=pointer]
          - button "toggle-workspace-panel" [ref=e24] [cursor=pointer]
        - link "Coins 2000.00" [ref=e27] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/574ac370-925f-4eb7-9aab-71c676cbc6e1/credits
          - img "Coins"
          - generic [ref=e28]: "2000.00"
      - generic [ref=e29]:
        - link "Home" [ref=e32] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/574ac370-925f-4eb7-9aab-71c676cbc6e1
          - img "Home"
        - link "Learn Learn" [ref=e35] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/574ac370-925f-4eb7-9aab-71c676cbc6e1/learn
          - generic [ref=e36]: Learn
          - img "Learn"
        - link "Data Explore" [ref=e39] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/574ac370-925f-4eb7-9aab-71c676cbc6e1/data
          - generic [ref=e40]: Data
          - img "Explore"
        - link "Workflows Workflow" [ref=e43] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/574ac370-925f-4eb7-9aab-71c676cbc6e1/workflows
          - generic [ref=e44]: Workflows
          - img "Workflow"
        - link "Notebooks Notebook" [ref=e47] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/574ac370-925f-4eb7-9aab-71c676cbc6e1/notebooks
          - generic [ref=e48]: Notebooks
          - img "Notebook"
        - link "Reports" [ref=e51] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/574ac370-925f-4eb7-9aab-71c676cbc6e1/reports
        - generic [ref=e54]:
          - generic [ref=e55] [cursor=pointer]:
            - img "Feedback star"
          - generic [ref=e56]: Feedback
    - generic [ref=e58]:
      - tablist [ref=e62]:
        - tab "Public" [selected] [ref=e63] [cursor=pointer]
        - tab "Project" [ref=e65] [cursor=pointer]
      - generic [ref=e67]:
        - generic [ref=e70]:
          - combobox [ref=e76] [cursor=pointer]:
            - generic [ref=e77]:
              - generic [ref=e78]: Species
              - generic [ref=e79]: All
          - generic [ref=e82]:
            - tablist [ref=e85]:
              - tab "Experimental" [selected] [ref=e86] [cursor=pointer]
              - tab "Model" [ref=e87] [cursor=pointer]
              - tab "Simulations" [ref=e88] [cursor=pointer]
            - generic [ref=e89]:
              - button "Morphology 6225 of 6225" [ref=e93] [cursor=pointer]:
                - generic [ref=e94]: Morphology
                - generic [ref=e96]:
                  - generic [ref=e97]: "6225"
                  - generic [ref=e98]: of
                  - generic [ref=e99]: "6225"
              - button "Single cell electrophysiology 2674 of 2674" [ref=e103] [cursor=pointer]:
                - generic [ref=e104]: Single cell electrophysiology
                - generic [ref=e106]:
                  - generic [ref=e107]: "2674"
                  - generic [ref=e108]: of
                  - generic [ref=e109]: "2674"
              - button "Ion channel electrophysiology 33198 of 33198" [ref=e113] [cursor=pointer]:
                - generic [ref=e114]: Ion channel electrophysiology
                - generic [ref=e116]:
                  - generic [ref=e117]: "33198"
                  - generic [ref=e118]: of
                  - generic [ref=e119]: "33198"
              - button "Neuron density 62 of 62" [ref=e123] [cursor=pointer]:
                - generic [ref=e124]: Neuron density
                - generic [ref=e126]:
                  - generic [ref=e127]: "62"
                  - generic [ref=e128]: of
                  - generic [ref=e129]: "62"
              - button "Bouton density 6 of 6" [ref=e133] [cursor=pointer]:
                - generic [ref=e134]: Bouton density
                - generic [ref=e136]:
                  - generic [ref=e137]: "6"
                  - generic [ref=e138]: of
                  - generic [ref=e139]: "6"
              - button "Synapse per connection 12 of 12" [ref=e143] [cursor=pointer]:
                - generic [ref=e144]: Synapse per connection
                - generic [ref=e146]:
                  - generic [ref=e147]: "12"
                  - generic [ref=e148]: of
                  - generic [ref=e149]: "12"
              - button "EM mesh 2739 of 2739" [ref=e153] [cursor=pointer]:
                - generic [ref=e154]: EM mesh
                - generic [ref=e156]:
                  - generic [ref=e157]: "2739"
                  - generic [ref=e158]: of
                  - generic [ref=e159]: "2739"
              - button "Extracted intracellular e-features 135 of 135" [ref=e163] [cursor=pointer]:
                - generic [ref=e164]: Extracted intracellular e-features
                - generic [ref=e166]:
                  - generic [ref=e167]: "135"
                  - generic [ref=e168]: of
                  - generic [ref=e169]: "135"
        - generic [ref=e171]:
          - generic [ref=e173]:
            - generic [ref=e174]:
              - button "Close search" [ref=e175] [cursor=pointer]
              - textbox "Search" [ref=e180]:
                - /placeholder: Search for entities…
            - button "Filters" [ref=e181] [cursor=pointer]
            - button "Columns" [ref=e186] [cursor=pointer]
          - generic [ref=e193]:
            - generic [ref=e194]: No entities to show
            - grid [ref=e195]:
              - rowgroup [ref=e196]:
                - row [ref=e197]:
                  - columnheader "Column with Header Selection" [ref=e198]:
                    - checkbox "Column with Header Selection" [ref=e199] [cursor=pointer]
              - rowgroup [ref=e200]:
                - row [ref=e201]:
                  - columnheader "Preview" [ref=e202]:
                    - button "Preview" [ref=e205]
                  - columnheader "Name Filter Name" [ref=e207]:
                    - generic [ref=e209]:
                      - button "Name" [ref=e210] [cursor=pointer]
                      - button "Filter Name" [ref=e215] [cursor=pointer]
              - rowgroup [ref=e218]:
                - row [ref=e219] [cursor=pointer]:
                  - gridcell [ref=e220]:
                    - checkbox "Press Space to toggle row selection (unchecked)" [ref=e221]
                - row [ref=e222] [cursor=pointer]:
                  - gridcell [ref=e223]:
                    - checkbox "Press Space to toggle row selection (unchecked)" [ref=e224]
                - row [ref=e225] [cursor=pointer]:
                  - gridcell [ref=e226]:
                    - checkbox "Press Space to toggle row selection (unchecked)" [ref=e227]
                - row [ref=e228] [cursor=pointer]:
                  - gridcell [ref=e229]:
                    - checkbox "Press Space to toggle row selection (unchecked)" [ref=e230]
                - row [ref=e231] [cursor=pointer]:
                  - gridcell [ref=e232]:
                    - checkbox "Press Space to toggle row selection (unchecked)" [ref=e233]
                - row [ref=e234] [cursor=pointer]:
                  - gridcell [ref=e235]:
                    - checkbox "Press Space to toggle row selection (unchecked)" [ref=e236]
                - row [ref=e237] [cursor=pointer]:
                  - gridcell [ref=e238]:
                    - checkbox "Press Space to toggle row selection (unchecked)" [ref=e239]
                - row [ref=e240] [cursor=pointer]:
                  - gridcell [ref=e241]:
                    - checkbox "Press Space to toggle row selection (unchecked)" [ref=e242]
                - row [ref=e243] [cursor=pointer]:
                  - gridcell [ref=e244]:
                    - checkbox "Press Space to toggle row selection (unchecked)" [ref=e245]
                - row [ref=e246] [cursor=pointer]:
                  - gridcell [ref=e247]:
                    - checkbox "Press Space to toggle row selection (unchecked)" [ref=e248]
                - row [ref=e249] [cursor=pointer]:
                  - gridcell [ref=e250]:
                    - checkbox "Press Space to toggle row selection (unchecked)" [ref=e251]
              - rowgroup [ref=e252]:
                - row [ref=e253] [cursor=pointer]:
                  - gridcell [ref=e254]:
                    - img "Kv3.2" [ref=e256]
                  - gridcell "Kv3.2" [ref=e257]
                - row [ref=e258] [cursor=pointer]:
                  - gridcell [ref=e259]:
                    - img "HCN3" [ref=e261]
                  - gridcell "HCN3" [ref=e262]
                - row [ref=e263] [cursor=pointer]:
                  - gridcell [ref=e264]:
                    - img "HCN2" [ref=e266]
                  - gridcell "HCN2" [ref=e267]
                - row [ref=e268] [cursor=pointer]:
                  - gridcell [ref=e269]:
                    - img "Kv1.3" [ref=e271]
                  - gridcell "Kv1.3" [ref=e272]
                - row [ref=e273] [cursor=pointer]:
                  - gridcell [ref=e274]:
                    - img "HCN4" [ref=e276]
                  - gridcell "HCN4" [ref=e277]
                - row [ref=e278] [cursor=pointer]:
                  - gridcell [ref=e279]:
                    - img "Km3" [ref=e281]
                  - gridcell "Km3" [ref=e282]
                - row [ref=e283] [cursor=pointer]:
                  - gridcell [ref=e284]:
                    - img "Km2" [ref=e286]
                  - gridcell "Km2" [ref=e287]
                - row [ref=e288] [cursor=pointer]:
                  - gridcell "No data No thumbnail available" [ref=e289]:
                    - generic [ref=e291]:
                      - img "No data" [ref=e293]
                      - generic [ref=e299]: No thumbnail available
                  - gridcell "Ih" [ref=e300]
                - row [ref=e301] [cursor=pointer]:
                  - gridcell "No data No thumbnail available" [ref=e302]:
                    - generic [ref=e304]:
                      - img "No data" [ref=e306]
                      - generic [ref=e312]: No thumbnail available
                  - gridcell "Kv3.4" [ref=e313]
                - row [ref=e314] [cursor=pointer]:
                  - gridcell "No data No thumbnail available" [ref=e315]:
                    - generic [ref=e317]:
                      - img "No data" [ref=e319]
                      - generic [ref=e325]: No thumbnail available
                  - gridcell "Km1" [ref=e326]
                - row [ref=e327] [cursor=pointer]:
                  - gridcell "No data No thumbnail available" [ref=e328]:
                    - generic [ref=e330]:
                      - img "No data" [ref=e332]
                      - generic [ref=e338]: No thumbnail available
                  - gridcell "Generic Ca" [ref=e339]
              - rowgroup
              - rowgroup
              - rowgroup
              - rowgroup
          - generic [ref=e343]:
            - generic [ref=e344]:
              - list [ref=e345]:
                - listitem "Previous Page" [ref=e346]:
                  - button [disabled] [ref=e347]:
                    - img "left" [ref=e348]
                - listitem "1" [ref=e351] [cursor=pointer]
                - listitem "2" [ref=e353] [cursor=pointer]
                - listitem "3" [ref=e355] [cursor=pointer]
                - listitem "4" [ref=e357] [cursor=pointer]
                - listitem "5" [ref=e359] [cursor=pointer]
                - listitem "6" [ref=e361] [cursor=pointer]
                - listitem "Next Page" [ref=e363] [cursor=pointer]:
                  - button [ref=e364]:
                    - img "right" [ref=e365]
              - combobox [ref=e368] [cursor=pointer]:
                - generic: 30 / page
            - generic [ref=e369]: 176 results
    - button "expand AI assistant" [ref=e372] [cursor=pointer]:
      - generic [ref=e375]: OBI Assistant
  - alert [ref=e376]
  - tooltip "Select all Reset to default Preview Name Brain region Species Temperature Temperature dependent LJP corrected Registration date Lifecycle status NMODL suffix Conductance name Max permeability name Stochastic Strain Subject name Contributors" [ref=e379]:
    - generic [ref=e382]:
      - generic [ref=e383]:
        - generic [ref=e384] [cursor=pointer]:
          - checkbox "Select all" [checked=mixed] [ref=e386]
          - generic [ref=e388]: Select all
        - button "Reset to default" [ref=e389] [cursor=pointer]
      - separator [ref=e390]
      - generic [ref=e391]:
        - generic [ref=e392] [cursor=pointer]:
          - checkbox "Preview" [checked] [ref=e394]
          - generic [ref=e396]: Preview
        - generic [ref=e397] [cursor=pointer]:
          - checkbox "Name" [checked] [ref=e399]
          - generic [ref=e401]: Name
        - generic [ref=e402] [cursor=pointer]:
          - checkbox "Brain region" [ref=e404]
          - generic [ref=e406]: Brain region
        - generic [ref=e407] [cursor=pointer]:
          - checkbox "Species" [ref=e409]
          - generic [ref=e411]: Species
        - generic [ref=e412] [cursor=pointer]:
          - checkbox "Temperature" [ref=e414]
          - generic [ref=e416]: Temperature
        - generic [ref=e417] [cursor=pointer]:
          - checkbox "Temperature dependent" [ref=e419]
          - generic [ref=e421]: Temperature dependent
        - generic [ref=e422] [cursor=pointer]:
          - checkbox "LJP corrected" [ref=e424]
          - generic [ref=e426]: LJP corrected
        - generic [ref=e427] [cursor=pointer]:
          - checkbox "Registration date" [ref=e429]
          - generic [ref=e431]: Registration date
        - generic [ref=e432] [cursor=pointer]:
          - checkbox "Lifecycle status" [active] [ref=e434]
          - generic [ref=e436]: Lifecycle status
        - separator [ref=e437]
        - generic [ref=e438] [cursor=pointer]:
          - checkbox "NMODL suffix" [ref=e440]
          - generic [ref=e442]: NMODL suffix
        - generic [ref=e443] [cursor=pointer]:
          - checkbox "Conductance name" [ref=e445]
          - generic [ref=e447]: Conductance name
        - generic [ref=e448] [cursor=pointer]:
          - checkbox "Max permeability name" [ref=e450]
          - generic [ref=e452]: Max permeability name
        - generic [ref=e453] [cursor=pointer]:
          - checkbox "Stochastic" [ref=e455]
          - generic [ref=e457]: Stochastic
        - generic [ref=e458] [cursor=pointer]:
          - checkbox "Strain" [ref=e460]
          - generic [ref=e462]: Strain
        - generic [ref=e463] [cursor=pointer]:
          - checkbox "Subject name" [ref=e465]
          - generic [ref=e467]: Subject name
        - generic [ref=e468] [cursor=pointer]:
          - checkbox "Contributors" [ref=e470]
          - generic [ref=e472]: Contributors
```

# Test source

```ts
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
  87  |         await expect(listing.columnToggle(column)).toBeChecked();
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
> 115 |         await toggle.click();
      |                      ^ TimeoutError: click: Timeout 30000ms exceeded.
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