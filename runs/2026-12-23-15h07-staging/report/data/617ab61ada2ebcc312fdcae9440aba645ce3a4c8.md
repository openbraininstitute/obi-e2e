# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/electrical-cell-recording/browse/browse.spec.ts >> Single cell electrophysiology listing >> Add a hidden column to the Single cell electrophysiology table
- Location: scenarios/data/electrical-cell-recording/browse/browse.spec.ts:95:3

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
        - menubar "t1/e2e-51359384536-1" [ref=e13]:
          - button "CI Test User" [ref=e14] [cursor=pointer]:
            - img "UserFilled" [ref=e15]
          - button [ref=e19] [cursor=pointer]:
            - heading "t1" [level=3] [ref=e20]
          - button "e2e-51359384536-1" [ref=e23] [cursor=pointer]
          - button "toggle-workspace-panel" [ref=e24] [cursor=pointer]
        - link "Coins 2000.00" [ref=e27] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c5f9169d-fd87-47eb-a392-38268fc78ac9/credits
          - img "Coins"
          - generic [ref=e28]: "2000.00"
      - generic [ref=e29]:
        - link "Home" [ref=e32] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c5f9169d-fd87-47eb-a392-38268fc78ac9
          - img "Home"
        - link "Learn Learn" [ref=e35] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c5f9169d-fd87-47eb-a392-38268fc78ac9/learn
          - generic [ref=e36]: Learn
          - img "Learn"
        - link "Data Explore" [ref=e39] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c5f9169d-fd87-47eb-a392-38268fc78ac9/data
          - generic [ref=e40]: Data
          - img "Explore"
        - link "Workflows Workflow" [ref=e43] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c5f9169d-fd87-47eb-a392-38268fc78ac9/workflows
          - generic [ref=e44]: Workflows
          - img "Workflow"
        - link "Notebooks Notebook" [ref=e47] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c5f9169d-fd87-47eb-a392-38268fc78ac9/notebooks
          - generic [ref=e48]: Notebooks
          - img "Notebook"
        - link "Reports" [ref=e51] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c5f9169d-fd87-47eb-a392-38268fc78ac9/reports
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
                  - columnheader "Brain region Filter Brain region" [ref=e207]:
                    - generic [ref=e209]:
                      - button "Brain region" [ref=e210] [cursor=pointer]
                      - button "Filter Brain region" [ref=e215] [cursor=pointer]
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
                    - img "CR170316Human_A_2" [ref=e256]
                  - gridcell "Temporal lobe" [ref=e257]
                - row [ref=e258] [cursor=pointer]:
                  - gridcell [ref=e259]:
                    - img "AK170607003_A_2" [ref=e261]
                  - gridcell "Temporal lobe" [ref=e262]
                - row [ref=e263] [cursor=pointer]:
                  - gridcell [ref=e264]:
                    - img "AK170316003_B_3" [ref=e266]
                  - gridcell "Temporal lobe" [ref=e267]
                - row [ref=e268] [cursor=pointer]:
                  - gridcell [ref=e269]:
                    - img "JY_160324_A_1_human" [ref=e271]
                  - gridcell "Temporal lobe" [ref=e272]
                - row [ref=e273] [cursor=pointer]:
                  - gridcell [ref=e274]:
                    - img "JY_160324_A_3_human" [ref=e276]
                  - gridcell "Temporal lobe" [ref=e277]
                - row [ref=e278] [cursor=pointer]:
                  - gridcell [ref=e279]:
                    - img "JY_160324_A_4_human" [ref=e281]
                  - gridcell "Temporal lobe" [ref=e282]
                - row [ref=e283] [cursor=pointer]:
                  - gridcell [ref=e284]:
                    - img "JY_160324_A_2_human" [ref=e286]
                  - gridcell "Temporal lobe" [ref=e287]
                - row [ref=e288] [cursor=pointer]:
                  - gridcell "No data No thumbnail available" [ref=e289]:
                    - generic [ref=e291]:
                      - img "No data" [ref=e293]
                      - generic [ref=e299]: No thumbnail available
                  - gridcell "Temporal lobe" [ref=e300]
                - row [ref=e301] [cursor=pointer]:
                  - gridcell "No data No thumbnail available" [ref=e302]:
                    - generic [ref=e304]:
                      - img "No data" [ref=e306]
                      - generic [ref=e312]: No thumbnail available
                  - gridcell "Temporal lobe" [ref=e313]
                - row [ref=e314] [cursor=pointer]:
                  - gridcell "No data No thumbnail available" [ref=e315]:
                    - generic [ref=e317]:
                      - img "No data" [ref=e319]
                      - generic [ref=e325]: No thumbnail available
                  - gridcell "Temporal lobe" [ref=e326]
                - row [ref=e327] [cursor=pointer]:
                  - gridcell "No data No thumbnail available" [ref=e328]:
                    - generic [ref=e330]:
                      - img "No data" [ref=e332]
                      - generic [ref=e338]: No thumbnail available
                  - gridcell "Temporal lobe" [ref=e339]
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
                - listitem "Next 5 Pages" [ref=e361] [cursor=pointer]:
                  - generic [ref=e363]:
                    - img "double-right" [ref=e364]
                    - generic [ref=e367]: •••
                - listitem "90" [ref=e368] [cursor=pointer]
                - listitem "Next Page" [ref=e370] [cursor=pointer]:
                  - button [ref=e371]:
                    - img "right" [ref=e372]
              - combobox [ref=e375] [cursor=pointer]:
                - generic: 30 / page
            - generic [ref=e376]: 2,674 results
    - button "expand AI assistant" [ref=e379] [cursor=pointer]:
      - generic [ref=e382]: OBI Assistant
  - alert [ref=e383]
  - tooltip "Select all Reset to default Preview Brain region Species E-type Name Contributors Registration date Lifecycle status Recording type Recording origin Strain Subject name" [ref=e386]:
    - generic [ref=e389]:
      - generic [ref=e390]:
        - generic [ref=e391] [cursor=pointer]:
          - checkbox "Select all" [checked=mixed] [ref=e393]
          - generic [ref=e395]: Select all
        - button "Reset to default" [ref=e396] [cursor=pointer]
      - separator [ref=e397]
      - generic [ref=e398]:
        - generic [ref=e399] [cursor=pointer]:
          - checkbox "Preview" [checked] [ref=e401]
          - generic [ref=e403]: Preview
        - generic [ref=e404] [cursor=pointer]:
          - checkbox "Brain region" [checked] [ref=e406]
          - generic [ref=e408]: Brain region
        - generic [ref=e409] [cursor=pointer]:
          - checkbox "Species" [ref=e411]
          - generic [ref=e413]: Species
        - generic [ref=e414] [cursor=pointer]:
          - checkbox "E-type" [ref=e416]
          - generic [ref=e418]: E-type
        - generic [ref=e419] [cursor=pointer]:
          - checkbox "Name" [ref=e421]
          - generic [ref=e423]: Name
        - generic [ref=e424] [cursor=pointer]:
          - checkbox "Contributors" [ref=e426]
          - generic [ref=e428]: Contributors
        - generic [ref=e429] [cursor=pointer]:
          - checkbox "Registration date" [ref=e431]
          - generic [ref=e433]: Registration date
        - generic [ref=e434] [cursor=pointer]:
          - checkbox "Lifecycle status" [active] [ref=e436]
          - generic [ref=e438]: Lifecycle status
        - separator [ref=e439]
        - generic [ref=e440] [cursor=pointer]:
          - checkbox "Recording type" [ref=e442]
          - generic [ref=e444]: Recording type
        - generic [ref=e445] [cursor=pointer]:
          - checkbox "Recording origin" [ref=e447]
          - generic [ref=e449]: Recording origin
        - generic [ref=e450] [cursor=pointer]:
          - checkbox "Strain" [ref=e452]
          - generic [ref=e454]: Strain
        - generic [ref=e455] [cursor=pointer]:
          - checkbox "Subject name" [ref=e457]
          - generic [ref=e459]: Subject name
```

# Test source

```ts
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
  85  |         await expect(listing.columnToggle(column)).toBeChecked();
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
> 113 |         await toggle.click();
      |                      ^ TimeoutError: click: Timeout 30000ms exceeded.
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