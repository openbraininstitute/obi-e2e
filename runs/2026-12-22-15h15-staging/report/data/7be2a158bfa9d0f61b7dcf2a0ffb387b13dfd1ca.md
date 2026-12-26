# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/single-neuron-synaptome/browse/browse.spec.ts >> Synaptome (legacy) listing >> Add a hidden column to the Synaptome (legacy) table
- Location: scenarios/data/single-neuron-synaptome/browse/browse.spec.ts:93:3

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
        - menubar "t1/e2e-51087764521-1" [ref=e13]:
          - button "CI Test User" [ref=e14] [cursor=pointer]:
            - img "UserFilled" [ref=e15]
          - button [ref=e19] [cursor=pointer]:
            - heading "t1" [level=3] [ref=e20]
          - button "e2e-51087764521-1" [ref=e23] [cursor=pointer]
          - button "toggle-workspace-panel" [ref=e24] [cursor=pointer]
        - link "Coins 2000.00" [ref=e27] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/credits
          - img "Coins"
          - generic [ref=e28]: "2000.00"
      - generic [ref=e29]:
        - link "Home" [ref=e32] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad
          - img "Home"
        - link "Learn Learn" [ref=e35] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/learn
          - generic [ref=e36]: Learn
          - img "Learn"
        - link "Data Explore" [ref=e39] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/data
          - generic [ref=e40]: Data
          - img "Explore"
        - link "Workflows Workflow" [ref=e43] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/workflows
          - generic [ref=e44]: Workflows
          - img "Workflow"
        - link "Notebooks Notebook" [ref=e47] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/notebooks
          - generic [ref=e48]: Notebooks
          - img "Notebook"
        - link "Reports" [ref=e51] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/reports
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
                  - columnheader "Name Filter Name" [ref=e198]:
                    - generic [ref=e200]:
                      - button "Name" [ref=e201] [cursor=pointer]
                      - button "Filter Name" [ref=e206] [cursor=pointer]
                  - columnheader "Description" [ref=e209]:
                    - button "Description" [ref=e212]
              - rowgroup [ref=e214]:
                - row [ref=e215] [cursor=pointer]:
                  - gridcell "Syn_SSCx_cADpyr_2" [ref=e216]
                  - gridcell [ref=e217]:
                    - paragraph [ref=e219]: Syanptome for primary somatosensory cortex based cADpyr canonical me-model.
                - row [ref=e220] [cursor=pointer]:
                  - gridcell "Syn_olfactorybulb_MC_1" [ref=e221]
                  - gridcell [ref=e222]:
                    - paragraph [ref=e224]: Syanptome for olfactory bulb MEM__MC0000__cNAC_MOBmi_MC
                - row [ref=e225] [cursor=pointer]:
                  - gridcell "Syn_straitum_MSN1" [ref=e226]
                  - gridcell [ref=e227]:
                    - generic [ref=e228]:
                      - paragraph [ref=e229]: "Syanptome for straritum caudoputamen MSN neuron me-model: MEM__21-6-DE-cor-rep-ax-res3-var0__dAD_ltb_dSTR_CP_MSN1"
                      - button "Show the full description" [ref=e230]
                - row [ref=e233] [cursor=pointer]:
                  - gridcell "Syn_mouse_hipp_pyr_1" [ref=e234]
                  - gridcell [ref=e235]:
                    - generic [ref=e236]:
                      - paragraph [ref=e237]: "Syanptome for the mouse hipppocampus pyramidal neuron me-model: MEM__mpg150223_B1_idB__cADpyr_SP_PC__seed_6"
                      - button "Show the full description" [ref=e238]
                - row [ref=e241] [cursor=pointer]:
                  - gridcell "Syn_rat_hipp_int_2" [ref=e242]
                  - gridcell [ref=e243]:
                    - paragraph [ref=e245]: "Synaptome for the rat hipppmcapus interneuron me-model: MEM__971114B__bAC_SO_Tri"
                - row [ref=e246] [cursor=pointer]:
                  - gridcell "Syn_rat_hipp_int_1" [ref=e247]
                  - gridcell [ref=e248]:
                    - paragraph [ref=e250]: "Synaptome for rat hippocampus PV cell me-model: MEM__060314AM2__bAC_SP_PVBC"
                - row [ref=e251] [cursor=pointer]:
                  - gridcell "Syn_rat_hipp_pyr_2" [ref=e252]
                  - gridcell [ref=e253]:
                    - generic [ref=e254]:
                      - paragraph [ref=e255]: Syanptome for the rat hippocampus pyramidal neuron me-model MEM__oh140807_A0_idB__cACpyr_SP_PC
                      - button "Show the full description" [ref=e256]
                - row [ref=e259] [cursor=pointer]:
                  - gridcell "Syn_rat_hipp_pyr_1" [ref=e260]
                  - gridcell [ref=e261]:
                    - generic [ref=e262]:
                      - paragraph [ref=e263]: "Syanptome for rat hippocampus pyramidal neuron me model: MEM__oh140807_A0_idA__cACpyr_SP_PC"
                      - button "Show the full description" [ref=e264]
                - row [ref=e267] [cursor=pointer]:
                  - gridcell "Syn_SSCx_dSTUT" [ref=e268]
                  - gridcell [ref=e269]:
                    - paragraph [ref=e271]: Syanptome for primary somatosensory cortex based dSTUT canonical interneuron me-model.
                - row [ref=e272] [cursor=pointer]:
                  - gridcell "Syn_SSCx_cSTUT" [ref=e273]
                  - gridcell [ref=e274]:
                    - paragraph [ref=e276]: Syanptome for primary somatosensory cortex based cSTUT canonical interneuron me-model.
                - row [ref=e277] [cursor=pointer]:
                  - gridcell "Syn_SSCx_bSTUT" [ref=e278]
                  - gridcell [ref=e279]:
                    - paragraph [ref=e281]: Syanptome for primary somatosensory cortex based bSTUT canonical interneuron me-model.
              - rowgroup
              - rowgroup
              - rowgroup
          - generic [ref=e285]:
            - generic [ref=e286]:
              - list [ref=e287]:
                - listitem "Previous Page" [ref=e288]:
                  - button [disabled] [ref=e289]:
                    - img "left" [ref=e290]
                - listitem "1" [ref=e293] [cursor=pointer]
                - listitem "Next Page" [ref=e295]:
                  - button [disabled] [ref=e296]:
                    - img "right" [ref=e297]
              - combobox [ref=e300] [cursor=pointer]:
                - generic: 30 / page
            - generic [ref=e301]: 18 results
    - button "expand AI assistant" [ref=e304] [cursor=pointer]:
      - generic [ref=e307]: OBI Assistant
  - alert [ref=e308]
  - tooltip "Select all Reset to default Name Description ME-model M-type E-type Brain region Species Created by Registration date Lifecycle status ME-model validation status Contributors" [ref=e311]:
    - generic [ref=e314]:
      - generic [ref=e315]:
        - generic [ref=e316] [cursor=pointer]:
          - checkbox "Select all" [checked=mixed] [ref=e318]
          - generic [ref=e320]: Select all
        - button "Reset to default" [ref=e321] [cursor=pointer]
      - separator [ref=e322]
      - generic [ref=e323]:
        - generic [ref=e324] [cursor=pointer]:
          - checkbox "Name" [checked] [ref=e326]
          - generic [ref=e328]: Name
        - generic [ref=e329] [cursor=pointer]:
          - checkbox "Description" [checked] [ref=e331]
          - generic [ref=e333]: Description
        - generic [ref=e334] [cursor=pointer]:
          - checkbox "ME-model" [ref=e336]
          - generic [ref=e338]: ME-model
        - generic [ref=e339] [cursor=pointer]:
          - checkbox "M-type" [ref=e341]
          - generic [ref=e343]: M-type
        - generic [ref=e344] [cursor=pointer]:
          - checkbox "E-type" [ref=e346]
          - generic [ref=e348]: E-type
        - generic [ref=e349] [cursor=pointer]:
          - checkbox "Brain region" [ref=e351]
          - generic [ref=e353]: Brain region
        - generic [ref=e354] [cursor=pointer]:
          - checkbox "Species" [ref=e356]
          - generic [ref=e358]: Species
        - generic [ref=e359] [cursor=pointer]:
          - checkbox "Created by" [ref=e361]
          - generic [ref=e363]: Created by
        - generic [ref=e364] [cursor=pointer]:
          - checkbox "Registration date" [ref=e366]
          - generic [ref=e368]: Registration date
        - generic [ref=e369] [cursor=pointer]:
          - checkbox "Lifecycle status" [active] [ref=e371]
          - generic [ref=e373]: Lifecycle status
        - separator [ref=e374]
        - generic [ref=e375] [cursor=pointer]:
          - checkbox "ME-model validation status" [ref=e377]
          - generic [ref=e379]: ME-model validation status
        - generic [ref=e380] [cursor=pointer]:
          - checkbox "Contributors" [ref=e382]
          - generic [ref=e384]: Contributors
```

# Test source

```ts
  11  | const COLUMNS = [
  12  |   'Name',
  13  |   'Description',
  14  |   'ME-model',
  15  |   'M-type',
  16  |   'E-type',
  17  |   'Brain region',
  18  |   'Species',
  19  |   'Created by',
  20  |   'Registration date',
  21  | ];
  22  | 
  23  | const SHOWN_COLUMNS = [
  24  |   'Visibility',
  25  |   'Name',
  26  |   'Description',
  27  |   'ME-model',
  28  |   'M-type',
  29  |   'E-type',
  30  |   'Brain region',
  31  |   'Species',
  32  |   'Created by',
  33  |   'Registration date',
  34  |   'Lifecycle status',
  35  | ];
  36  | 
  37  | const HIDDEN_COLUMNS: string[] = ['Project', 'ME-model validation status', 'Contributors'];
  38  | 
  39  | const FILTERS = [
  40  |   'Name',
  41  |   'ME-model',
  42  |   'M-type',
  43  |   'E-type',
  44  |   'Brain region',
  45  |   'Species',
  46  |   'Created by',
  47  |   'Registration date',
  48  |   'Lifecycle status',
  49  | ];
  50  | 
  51  | test.use(WIDE_VIEWPORT);
  52  | 
  53  | test.describe('Synaptome (legacy) listing', () => {
  54  |   test.beforeEach(async ({ page, workspace }) => {
  55  |     await page.goto(
  56  |       routes.dataEntity(
  57  |         workspace.labId,
  58  |         workspace.projectId,
  59  |         entitySlug(Type.SingleNeuronSynaptome)
  60  |       )
  61  |     );
  62  |     await expectListing(page);
  63  |   });
  64  | 
  65  |   test('See the Synaptome (legacy) table', { tag: AUTHENTICATED }, async ({ page }) => {
  66  |     const listing = entityListing(page);
  67  | 
  68  |     for (const column of COLUMNS) {
  69  |       await expect(listing.columnHeader(column)).toBeVisible();
  70  |     }
  71  |   });
  72  | 
  73  |   test(
  74  |     'The Synaptome (legacy) table offers no columns beyond these',
  75  |     { tag: AUTHENTICATED },
  76  |     async ({ page }) => {
  77  |       const listing = entityListing(page);
  78  | 
  79  |       await listing.columns.click();
  80  |       await expect(listing.columnsMenu).toBeVisible();
  81  | 
  82  |       for (const column of SHOWN_COLUMNS) {
  83  |         await expect(listing.columnToggle(column)).toBeChecked();
  84  |       }
  85  |       for (const column of HIDDEN_COLUMNS) {
  86  |         await expect(listing.columnToggle(column)).not.toBeChecked();
  87  |       }
  88  | 
  89  |       await expect(listing.columnToggles).toHaveCount(toggleCount(SHOWN_COLUMNS, HIDDEN_COLUMNS));
  90  |     }
  91  |   );
  92  | 
  93  |   test(
  94  |     'Add a hidden column to the Synaptome (legacy) table',
  95  |     { tag: AUTHENTICATED },
  96  |     async ({ page }) => {
  97  |       const listing = entityListing(page);
  98  | 
  99  |       await listing.columns.click();
  100 |       await expect(listing.columnsMenu).toBeVisible();
  101 | 
  102 |       // Visibility (core-web-app #1998) and the two columns this test always kept stay on.
  103 | 
  104 |       for (const column of SHOWN_COLUMNS.slice(3)) {
  105 |         await listing.columnToggle(column).click();
  106 |       }
  107 | 
  108 |       for (const column of HIDDEN_COLUMNS) {
  109 |         const toggle = listing.columnToggle(column);
  110 | 
> 111 |         await toggle.click();
      |                      ^ TimeoutError: click: Timeout 30000ms exceeded.
  112 |         await expect(toggle).toBeChecked();
  113 |         await expect(listing.columnHeader(column)).toBeVisible();
  114 | 
  115 |         await toggle.click();
  116 |         await expect(toggle).not.toBeChecked();
  117 |       }
  118 |     }
  119 |   );
  120 | 
  121 |   test('See the Synaptome (legacy) results', { tag: AUTHENTICATED }, async ({ page }) => {
  122 |     const listing = entityListing(page);
  123 | 
  124 |     await expect(listing.resultCount).toBeVisible();
  125 |     await expect(listing.cells.first()).toBeVisible();
  126 |   });
  127 | 
  128 |   test('Search the Synaptome (legacy) listing', { tag: AUTHENTICATED }, async ({ page }) => {
  129 |     const listing = entityListing(page);
  130 |     await expect(listing.cells.first()).toBeVisible();
  131 |     const before = await listing.resultCount.innerText();
  132 | 
  133 |     await listing.search.fill('zzzz-no-such-entity');
  134 |     await expect(listing.resultCount).toHaveText(/^0 results/);
  135 | 
  136 |     await listing.search.clear();
  137 |     await expect(listing.resultCount).toHaveText(before);
  138 |   });
  139 | 
  140 |   test(
  141 |     'Every Synaptome (legacy) filter narrows the listing',
  142 |     { tag: AUTHENTICATED },
  143 |     async ({ page }) => {
  144 |       test.slow();
  145 |       await expectListing(page);
  146 | 
  147 |       for (const column of FILTERS) {
  148 |         await test.step(column, () => checkFilter(page, column));
  149 |       }
  150 |     }
  151 |   );
  152 | });
  153 | 
```