# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/emodel/browse/browse.spec.ts >> E-model listing >> The E-model table offers no columns beyond these
- Location: scenarios/data/emodel/browse/browse.spec.ts:73:3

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
- menubar "t1/e2e-51958104052-1":
  - button "CI Test User":
    - img "UserFilled"
  - button "t1":
    - heading "t1" [level=3]
  - img
  - button "e2e-51958104052-1"
  - button "toggle-workspace-panel":
    - img
- link "Coins 2000.00":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/credits
  - img "Coins"
  - text: "2000.00"
- link "Home":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45
  - img "Home"
- link "Learn Learn":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/learn
  - text: Learn
  - img "Learn"
- link "Data Explore":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/data
  - text: Data
  - img "Explore"
- link "Workflows Workflow":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/workflows
  - text: Workflows
  - img "Workflow"
- link "Notebooks Notebook":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/notebooks
  - text: Notebooks
  - img "Notebook"
- link "Reports":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/reports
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
    - row "Name Filter Name Response Brain region Filter Brain region Species Filter Species M-type Filter M-type E-type Filter E-type Morphology Filter Morphology Model cumulated score Filter Model cumulated score Contributors Filter Contributors Registration date Filter Registration date Lifecycle status Filter Lifecycle status":
      - columnheader "Name Filter Name":
        - button "Name":
          - text: Name
          - img
        - button "Filter Name":
          - img
      - columnheader "Response":
        - button "Response"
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
      - columnheader "Morphology Filter Morphology":
        - button "Morphology":
          - text: Morphology
          - img
        - button "Filter Morphology":
          - img
      - columnheader "Model cumulated score Filter Model cumulated score":
        - button "Model cumulated score":
          - text: Model cumulated score
          - img
        - button "Filter Model cumulated score":
          - img
      - columnheader "Contributors Filter Contributors":
        - button "Contributors":
          - text: Contributors
          - img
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
    - row "EM__thalamoreticular__dNAD_ltb__0 EM__thalamoreticular__dNAD_ltb__0 Thalamus Mus musculus VPM_TC dNAD_ltb jy180314_B_idA 1107.975 service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa May 21, 2025 Active":
      - gridcell "EM__thalamoreticular__dNAD_ltb__0"
      - gridcell "EM__thalamoreticular__dNAD_ltb__0":
        - img "EM__thalamoreticular__dNAD_ltb__0"
      - gridcell "Thalamus"
      - gridcell "Mus musculus"
      - gridcell "VPM_TC"
      - gridcell "dNAD_ltb"
      - gridcell "jy180314_B_idA"
      - gridcell "1107.975"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "May 21, 2025"
      - gridcell "Active"
    - row "EM__thalamoreticular__dAD_ltb__0 EM__thalamoreticular__dAD_ltb__0 Thalamus Mus musculus Rt_RC dAD_ltb jy180321_B_idA 862.123 service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa May 21, 2025 Active":
      - gridcell "EM__thalamoreticular__dAD_ltb__0"
      - gridcell "EM__thalamoreticular__dAD_ltb__0":
        - img "EM__thalamoreticular__dAD_ltb__0"
      - gridcell "Thalamus"
      - gridcell "Mus musculus"
      - gridcell "Rt_RC"
      - gridcell "dAD_ltb"
      - gridcell "jy180321_B_idA"
      - gridcell "862.123"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "May 21, 2025"
      - gridcell "Active"
    - row "EM__thalamoreticular__cNAD_noscltb__0 EM__thalamoreticular__cNAD_noscltb__0 Thalamus Mus musculus Rt_RC cNAD_noscltb 04531-04540-X11803-Y13470_final 711.266 service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa May 21, 2025 Active":
      - gridcell "EM__thalamoreticular__cNAD_noscltb__0"
      - gridcell "EM__thalamoreticular__cNAD_noscltb__0":
        - img "EM__thalamoreticular__cNAD_noscltb__0"
      - gridcell "Thalamus"
      - gridcell "Mus musculus"
      - gridcell "Rt_RC"
      - gridcell "cNAD_noscltb"
      - gridcell "04531-04540-X11803-Y13470_final"
      - gridcell "711.266"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "May 21, 2025"
      - gridcell "Active"
    - row "EM__thalamoreticular__cAD_noscltb__0 EM__thalamoreticular__cAD_noscltb__0 Thalamus Mus musculus Rt_RC cAD_noscltb jy180123_A_idE 617.611 service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa May 21, 2025 Active":
      - gridcell "EM__thalamoreticular__cAD_noscltb__0"
      - gridcell "EM__thalamoreticular__cAD_noscltb__0":
        - img "EM__thalamoreticular__cAD_noscltb__0"
      - gridcell "Thalamus"
      - gridcell "Mus musculus"
      - gridcell "Rt_RC"
      - gridcell "cAD_noscltb"
      - gridcell "jy180123_A_idE"
      - gridcell "617.611"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "May 21, 2025"
      - gridcell "Active"
    - row "EM__thalamoreticular__bAC_IN__0 EM__thalamoreticular__bAC_IN__0 Thalamus Mus musculus VPM_IN bAC_IN jy171222_A_idA 18.834 service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa May 21, 2025 Active":
      - gridcell "EM__thalamoreticular__bAC_IN__0"
      - gridcell "EM__thalamoreticular__bAC_IN__0":
        - img "EM__thalamoreticular__bAC_IN__0"
      - gridcell "Thalamus"
      - gridcell "Mus musculus"
      - gridcell "VPM_IN"
      - gridcell "bAC_IN"
      - gridcell "jy171222_A_idA"
      - gridcell "18.834"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "May 21, 2025"
      - gridcell "Active"
    - row "EM__sscxrat__cIR_L4DBC__0 EM__sscxrat__cIR_L4DBC__0 Primary somatosensory area, hindlimb representation Rattus norvegicus L4_DBC cIR rp100428-3_idI 156.688 service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa May 20, 2025 Active":
      - gridcell "EM__sscxrat__cIR_L4DBC__0"
      - gridcell "EM__sscxrat__cIR_L4DBC__0":
        - img "EM__sscxrat__cIR_L4DBC__0"
      - gridcell "Primary somatosensory area, hindlimb representation"
      - gridcell "Rattus norvegicus"
      - gridcell "L4_DBC"
      - gridcell "cIR"
      - gridcell "rp100428-3_idI"
      - gridcell "156.688"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "May 20, 2025"
      - gridcell "Active"
    - row "EM__sscxrat__cNAC_L6NGC__0 EM__sscxrat__cNAC_L6NGC__0 Primary somatosensory area, hindlimb representation Rattus norvegicus L6_NGC cNAC rp110125_L5-2_idA 45.882 service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa May 9, 2025 Active":
      - gridcell "EM__sscxrat__cNAC_L6NGC__0"
      - gridcell "EM__sscxrat__cNAC_L6NGC__0":
        - img "EM__sscxrat__cNAC_L6NGC__0"
      - gridcell "Primary somatosensory area, hindlimb representation"
      - gridcell "Rattus norvegicus"
      - gridcell "L6_NGC"
      - gridcell "cNAC"
      - gridcell "rp110125_L5-2_idA"
      - gridcell "45.882"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "May 9, 2025"
      - gridcell "Active"
    - row "EM__sscxrat__bIR_L23BP__0 No data No thumbnail available Primary somatosensory area, hindlimb representation Rattus norvegicus L23_BP bIR C230998A-I3 246.854 service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa May 9, 2025 Active":
      - gridcell "EM__sscxrat__bIR_L23BP__0"
      - gridcell "No data No thumbnail available":
        - img "No data"
        - text: No thumbnail available
      - gridcell "Primary somatosensory area, hindlimb representation"
      - gridcell "Rattus norvegicus"
      - gridcell "L23_BP"
      - gridcell "bIR"
      - gridcell "C230998A-I3"
      - gridcell "246.854"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "May 9, 2025"
      - gridcell "Active"
    - row "EM__sscxrat__bIR_L5BP__0 No data No thumbnail available Primary somatosensory area, hindlimb representation Rattus norvegicus L5_BP bIR C240300C1 262.974 service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa May 9, 2025 Active":
      - gridcell "EM__sscxrat__bIR_L5BP__0"
      - gridcell "No data No thumbnail available":
        - img "No data"
        - text: No thumbnail available
      - gridcell "Primary somatosensory area, hindlimb representation"
      - gridcell "Rattus norvegicus"
      - gridcell "L5_BP"
      - gridcell "bIR"
      - gridcell "C240300C1"
      - gridcell "262.974"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "May 9, 2025"
      - gridcell "Active"
    - row "EM__sscxrat__bIR_L4BP__0 No data No thumbnail available Primary somatosensory area, hindlimb representation Rattus norvegicus L4_BP bIR C300797C-I1 225.826 service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa May 9, 2025 Active":
      - gridcell "EM__sscxrat__bIR_L4BP__0"
      - gridcell "No data No thumbnail available":
        - img "No data"
        - text: No thumbnail available
      - gridcell "Primary somatosensory area, hindlimb representation"
      - gridcell "Rattus norvegicus"
      - gridcell "L4_BP"
      - gridcell "bIR"
      - gridcell "C300797C-I1"
      - gridcell "225.826"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "May 9, 2025"
      - gridcell "Active"
    - row "EM__sscxrat__cNAC_L6BTC__0 No data No thumbnail available Primary somatosensory area, hindlimb representation Rattus norvegicus L6_BTC cNAC og060523b1-2_idD 43.022 service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa May 9, 2025 Active":
      - gridcell "EM__sscxrat__cNAC_L6BTC__0"
      - gridcell "No data No thumbnail available":
        - img "No data"
        - text: No thumbnail available
      - gridcell "Primary somatosensory area, hindlimb representation"
      - gridcell "Rattus norvegicus"
      - gridcell "L6_BTC"
      - gridcell "cNAC"
      - gridcell "og060523b1-2_idD"
      - gridcell "43.022"
      - gridcell "service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa"
      - gridcell "May 9, 2025"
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
- text: 157 results
- button "expand AI assistant":
  - img
  - text: OBI Assistant
- alert
- tooltip "Select all Reset to default Name Response Brain region Species M-type E-type Morphology Model cumulated score Contributors Registration date Lifecycle status Segmented spines Ion channel models Strain":
  - checkbox "Select all" [checked=mixed]
  - text: Select all
  - button "Reset to default" [disabled]
  - separator
  - checkbox "Name" [checked]
  - text: Name
  - checkbox "Response" [checked]
  - text: Response
  - checkbox "Brain region" [checked]
  - text: Brain region
  - checkbox "Species" [checked]
  - text: Species
  - checkbox "M-type" [checked]
  - text: M-type
  - checkbox "E-type" [checked]
  - text: E-type
  - checkbox "Morphology" [checked]
  - text: Morphology
  - checkbox "Model cumulated score" [checked]
  - text: Model cumulated score
  - checkbox "Contributors" [checked]
  - text: Contributors
  - checkbox "Registration date" [checked]
  - text: Registration date
  - checkbox "Lifecycle status" [checked]
  - text: Lifecycle status
  - separator
  - checkbox "Segmented spines"
  - text: Segmented spines
  - checkbox "Ion channel models"
  - text: Ion channel models
  - checkbox "Strain"
  - text: Strain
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
  13  |   'Name',
  14  |   'Response',
  15  |   'Brain region',
  16  |   'Species',
  17  |   'M-type',
  18  |   'E-type',
  19  |   'Morphology',
  20  |   'Model cumulated score',
  21  |   'Contributors',
  22  |   'Registration date',
  23  | ];
  24  | 
  25  | const SHOWN_COLUMNS = [
  26  |   'Visibility',
  27  |   'Name',
  28  |   'Response',
  29  |   'Brain region',
  30  |   'Species',
  31  |   'M-type',
  32  |   'E-type',
  33  |   'Morphology',
  34  |   'Model cumulated score',
  35  |   'Contributors',
  36  |   'Registration date',
  37  |   'Lifecycle status',
  38  | ];
  39  | 
  40  | const HIDDEN_COLUMNS: string[] = ['Project', 'Segmented spines', 'Ion channel models', 'Strain'];
  41  | 
  42  | const FILTERS = [
  43  |   'Name',
  44  |   'Brain region',
  45  |   'Species',
  46  |   'M-type',
  47  |   'E-type',
  48  |   'Morphology',
  49  |   'Model cumulated score',
  50  |   'Contributors',
  51  |   'Registration date',
  52  |   'Lifecycle status',
  53  | ];
  54  | 
  55  | test.use(WIDE_VIEWPORT);
  56  | 
  57  | test.describe('E-model listing', () => {
  58  |   test.beforeEach(async ({ page, workspace }) => {
  59  |     await page.goto(
  60  |       routes.dataEntity(workspace.labId, workspace.projectId, entitySlug(Type.Emodel))
  61  |     );
  62  |     await expectListing(page);
  63  |   });
  64  | 
  65  |   test('See the E-model table', { tag: AUTHENTICATED }, async ({ page }) => {
  66  |     const listing = entityListing(page);
  67  | 
  68  |     for (const column of COLUMNS) {
  69  |       await expect(listing.columnHeader(column)).toBeVisible();
  70  |     }
  71  |   });
  72  | 
  73  |   test(
  74  |     'The E-model table offers no columns beyond these',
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
  93  |   test('Add a hidden column to the E-model table', { tag: AUTHENTICATED }, async ({ page }) => {
  94  |     const listing = entityListing(page);
  95  | 
  96  |     await listing.columns.click();
  97  |     await expect(listing.columnsMenu).toBeVisible();
  98  | 
  99  |     // Visibility (core-web-app #1998) and the two columns this test always kept stay on.
  100 | 
  101 |     for (const column of SHOWN_COLUMNS.slice(3)) {
  102 |       await listing.columnToggle(column).click();
  103 |     }
  104 | 
  105 |     for (const column of HIDDEN_COLUMNS) {
  106 |       const toggle = listing.columnToggle(column);
  107 | 
  108 |       await toggle.click();
  109 |       await expect(toggle).toBeChecked();
  110 |       await expect(listing.columnHeader(column)).toBeVisible();
  111 | 
  112 |       await toggle.click();
  113 |       await expect(toggle).not.toBeChecked();
  114 |     }
  115 |   });
  116 | 
  117 |   test('See the E-model results', { tag: AUTHENTICATED }, async ({ page }) => {
  118 |     const listing = entityListing(page);
  119 | 
  120 |     await expect(listing.resultCount).toBeVisible();
  121 |     await expect(listing.cells.first()).toBeVisible();
  122 |   });
  123 | 
  124 |   test('Search the E-model listing', { tag: AUTHENTICATED }, async ({ page }) => {
  125 |     const listing = entityListing(page);
  126 |     await expect(listing.cells.first()).toBeVisible();
  127 |     const before = await listing.resultCount.innerText();
  128 | 
  129 |     await listing.search.fill('zzzz-no-such-entity');
  130 |     await expect(listing.resultCount).toHaveText(/^0 results/);
  131 | 
  132 |     await listing.search.clear();
  133 |     await expect(listing.resultCount).toHaveText(before);
  134 |   });
  135 | 
  136 |   test('Every E-model filter narrows the listing', { tag: AUTHENTICATED }, async ({ page }) => {
  137 |     test.slow();
  138 |     await expectListing(page);
  139 | 
  140 |     for (const column of FILTERS) {
  141 |       await test.step(column, () => checkFilter(page, column));
  142 |     }
  143 |   });
  144 | 
  145 |   test('Page through the E-model listing', { tag: AUTHENTICATED }, async ({ page }) => {
  146 |     await checkPagination(page);
  147 |   });
  148 | });
  149 | 
```