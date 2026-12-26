# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/synthesized-cell-morphology/browse/browse.spec.ts >> Synthesized morphology listing >> The Synthesized morphology table offers no columns beyond these
- Location: scenarios/data/synthesized-cell-morphology/browse/browse.spec.ts:78:3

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
- menubar "t1/e2e-51087764521-1":
  - button "CI Test User":
    - img "UserFilled"
  - button "t1":
    - heading "t1" [level=3]
  - img
  - button "e2e-51087764521-1"
  - button "toggle-workspace-panel":
    - img
- link "Coins 2000.00":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/credits
  - img "Coins"
  - text: "2000.00"
- link "Home":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad
  - img "Home"
- link "Learn Learn":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/learn
  - text: Learn
  - img "Learn"
- link "Data Explore":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/data
  - text: Data
  - img "Explore"
- link "Workflows Workflow":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/workflows
  - text: Workflows
  - img "Workflow"
- link "Notebooks Notebook":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/notebooks
  - text: Notebooks
  - img "Notebook"
- link "Reports":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/reports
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
- grid:
  - rowgroup:
    - row "Column with Header Selection":
      - columnheader "Column with Header Selection":
        - checkbox "Column with Header Selection"
  - rowgroup:
    - row "Preview Brain region Filter Brain region Species Filter Species M-type Filter M-type Name Filter Name Contributors Filter Contributors Registration date Filter Registration date Lifecycle status Filter Lifecycle status":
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
      - columnheader "M-type Filter M-type":
        - button "M-type":
          - text: M-type
          - img
        - button "Filter M-type":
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
    - row "dend-Fluo41_right_axon-tkb061101a2_ch6_cc2_h_zk_60x_1_-_Scale_x1.000_y0.975_z1.000_-_Clone_0 Primary somatosensory area, hindlimb representation, layer 6 Rattus norvegicus L6_UPC dend-Fluo41_right_axon-tkb061101a2_ch6_cc2_h_zk_60x_1_-_Scale_x1.000_y0.975_z1.000_-_Clone_0 Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland Jun 1, 2026 Active":
      - gridcell "dend-Fluo41_right_axon-tkb061101a2_ch6_cc2_h_zk_60x_1_-_Scale_x1.000_y0.975_z1.000_-_Clone_0":
        - img "dend-Fluo41_right_axon-tkb061101a2_ch6_cc2_h_zk_60x_1_-_Scale_x1.000_y0.975_z1.000_-_Clone_0"
      - gridcell "Primary somatosensory area, hindlimb representation, layer 6"
      - gridcell "Rattus norvegicus"
      - gridcell "L6_UPC"
      - gridcell "dend-Fluo41_right_axon-tkb061101a2_ch6_cc2_h_zk_60x_1_-_Scale_x1.000_y0.975_z1.000_-_Clone_0"
      - gridcell "Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland"
      - gridcell "Jun 1, 2026"
      - gridcell "Active"
    - row "dend-Fluo41_right_axon-rat_20160316_E1_LH1_cell1_-_Scale_x1.000_y0.950_z1.000_-_Clone_1 Primary somatosensory area, hindlimb representation, layer 6 Rattus norvegicus L6_UPC dend-Fluo41_right_axon-rat_20160316_E1_LH1_cell1_-_Scale_x1.000_y0.950_z1.000_-_Clone_1 Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland Jun 1, 2026 Active":
      - gridcell "dend-Fluo41_right_axon-rat_20160316_E1_LH1_cell1_-_Scale_x1.000_y0.950_z1.000_-_Clone_1":
        - img "dend-Fluo41_right_axon-rat_20160316_E1_LH1_cell1_-_Scale_x1.000_y0.950_z1.000_-_Clone_1"
      - gridcell "Primary somatosensory area, hindlimb representation, layer 6"
      - gridcell "Rattus norvegicus"
      - gridcell "L6_UPC"
      - gridcell "dend-Fluo41_right_axon-rat_20160316_E1_LH1_cell1_-_Scale_x1.000_y0.950_z1.000_-_Clone_1"
      - gridcell "Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland"
      - gridcell "Jun 1, 2026"
      - gridcell "Active"
    - row "dend-Fluo41_right_axon-rat_20160315_E2_LH3_cell1_-_Scale_x1.000_y1.050_z1.000 Primary somatosensory area, hindlimb representation, layer 6 Rattus norvegicus L6_UPC dend-Fluo41_right_axon-rat_20160315_E2_LH3_cell1_-_Scale_x1.000_y1.050_z1.000 Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland Jun 1, 2026 Active":
      - gridcell "dend-Fluo41_right_axon-rat_20160315_E2_LH3_cell1_-_Scale_x1.000_y1.050_z1.000":
        - img "dend-Fluo41_right_axon-rat_20160315_E2_LH3_cell1_-_Scale_x1.000_y1.050_z1.000"
      - gridcell "Primary somatosensory area, hindlimb representation, layer 6"
      - gridcell "Rattus norvegicus"
      - gridcell "L6_UPC"
      - gridcell "dend-Fluo41_right_axon-rat_20160315_E2_LH3_cell1_-_Scale_x1.000_y1.050_z1.000"
      - gridcell "Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland"
      - gridcell "Jun 1, 2026"
      - gridcell "Active"
    - row "dend-Fluo41_left_axon-tkb061020a1_ch7_cc2_b_yw_60x_1_-_Scale_x1.000_y0.975_z1.000_-_Clone_0 Primary somatosensory area, hindlimb representation, layer 6 Rattus norvegicus L6_TPC:A dend-Fluo41_left_axon-tkb061020a1_ch7_cc2_b_yw_60x_1_-_Scale_x1.000_y0.975_z1.000_-_Clone_0 Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland Jun 1, 2026 Active":
      - gridcell "dend-Fluo41_left_axon-tkb061020a1_ch7_cc2_b_yw_60x_1_-_Scale_x1.000_y0.975_z1.000_-_Clone_0":
        - img "dend-Fluo41_left_axon-tkb061020a1_ch7_cc2_b_yw_60x_1_-_Scale_x1.000_y0.975_z1.000_-_Clone_0"
      - gridcell "Primary somatosensory area, hindlimb representation, layer 6"
      - gridcell "Rattus norvegicus"
      - gridcell "L6_TPC:A"
      - gridcell "dend-Fluo41_left_axon-tkb061020a1_ch7_cc2_b_yw_60x_1_-_Scale_x1.000_y0.975_z1.000_-_Clone_0"
      - gridcell "Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland"
      - gridcell "Jun 1, 2026"
      - gridcell "Active"
    - row "dend-C300997A-P3_axon-rat_20160908_E3_LH2_cell2_-_Scale_x1.000_y1.050_z1.000 Primary somatosensory area, hindlimb representation, layer 2/3 Rattus norvegicus L3_TPC:A dend-C300997A-P3_axon-rat_20160908_E3_LH2_cell2_-_Scale_x1.000_y1.050_z1.000 Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland Jun 1, 2026 Active":
      - gridcell "dend-C300997A-P3_axon-rat_20160908_E3_LH2_cell2_-_Scale_x1.000_y1.050_z1.000":
        - img "dend-C300997A-P3_axon-rat_20160908_E3_LH2_cell2_-_Scale_x1.000_y1.050_z1.000"
      - gridcell "Primary somatosensory area, hindlimb representation, layer 2/3"
      - gridcell "Rattus norvegicus"
      - gridcell "L3_TPC:A"
      - gridcell "dend-C300997A-P3_axon-rat_20160908_E3_LH2_cell2_-_Scale_x1.000_y1.050_z1.000"
      - gridcell "Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland"
      - gridcell "Jun 1, 2026"
      - gridcell "Active"
    - row "vd130423_idC_-_Scale_x1.000_y1.050_z1.000_-_Clone_0 Primary somatosensory area, hindlimb representation, layer 5 Rattus norvegicus L5_TPC:A vd130423_idC_-_Scale_x1.000_y1.050_z1.000_-_Clone_0 Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland May 29, 2026 Active":
      - gridcell "vd130423_idC_-_Scale_x1.000_y1.050_z1.000_-_Clone_0":
        - img "vd130423_idC_-_Scale_x1.000_y1.050_z1.000_-_Clone_0"
      - gridcell "Primary somatosensory area, hindlimb representation, layer 5"
      - gridcell "Rattus norvegicus"
      - gridcell "L5_TPC:A"
      - gridcell "vd130423_idC_-_Scale_x1.000_y1.050_z1.000_-_Clone_0"
      - gridcell "Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland"
      - gridcell "May 29, 2026"
      - gridcell "Active"
    - row "vd130423_idB_-_Scale_x1.000_y1.050_z1.000_-_Clone_0 Primary somatosensory area, hindlimb representation, layer 5 Rattus norvegicus L5_UPC vd130423_idB_-_Scale_x1.000_y1.050_z1.000_-_Clone_0 Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland May 29, 2026 Active":
      - gridcell "vd130423_idB_-_Scale_x1.000_y1.050_z1.000_-_Clone_0":
        - img "vd130423_idB_-_Scale_x1.000_y1.050_z1.000_-_Clone_0"
      - gridcell "Primary somatosensory area, hindlimb representation, layer 5"
      - gridcell "Rattus norvegicus"
      - gridcell "L5_UPC"
      - gridcell "vd130423_idB_-_Scale_x1.000_y1.050_z1.000_-_Clone_0"
      - gridcell "Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland"
      - gridcell "May 29, 2026"
      - gridcell "Active"
    - row "No data No thumbnail available Primary somatosensory area, hindlimb representation, layer 5 Rattus norvegicus L5_UPC vd130423_idB_-_Scale_x1.000_y1.050_z1.000 Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland May 29, 2026 Active":
      - gridcell "No data No thumbnail available":
        - img "No data"
        - text: No thumbnail available
      - gridcell "Primary somatosensory area, hindlimb representation, layer 5"
      - gridcell "Rattus norvegicus"
      - gridcell "L5_UPC"
      - gridcell "vd130423_idB_-_Scale_x1.000_y1.050_z1.000"
      - gridcell "Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland"
      - gridcell "May 29, 2026"
      - gridcell "Active"
    - row "No data No thumbnail available Primary somatosensory area, hindlimb representation, layer 5 Rattus norvegicus L5_UPC vd130423_idB_-_Scale_x1.000_y0.950_z1.000_-_Clone_0 Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland May 29, 2026 Active":
      - gridcell "No data No thumbnail available":
        - img "No data"
        - text: No thumbnail available
      - gridcell "Primary somatosensory area, hindlimb representation, layer 5"
      - gridcell "Rattus norvegicus"
      - gridcell "L5_UPC"
      - gridcell "vd130423_idB_-_Scale_x1.000_y0.950_z1.000_-_Clone_0"
      - gridcell "Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland"
      - gridcell "May 29, 2026"
      - gridcell "Active"
    - row "No data No thumbnail available Primary somatosensory area, hindlimb representation, layer 5 Rattus norvegicus L5_UPC vd130423_idB_-_Scale_x1.000_y0.950_z1.000 Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland May 29, 2026 Active":
      - gridcell "No data No thumbnail available":
        - img "No data"
        - text: No thumbnail available
      - gridcell "Primary somatosensory area, hindlimb representation, layer 5"
      - gridcell "Rattus norvegicus"
      - gridcell "L5_UPC"
      - gridcell "vd130423_idB_-_Scale_x1.000_y0.950_z1.000"
      - gridcell "Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland"
      - gridcell "May 29, 2026"
      - gridcell "Active"
    - row "No data No thumbnail available Primary somatosensory area, hindlimb representation, layer 5 Rattus norvegicus L5_TPC:A vd130423_idA_-_Scale_x1.000_y1.025_z1.000 Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland May 29, 2026 Active":
      - gridcell "No data No thumbnail available":
        - img "No data"
        - text: No thumbnail available
      - gridcell "Primary somatosensory area, hindlimb representation, layer 5"
      - gridcell "Rattus norvegicus"
      - gridcell "L5_TPC:A"
      - gridcell "vd130423_idA_-_Scale_x1.000_y1.025_z1.000"
      - gridcell "Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland"
      - gridcell "May 29, 2026"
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
  - listitem "3903"
  - listitem "Next Page":
    - button "right":
      - img "right"
- combobox: 30 / page
- text: 117,080 results
- button "expand AI assistant":
  - img
  - text: OBI Assistant
- alert
- tooltip "Select all Reset to default Preview Brain region Species M-type Name Contributors Registration date Lifecycle status Generation type Protocol design Protocol name Protocol document Strain Subject name Segmented spines":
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
  - checkbox "M-type" [checked]
  - text: M-type
  - checkbox "Name" [checked]
  - text: Name
  - checkbox "Contributors" [checked]
  - text: Contributors
  - checkbox "Registration date" [checked]
  - text: Registration date
  - checkbox "Lifecycle status" [checked]
  - text: Lifecycle status
  - separator
  - checkbox "Generation type"
  - text: Generation type
  - checkbox "Protocol design"
  - text: Protocol design
  - checkbox "Protocol name"
  - text: Protocol name
  - checkbox "Protocol document"
  - text: Protocol document
  - checkbox "Strain"
  - text: Strain
  - checkbox "Subject name"
  - text: Subject name
  - checkbox "Segmented spines"
  - text: Segmented spines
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
> 88  |         await expect(listing.columnToggle(column)).toBeChecked();
      |                                                    ^ Error: expect(locator).toBeChecked() failed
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
  116 |         await toggle.click();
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