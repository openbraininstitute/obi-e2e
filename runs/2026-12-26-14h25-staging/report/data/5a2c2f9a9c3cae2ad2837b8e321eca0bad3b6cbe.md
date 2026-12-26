# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/synthesized-cell-morphology/browse/browse.spec.ts >> Synthesized morphology listing >> Add a hidden column to the Synthesized morphology table
- Location: scenarios/data/synthesized-cell-morphology/browse/browse.spec.ts:98:3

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
        - menubar "t1/e2e-51958104052-1" [ref=e13]:
          - button "CI Test User" [ref=e14] [cursor=pointer]:
            - img "UserFilled" [ref=e15]
          - button [ref=e19] [cursor=pointer]:
            - heading "t1" [level=3] [ref=e20]
          - button "e2e-51958104052-1" [ref=e23] [cursor=pointer]
          - button "toggle-workspace-panel" [ref=e24] [cursor=pointer]
        - link "Coins 2000.00" [ref=e27] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/credits
          - img "Coins"
          - generic [ref=e28]: "2000.00"
      - generic [ref=e29]:
        - link "Home" [ref=e32] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45
          - img "Home"
        - link "Learn Learn" [ref=e35] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/learn
          - generic [ref=e36]: Learn
          - img "Learn"
        - link "Data Explore" [ref=e39] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/data
          - generic [ref=e40]: Data
          - img "Explore"
        - link "Workflows Workflow" [ref=e43] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/workflows
          - generic [ref=e44]: Workflows
          - img "Workflow"
        - link "Notebooks Notebook" [ref=e47] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/notebooks
          - generic [ref=e48]: Notebooks
          - img "Notebook"
        - link "Reports" [ref=e51] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/reports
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
                  - img "dend-Fluo41_right_axon-tkb061101a2_ch6_cc2_h_zk_60x_1_-_Scale_x1.000_y0.975_z1.000_-_Clone_0" [ref=e256]
                - gridcell "Primary somatosensory area, hindlimb representation, layer 6" [ref=e257]
              - row [ref=e258] [cursor=pointer]:
                - gridcell [ref=e259]:
                  - img "dend-Fluo41_right_axon-rat_20160316_E1_LH1_cell1_-_Scale_x1.000_y0.950_z1.000_-_Clone_1" [ref=e261]
                - gridcell "Primary somatosensory area, hindlimb representation, layer 6" [ref=e262]
              - row [ref=e263] [cursor=pointer]:
                - gridcell [ref=e264]:
                  - img "dend-Fluo41_right_axon-rat_20160315_E2_LH3_cell1_-_Scale_x1.000_y1.050_z1.000" [ref=e266]
                - gridcell "Primary somatosensory area, hindlimb representation, layer 6" [ref=e267]
              - row [ref=e268] [cursor=pointer]:
                - gridcell [ref=e269]:
                  - img "dend-Fluo41_left_axon-tkb061020a1_ch7_cc2_b_yw_60x_1_-_Scale_x1.000_y0.975_z1.000_-_Clone_0" [ref=e271]
                - gridcell "Primary somatosensory area, hindlimb representation, layer 6" [ref=e272]
              - row [ref=e273] [cursor=pointer]:
                - gridcell [ref=e274]:
                  - img "dend-C300997A-P3_axon-rat_20160908_E3_LH2_cell2_-_Scale_x1.000_y1.050_z1.000" [ref=e276]
                - gridcell "Primary somatosensory area, hindlimb representation, layer 2/3" [ref=e277]
              - row [ref=e278] [cursor=pointer]:
                - gridcell [ref=e279]:
                  - img "vd130423_idC_-_Scale_x1.000_y1.050_z1.000_-_Clone_0" [ref=e281]
                - gridcell "Primary somatosensory area, hindlimb representation, layer 5" [ref=e282]
              - row [ref=e283] [cursor=pointer]:
                - gridcell [ref=e284]:
                  - img "vd130423_idB_-_Scale_x1.000_y1.050_z1.000_-_Clone_0" [ref=e286]
                - gridcell "Primary somatosensory area, hindlimb representation, layer 5" [ref=e287]
              - row [ref=e288] [cursor=pointer]:
                - gridcell "No data No thumbnail available" [ref=e289]:
                  - generic [ref=e291]:
                    - img "No data" [ref=e293]
                    - generic [ref=e299]: No thumbnail available
                - gridcell "Primary somatosensory area, hindlimb representation, layer 5" [ref=e300]
              - row [ref=e301] [cursor=pointer]:
                - gridcell "No data No thumbnail available" [ref=e302]:
                  - generic [ref=e304]:
                    - img "No data" [ref=e306]
                    - generic [ref=e312]: No thumbnail available
                - gridcell "Primary somatosensory area, hindlimb representation, layer 5" [ref=e313]
              - row [ref=e314] [cursor=pointer]:
                - gridcell "No data No thumbnail available" [ref=e315]:
                  - generic [ref=e317]:
                    - img "No data" [ref=e319]
                    - generic [ref=e325]: No thumbnail available
                - gridcell "Primary somatosensory area, hindlimb representation, layer 5" [ref=e326]
              - row [ref=e327] [cursor=pointer]:
                - gridcell "No data No thumbnail available" [ref=e328]:
                  - generic [ref=e330]:
                    - img "No data" [ref=e332]
                    - generic [ref=e338]: No thumbnail available
                - gridcell "Primary somatosensory area, hindlimb representation, layer 5" [ref=e339]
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
                - listitem "3903" [ref=e368] [cursor=pointer]
                - listitem "Next Page" [ref=e370] [cursor=pointer]:
                  - button [ref=e371]:
                    - img "right" [ref=e372]
              - combobox [ref=e375] [cursor=pointer]:
                - generic: 30 / page
            - generic [ref=e376]: 117,080 results
    - button "expand AI assistant" [ref=e379] [cursor=pointer]:
      - generic [ref=e382]: OBI Assistant
  - alert [ref=e383]
  - tooltip "Select all Reset to default Preview Brain region Species M-type Name Contributors Registration date Lifecycle status Generation type Protocol design Protocol name Protocol document Strain Subject name Segmented spines" [ref=e386]:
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
          - checkbox "M-type" [ref=e416]
          - generic [ref=e418]: M-type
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
          - checkbox "Generation type" [ref=e442]
          - generic [ref=e444]: Generation type
        - generic [ref=e445] [cursor=pointer]:
          - checkbox "Protocol design" [ref=e447]
          - generic [ref=e449]: Protocol design
        - generic [ref=e450] [cursor=pointer]:
          - checkbox "Protocol name" [ref=e452]
          - generic [ref=e454]: Protocol name
        - generic [ref=e455] [cursor=pointer]:
          - checkbox "Protocol document" [ref=e457]
          - generic [ref=e459]: Protocol document
        - generic [ref=e460] [cursor=pointer]:
          - checkbox "Strain" [ref=e462]
          - generic [ref=e464]: Strain
        - generic [ref=e465] [cursor=pointer]:
          - checkbox "Subject name" [ref=e467]
          - generic [ref=e469]: Subject name
        - generic [ref=e470] [cursor=pointer]:
          - checkbox "Segmented spines" [ref=e472]
          - generic [ref=e474]: Segmented spines
```

# Test source

```ts
  16  |   'M-type',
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
  28  |   'M-type',
  29  |   'Name',
  30  |   'Contributors',
  31  |   'Registration date',
  32  |   'Lifecycle status',
  33  | ];
  34  | 
  35  | const HIDDEN_COLUMNS: string[] = [
  36  |   'Project',
  37  |   'Generation type',
  38  |   'Protocol design',
  39  |   'Protocol name',
  40  |   'Protocol document',
  41  |   'Strain',
  42  |   'Subject name',
  43  |   'Segmented spines',
  44  | ];
  45  | 
  46  | const FILTERS = [
  47  |   'Brain region',
  48  |   'Species',
  49  |   'M-type',
  50  |   'Name',
  51  |   'Contributors',
  52  |   'Registration date',
  53  |   'Lifecycle status',
  54  | ];
  55  | 
  56  | test.use(WIDE_VIEWPORT);
  57  | 
  58  | test.describe('Synthesized morphology listing', () => {
  59  |   test.beforeEach(async ({ page, workspace }) => {
  60  |     await page.goto(
  61  |       routes.dataEntity(
  62  |         workspace.labId,
  63  |         workspace.projectId,
  64  |         entitySlug(Type.SynthesizedCellMorphology)
  65  |       )
  66  |     );
  67  |     await expectListing(page);
  68  |   });
  69  | 
  70  |   test('See the Synthesized morphology table', { tag: AUTHENTICATED }, async ({ page }) => {
  71  |     const listing = entityListing(page);
  72  | 
  73  |     for (const column of COLUMNS) {
  74  |       await expect(listing.columnHeader(column)).toBeVisible();
  75  |     }
  76  |   });
  77  | 
  78  |   test(
  79  |     'The Synthesized morphology table offers no columns beyond these',
  80  |     { tag: AUTHENTICATED },
  81  |     async ({ page }) => {
  82  |       const listing = entityListing(page);
  83  | 
  84  |       await listing.columns.click();
  85  |       await expect(listing.columnsMenu).toBeVisible();
  86  | 
  87  |       for (const column of SHOWN_COLUMNS) {
  88  |         await expect(listing.columnToggle(column)).toBeChecked();
  89  |       }
  90  |       for (const column of HIDDEN_COLUMNS) {
  91  |         await expect(listing.columnToggle(column)).not.toBeChecked();
  92  |       }
  93  | 
  94  |       await expect(listing.columnToggles).toHaveCount(toggleCount(SHOWN_COLUMNS, HIDDEN_COLUMNS));
  95  |     }
  96  |   );
  97  | 
  98  |   test(
  99  |     'Add a hidden column to the Synthesized morphology table',
  100 |     { tag: AUTHENTICATED },
  101 |     async ({ page }) => {
  102 |       const listing = entityListing(page);
  103 | 
  104 |       await listing.columns.click();
  105 |       await expect(listing.columnsMenu).toBeVisible();
  106 | 
  107 |       // Visibility (core-web-app #1998) and the two columns this test always kept stay on.
  108 | 
  109 |       for (const column of SHOWN_COLUMNS.slice(3)) {
  110 |         await listing.columnToggle(column).click();
  111 |       }
  112 | 
  113 |       for (const column of HIDDEN_COLUMNS) {
  114 |         const toggle = listing.columnToggle(column);
  115 | 
> 116 |         await toggle.click();
      |                      ^ TimeoutError: click: Timeout 30000ms exceeded.
  117 |         await expect(toggle).toBeChecked();
  118 |         await expect(listing.columnHeader(column)).toBeVisible();
  119 | 
  120 |         await toggle.click();
  121 |         await expect(toggle).not.toBeChecked();
  122 |       }
  123 |     }
  124 |   );
  125 | 
  126 |   test('See the Synthesized morphology results', { tag: AUTHENTICATED }, async ({ page }) => {
  127 |     const listing = entityListing(page);
  128 | 
  129 |     await expect(listing.resultCount).toBeVisible();
  130 |     await expect(listing.cells.first()).toBeVisible();
  131 |   });
  132 | 
  133 |   test('Search the Synthesized morphology listing', { tag: AUTHENTICATED }, async ({ page }) => {
  134 |     const listing = entityListing(page);
  135 |     await expect(listing.cells.first()).toBeVisible();
  136 |     const before = await listing.resultCount.innerText();
  137 | 
  138 |     await listing.search.fill('zzzz-no-such-entity');
  139 |     await expect(listing.resultCount).toHaveText(/^0 results/);
  140 | 
  141 |     await listing.search.clear();
  142 |     await expect(listing.resultCount).toHaveText(before);
  143 |   });
  144 | 
  145 |   test(
  146 |     'Every Synthesized morphology filter narrows the listing',
  147 |     { tag: AUTHENTICATED },
  148 |     async ({ page }) => {
  149 |       test.slow();
  150 |       await expectListing(page);
  151 | 
  152 |       for (const column of FILTERS) {
  153 |         await test.step(column, () => checkFilter(page, column));
  154 |       }
  155 |     }
  156 |   );
  157 | 
  158 |   test(
  159 |     'Page through the Synthesized morphology listing',
  160 |     { tag: AUTHENTICATED },
  161 |     async ({ page }) => {
  162 |       await checkPagination(page);
  163 |     }
  164 |   );
  165 | });
  166 | 
```