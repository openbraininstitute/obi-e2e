# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/single-neuron-synaptome/browse/browse.spec.ts >> Synaptome (legacy) listing >> The Synaptome (legacy) table offers no columns beyond these
- Location: scenarios/data/single-neuron-synaptome/browse/browse.spec.ts:73:3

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
    - row "Name Filter Name Description ME-model Filter ME-model M-type Filter M-type E-type Filter E-type Brain region Filter Brain region Species Filter Species Created by Filter Created by Registration date Filter Registration date Lifecycle status Filter Lifecycle status":
      - columnheader "Name Filter Name":
        - button "Name":
          - text: Name
          - img
        - button "Filter Name":
          - img
      - columnheader "Description":
        - button "Description"
      - columnheader "ME-model Filter ME-model":
        - button "ME-model"
        - button "Filter ME-model":
          - img
      - columnheader "M-type Filter M-type":
        - button "M-type":
          - text: M-type
          - img
        - button "Filter M-type":
          - img
      - columnheader "E-type Filter E-type":
        - button "E-type":
          - text: E-type
          - img
        - button "Filter E-type":
          - img
      - columnheader "Brain region Filter Brain region":
        - button "Brain region":
          - text: Brain region
          - img
        - button "Filter Brain region":
          - img
      - columnheader "Species Filter Species":
        - button "Species"
        - button "Filter Species":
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
  - rowgroup:
    - row "Syn_SSCx_cADpyr_2 Syanptome for primary somatosensory cortex based cADpyr canonical me-model. MEM__C060114A5__cADpyr_L5_TPC:A L5_TPC:A cADpyr Basic cell groups and regions — service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa Mar 28, 2025 Active":
      - gridcell "Syn_SSCx_cADpyr_2"
      - gridcell "Syanptome for primary somatosensory cortex based cADpyr canonical me-model.":
        - paragraph: Syanptome for primary somatosensory cortex based cADpyr canonical me-model.
      - gridcell "MEM__C060114A5__cADpyr_L5_TPC:A"
      - gridcell "L5_TPC:A"
      - gridcell "cADpyr"
      - gridcell "Basic cell groups and regions"
      - gridcell "—"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "Mar 28, 2025"
      - gridcell "Active"
    - row "Syn_olfactorybulb_MC_1 Syanptome for olfactory bulb MEM__MC0000__cNAC_MOBmi_MC MEM__MC0000__cNAC_MOBmi_MC MOBmi_MC cNAC Main olfactory bulb — service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa Mar 27, 2025 Active":
      - gridcell "Syn_olfactorybulb_MC_1"
      - gridcell "Syanptome for olfactory bulb MEM__MC0000__cNAC_MOBmi_MC":
        - paragraph: Syanptome for olfactory bulb MEM__MC0000__cNAC_MOBmi_MC
      - gridcell "MEM__MC0000__cNAC_MOBmi_MC"
      - gridcell "MOBmi_MC"
      - gridcell "cNAC"
      - gridcell "Main olfactory bulb"
      - gridcell "—"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "Mar 27, 2025"
      - gridcell "Active"
    - 'row "Syn_straitum_MSN1 Syanptome for straritum caudoputamen MSN neuron me-model: MEM__21-6-DE-cor-rep-ax-res3-var0__dAD_ltb_dSTR_CP_MSN1 Show the full description MEM__21-6-DE-cor-rep-ax-res3-var0__dAD_ltb_dSTR_CP_MSN1 CP_MSN1 dAD_ltb_dSTR Caudoputamen — service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa Mar 27, 2025 Active"':
      - gridcell "Syn_straitum_MSN1"
      - 'gridcell "Syanptome for straritum caudoputamen MSN neuron me-model: MEM__21-6-DE-cor-rep-ax-res3-var0__dAD_ltb_dSTR_CP_MSN1 Show the full description"':
        - paragraph: "Syanptome for straritum caudoputamen MSN neuron me-model: MEM__21-6-DE-cor-rep-ax-res3-var0__dAD_ltb_dSTR_CP_MSN1"
        - button "Show the full description":
          - img
      - gridcell "MEM__21-6-DE-cor-rep-ax-res3-var0__dAD_ltb_dSTR_CP_MSN1"
      - gridcell "CP_MSN1"
      - gridcell "dAD_ltb_dSTR"
      - gridcell "Caudoputamen"
      - gridcell "—"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "Mar 27, 2025"
      - gridcell "Active"
    - 'row "Syn_mouse_hipp_pyr_1 Syanptome for the mouse hipppocampus pyramidal neuron me-model: MEM__mpg150223_B1_idB__cADpyr_SP_PC__seed_6 Show the full description MEM__mpg150223_B1_idB__cADpyr_SP_PC__seed_6 SP_PC cADpyr Field CA1 — service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa Mar 27, 2025 Active"':
      - gridcell "Syn_mouse_hipp_pyr_1"
      - 'gridcell "Syanptome for the mouse hipppocampus pyramidal neuron me-model: MEM__mpg150223_B1_idB__cADpyr_SP_PC__seed_6 Show the full description"':
        - paragraph: "Syanptome for the mouse hipppocampus pyramidal neuron me-model: MEM__mpg150223_B1_idB__cADpyr_SP_PC__seed_6"
        - button "Show the full description":
          - img
      - gridcell "MEM__mpg150223_B1_idB__cADpyr_SP_PC__seed_6"
      - gridcell "SP_PC"
      - gridcell "cADpyr"
      - gridcell "Field CA1"
      - gridcell "—"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "Mar 27, 2025"
      - gridcell "Active"
    - 'row "Syn_rat_hipp_int_2 Synaptome for the rat hipppmcapus interneuron me-model: MEM__971114B__bAC_SO_Tri MEM__971114B__bAC_SO_Tri SP_PVBC bAC Cornu ammonis 1 — service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa Mar 27, 2025 Active"':
      - gridcell "Syn_rat_hipp_int_2"
      - 'gridcell "Synaptome for the rat hipppmcapus interneuron me-model: MEM__971114B__bAC_SO_Tri"':
        - paragraph: "Synaptome for the rat hipppmcapus interneuron me-model: MEM__971114B__bAC_SO_Tri"
      - gridcell "MEM__971114B__bAC_SO_Tri"
      - gridcell "SP_PVBC"
      - gridcell "bAC"
      - gridcell "Cornu ammonis 1"
      - gridcell "—"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "Mar 27, 2025"
      - gridcell "Active"
    - 'row "Syn_rat_hipp_int_1 Synaptome for rat hippocampus PV cell me-model: MEM__060314AM2__bAC_SP_PVBC MEM__060314AM2__bAC_SP_PVBC SP_PVBC bAC Cornu ammonis 1 — service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa Mar 27, 2025 Active"':
      - gridcell "Syn_rat_hipp_int_1"
      - 'gridcell "Synaptome for rat hippocampus PV cell me-model: MEM__060314AM2__bAC_SP_PVBC"':
        - paragraph: "Synaptome for rat hippocampus PV cell me-model: MEM__060314AM2__bAC_SP_PVBC"
      - gridcell "MEM__060314AM2__bAC_SP_PVBC"
      - gridcell "SP_PVBC"
      - gridcell "bAC"
      - gridcell "Cornu ammonis 1"
      - gridcell "—"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "Mar 27, 2025"
      - gridcell "Active"
    - row "Syn_rat_hipp_pyr_2 Syanptome for the rat hippocampus pyramidal neuron me-model MEM__oh140807_A0_idB__cACpyr_SP_PC Show the full description MEM__oh140807_A0_idB__cACpyr_SP_PC SP_PC cACpyr Cornu ammonis 1 — service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa Mar 27, 2025 Active":
      - gridcell "Syn_rat_hipp_pyr_2"
      - gridcell "Syanptome for the rat hippocampus pyramidal neuron me-model MEM__oh140807_A0_idB__cACpyr_SP_PC Show the full description":
        - paragraph: Syanptome for the rat hippocampus pyramidal neuron me-model MEM__oh140807_A0_idB__cACpyr_SP_PC
        - button "Show the full description":
          - img
      - gridcell "MEM__oh140807_A0_idB__cACpyr_SP_PC"
      - gridcell "SP_PC"
      - gridcell "cACpyr"
      - gridcell "Cornu ammonis 1"
      - gridcell "—"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "Mar 27, 2025"
      - gridcell "Active"
    - 'row "Syn_rat_hipp_pyr_1 Syanptome for rat hippocampus pyramidal neuron me model: MEM__oh140807_A0_idA__cACpyr_SP_PC Show the full description MEM__oh140807_A0_idA__cACpyr_SP_PC SP_PC cACpyr Cornu ammonis 1 — service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa Mar 27, 2025 Active"':
      - gridcell "Syn_rat_hipp_pyr_1"
      - 'gridcell "Syanptome for rat hippocampus pyramidal neuron me model: MEM__oh140807_A0_idA__cACpyr_SP_PC Show the full description"':
        - paragraph: "Syanptome for rat hippocampus pyramidal neuron me model: MEM__oh140807_A0_idA__cACpyr_SP_PC"
        - button "Show the full description":
          - img
      - gridcell "MEM__oh140807_A0_idA__cACpyr_SP_PC"
      - gridcell "SP_PC"
      - gridcell "cACpyr"
      - gridcell "Cornu ammonis 1"
      - gridcell "—"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "Mar 27, 2025"
      - gridcell "Active"
    - row "Syn_SSCx_dSTUT Syanptome for primary somatosensory cortex based dSTUT canonical interneuron me-model. MEM__tkb070808_b1-b2_idC__dSTUT_L6_LBC L6_LBC dSTUT Basic cell groups and regions — service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa Mar 27, 2025 Active":
      - gridcell "Syn_SSCx_dSTUT"
      - gridcell "Syanptome for primary somatosensory cortex based dSTUT canonical interneuron me-model.":
        - paragraph: Syanptome for primary somatosensory cortex based dSTUT canonical interneuron me-model.
      - gridcell "MEM__tkb070808_b1-b2_idC__dSTUT_L6_LBC"
      - gridcell "L6_LBC"
      - gridcell "dSTUT"
      - gridcell "Basic cell groups and regions"
      - gridcell "—"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "Mar 27, 2025"
      - gridcell "Active"
    - row "Syn_SSCx_cSTUT Syanptome for primary somatosensory cortex based cSTUT canonical interneuron me-model. MEM__C270106C__cSTUT_L1_DAC L1_DAC cSTUT Basic cell groups and regions — service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa Mar 27, 2025 Active":
      - gridcell "Syn_SSCx_cSTUT"
      - gridcell "Syanptome for primary somatosensory cortex based cSTUT canonical interneuron me-model.":
        - paragraph: Syanptome for primary somatosensory cortex based cSTUT canonical interneuron me-model.
      - gridcell "MEM__C270106C__cSTUT_L1_DAC"
      - gridcell "L1_DAC"
      - gridcell "cSTUT"
      - gridcell "Basic cell groups and regions"
      - gridcell "—"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "Mar 27, 2025"
      - gridcell "Active"
    - row "Syn_SSCx_bSTUT Syanptome for primary somatosensory cortex based bSTUT canonical interneuron me-model. MEM__tkb070808_b1-b2_idC__bSTUT_L6_LBC L6_LBC bSTUT Basic cell groups and regions — service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa Mar 27, 2025 Active":
      - gridcell "Syn_SSCx_bSTUT"
      - gridcell "Syanptome for primary somatosensory cortex based bSTUT canonical interneuron me-model.":
        - paragraph: Syanptome for primary somatosensory cortex based bSTUT canonical interneuron me-model.
      - gridcell "MEM__tkb070808_b1-b2_idC__bSTUT_L6_LBC"
      - gridcell "L6_LBC"
      - gridcell "bSTUT"
      - gridcell "Basic cell groups and regions"
      - gridcell "—"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "Mar 27, 2025"
      - gridcell "Active"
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
- text: 18 results
- button "expand AI assistant":
  - img
  - text: OBI Assistant
- alert
- tooltip "Select all Reset to default Name Description ME-model M-type E-type Brain region Species Created by Registration date Lifecycle status ME-model validation status Contributors":
  - checkbox "Select all" [checked=mixed]
  - text: Select all
  - button "Reset to default" [disabled]
  - separator
  - checkbox "Name" [checked]
  - text: Name
  - checkbox "Description" [checked]
  - text: Description
  - checkbox "ME-model" [checked]
  - text: ME-model
  - checkbox "M-type" [checked]
  - text: M-type
  - checkbox "E-type" [checked]
  - text: E-type
  - checkbox "Brain region" [checked]
  - text: Brain region
  - checkbox "Species" [checked]
  - text: Species
  - checkbox "Created by" [checked]
  - text: Created by
  - checkbox "Registration date" [checked]
  - text: Registration date
  - checkbox "Lifecycle status" [checked]
  - text: Lifecycle status
  - separator
  - checkbox "ME-model validation status"
  - text: ME-model validation status
  - checkbox "Contributors"
  - text: Contributors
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
> 83  |         await expect(listing.columnToggle(column)).toBeChecked();
      |                                                    ^ Error: expect(locator).toBeChecked() failed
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
  111 |         await toggle.click();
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