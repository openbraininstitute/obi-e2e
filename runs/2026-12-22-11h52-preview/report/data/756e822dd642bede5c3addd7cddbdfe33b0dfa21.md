# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/atlas/atlas.spec.ts >> The atlas and its neuron counts >> The switch turns the count into a density
- Location: scenarios/data/atlas/atlas.spec.ts:79:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTestId('total-count-or-density').or(getByText(/loading data for .* failed/))
Expected: visible
Timeout: 150000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByTestId('total-count-or-density').or(getByText(/loading data for .* failed/)) with timeout 150000ms
  - waiting for getByTestId('total-count-or-density').or(getByText(/loading data for .* failed/))

```

```yaml
- menubar "t1/e2e-51038263531-1":
  - button "CI Test User":
    - img "UserFilled"
  - button "t1":
    - heading "t1" [level=3]
  - img
  - button "e2e-51038263531-1"
  - button "toggle-workspace-panel":
    - img
- link "Coins 2000.00":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/eacaf87e-f5c8-43e9-bdbb-652130e36345/credits
  - img "Coins"
  - text: "2000.00"
- link "Home":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/eacaf87e-f5c8-43e9-bdbb-652130e36345
  - img "Home"
- link "Learn Learn":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/eacaf87e-f5c8-43e9-bdbb-652130e36345/learn
  - text: Learn
  - img "Learn"
- link "Data Explore":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/eacaf87e-f5c8-43e9-bdbb-652130e36345/data
  - text: Data
  - img "Explore"
- link "Workflows Workflow":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/eacaf87e-f5c8-43e9-bdbb-652130e36345/workflows
  - text: Workflows
  - img "Workflow"
- link "Notebooks Notebook":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/eacaf87e-f5c8-43e9-bdbb-652130e36345/notebooks
  - text: Notebooks
  - img "Notebook"
- link "Reports":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/eacaf87e-f5c8-43e9-bdbb-652130e36345/reports
- img "Feedback star"
- text: Feedback
- combobox: Species Mouse
- button "Region Root":
  - text: Region
  - button "Root"
- button "HierarchySquare":
  - img "HierarchySquare"
- tablist "Data type":
  - tab "Experimental" [selected]
  - tab "Model"
  - tab "Simulations"
- button "Morphology 4527 of 4527"
- button "Upload Morphology":
  - img "plus"
- button "Single cell electrophysiology 728 of 728"
- button "Upload Single cell electrophysiology":
  - img "plus"
- button "Ion channel electrophysiology 2053 of 2053"
- button "Neuron density 2 of 2"
- button "Upload Neuron density":
  - img "plus"
- button "Bouton density 0 of 0"
- button "Upload Bouton density":
  - img "plus"
- button "Synapse per connection 0 of 0"
- button "Upload Synapse per connection":
  - img "plus"
- button "EM mesh 2631 of 2631"
- button "Upload EM mesh":
  - img "plus"
- button "Extracted intracellular e-features 135 of 135"
- button "Upload data plus":
  - text: Upload data
  - img "plus"
- img "fullscreen"
- img "loading"
- banner:
  - button "camera Reset camera":
    - img "camera"
    - text: Reset camera
- heading "Neurons [N] ~ 71,730,000" [level=2]
- text: "Display: Count"
- switch "density or count"
- text: Density
- heading "M-TYPES" [level=6]
- treeitem "GEN_mtype" [level=1]:
  - button "GEN_mtype":
    - text: GEN_mtype 45,500,000
    - button "caret-right":
      - img "caret-right"
- treeitem "GIN_mtype" [level=1]:
  - button "GIN_mtype":
    - text: GIN_mtype 15,310,000
    - button "caret-right":
      - img "caret-right"
- treeitem "VPL_IN" [level=1]:
  - button "VPL_IN":
    - text: VPL_IN 127,500
    - button "caret-right":
      - img "caret-right"
- treeitem "Rt_RC" [level=1]:
  - button "Rt_RC":
    - text: Rt_RC 62,280
    - button "caret-right":
      - img "caret-right"
- treeitem "L1_DAC" [level=1]:
  - button "L1_DAC":
    - text: L1_DAC 179,200
    - button "caret-right":
      - img "caret-right"
- treeitem "L1_HAC" [level=1]:
  - button "L1_HAC":
    - text: L1_HAC 458,600
    - button "caret-right":
      - img "caret-right"
- treeitem "L1_LAC" [level=1]:
  - button "L1_LAC":
    - text: L1_LAC 31,910
    - button "caret-right":
      - img "caret-right"
- treeitem "L1_NGC-DA" [level=1]:
  - button "L1_NGC-DA":
    - text: L1_NGC-DA 302,400
    - button "caret-right":
      - img "caret-right"
- treeitem "L1_NGC-SA" [level=1]:
  - button "L1_NGC-SA":
    - text: L1_NGC-SA 81,850
    - button "caret-right":
      - img "caret-right"
- treeitem "L1_SAC" [level=1]:
  - button "L1_SAC":
    - text: L1_SAC 267,100
    - button "caret-right":
      - img "caret-right"
- treeitem "L23_BP" [level=1]:
  - button "L23_BP":
    - text: L23_BP 50,720
    - button "caret-right":
      - img "caret-right"
- treeitem "L23_BTC" [level=1]:
  - button "L23_BTC":
    - text: L23_BTC 178,800
    - button "caret-right":
      - img "caret-right"
- treeitem "L23_ChC" [level=1]:
  - button "L23_ChC":
    - text: L23_ChC 34,650
    - button "caret-right":
      - img "caret-right"
- treeitem "L23_DBC" [level=1]:
  - button "L23_DBC":
    - text: L23_DBC 559,300
    - button "caret-right":
      - img "caret-right"
- treeitem "L23_LBC" [level=1]:
  - button "L23_LBC":
    - text: L23_LBC 420,000
    - button "caret-right":
      - img "caret-right"
- treeitem "L23_MC" [level=1]:
  - button "L23_MC":
    - text: L23_MC 692,900
    - button "caret-right":
      - img "caret-right"
- treeitem "L23_NBC" [level=1]:
  - button "L23_NBC":
    - text: L23_NBC 586,700
    - button "caret-right":
      - img "caret-right"
- treeitem "L23_NGC" [level=1]:
  - button "L23_NGC":
    - text: L23_NGC 74.86
    - button "caret-right":
      - img "caret-right"
- treeitem "L23_SBC" [level=1]:
  - button "L23_SBC":
    - text: L23_SBC 220,400
    - button "caret-right":
      - img "caret-right"
- treeitem "L2_IPC" [level=1]:
  - button "L2_IPC":
    - text: L2_IPC 16,950
    - button "caret-right":
      - img "caret-right"
- treeitem "L2_TPC:A" [level=1]:
  - button "L2_TPC:A":
    - text: L2_TPC:A 26,570
    - button "caret-right":
      - img "caret-right"
- treeitem "L2_TPC:B" [level=1]:
  - button "L2_TPC:B":
    - text: L2_TPC:B 161,600
    - button "caret-right":
      - img "caret-right"
- treeitem "L5_BP" [level=1]:
  - button "L5_BP":
    - text: L5_BP 787.8
    - button "caret-right":
      - img "caret-right"
- treeitem "L5_BTC" [level=1]:
  - button "L5_BTC":
    - text: L5_BTC 53,130
    - button "caret-right":
      - img "caret-right"
- treeitem "L5_ChC" [level=1]:
  - button "L5_ChC":
    - text: L5_ChC 35,100
    - button "caret-right":
      - img "caret-right"
- treeitem "L5_DBC" [level=1]:
  - button "L5_DBC":
    - text: L5_DBC 61,330
    - button "caret-right":
      - img "caret-right"
- treeitem "L5_LBC" [level=1]:
  - button "L5_LBC":
    - text: L5_LBC 951,200
    - button "caret-right":
      - img "caret-right"
- treeitem "L5_MC" [level=1]:
  - button "L5_MC":
    - text: L5_MC 594,300
    - button "caret-right":
      - img "caret-right"
- treeitem "L5_NBC" [level=1]:
  - button "L5_NBC":
    - text: L5_NBC 913,000
    - button "caret-right":
      - img "caret-right"
- treeitem "L5_NGC" [level=1]:
  - button "L5_NGC":
    - text: L5_NGC 37,980
    - button "caret-right":
      - img "caret-right"
- treeitem "L5_SBC" [level=1]:
  - button "L5_SBC":
    - text: L5_SBC 136,900
    - button "caret-right":
      - img "caret-right"
- treeitem "L6_BP" [level=1]:
  - button "L6_BP":
    - text: L6_BP 439
    - button "caret-right":
      - img "caret-right"
- treeitem "L6_BTC" [level=1]:
  - button "L6_BTC":
    - text: L6_BTC 32,820
    - button "caret-right":
      - img "caret-right"
- treeitem "L6_ChC" [level=1]:
  - button "L6_ChC":
    - text: L6_ChC 22,580
    - button "caret-right":
      - img "caret-right"
- treeitem "L6_DBC" [level=1]:
  - button "L6_DBC":
    - text: L6_DBC 30,150
    - button "caret-right":
      - img "caret-right"
- treeitem "L6_LBC" [level=1]:
  - button "L6_LBC":
    - text: L6_LBC 618,200
    - button "caret-right":
      - img "caret-right"
- treeitem "L6_MC" [level=1]:
  - button "L6_MC":
    - text: L6_MC 355,300
    - button "caret-right":
      - img "caret-right"
- treeitem "L6_NBC" [level=1]:
  - button "L6_NBC":
    - text: L6_NBC 588,400
    - button "caret-right":
      - img "caret-right"
- treeitem "L6_NGC" [level=1]:
  - button "L6_NGC":
    - text: L6_NGC 23,620
    - button "caret-right":
      - img "caret-right"
- treeitem "L6_SBC" [level=1]:
  - button "L6_SBC":
    - text: L6_SBC 88,330
    - button "caret-right":
      - img "caret-right"
- treeitem "L3_TPC:A" [level=1]:
  - button "L3_TPC:A":
    - text: L3_TPC:A 309,400
    - button "caret-right":
      - img "caret-right"
- treeitem "L3_TPC:C" [level=1]:
  - button "L3_TPC:C":
    - text: L3_TPC:C 89,050
    - button "caret-right":
      - img "caret-right"
- treeitem "L5_TPC:A" [level=1]:
  - button "L5_TPC:A":
    - text: L5_TPC:A 127,700
    - button "caret-right":
      - img "caret-right"
- treeitem "L5_TPC:B" [level=1]:
  - button "L5_TPC:B":
    - text: L5_TPC:B 99,690
    - button "caret-right":
      - img "caret-right"
- treeitem "L5_TPC:C" [level=1]:
  - button "L5_TPC:C":
    - text: L5_TPC:C 18,600
    - button "caret-right":
      - img "caret-right"
- treeitem "L5_UPC" [level=1]:
  - button "L5_UPC":
    - text: L5_UPC 20,750
    - button "caret-right":
      - img "caret-right"
- treeitem "L4_BP" [level=1]:
  - button "L4_BP":
    - text: L4_BP 13,870
    - button "caret-right":
      - img "caret-right"
- treeitem "L4_BTC" [level=1]:
  - button "L4_BTC":
    - text: L4_BTC 19,630
    - button "caret-right":
      - img "caret-right"
- treeitem "L4_ChC" [level=1]:
  - button "L4_ChC":
    - text: L4_ChC 21,040
    - button "caret-right":
      - img "caret-right"
- treeitem "L4_DBC" [level=1]:
  - button "L4_DBC":
    - text: L4_DBC 163,800
    - button "caret-right":
      - img "caret-right"
- treeitem "L4_LBC" [level=1]:
  - button "L4_LBC":
    - text: L4_LBC 161,900
    - button "caret-right":
      - img "caret-right"
- treeitem "L4_MC" [level=1]:
  - button "L4_MC":
    - text: L4_MC 78,950
    - button "caret-right":
      - img "caret-right"
- treeitem "L4_NBC" [level=1]:
  - button "L4_NBC":
    - text: L4_NBC 219,800
    - button "caret-right":
      - img "caret-right"
- treeitem "L4_NGC" [level=1]:
  - button "L4_NGC":
    - text: L4_NGC 429.6
    - button "caret-right":
      - img "caret-right"
- treeitem "L4_SBC" [level=1]:
  - button "L4_SBC":
    - text: L4_SBC 21,730
    - button "caret-right":
      - img "caret-right"
- treeitem "L4_SSC" [level=1]:
  - button "L4_SSC":
    - text: L4_SSC 22,870
    - button "caret-right":
      - img "caret-right"
- treeitem "L4_TPC" [level=1]:
  - button "L4_TPC":
    - text: L4_TPC 161,600
    - button "caret-right":
      - img "caret-right"
- treeitem "L4_UPC" [level=1]:
  - button "L4_UPC":
    - text: L4_UPC 67,540
    - button "caret-right":
      - img "caret-right"
- treeitem "L6_BPC" [level=1]:
  - button "L6_BPC":
    - text: L6_BPC 54,680
    - button "caret-right":
      - img "caret-right"
- treeitem "L6_HPC" [level=1]:
  - button "L6_HPC":
    - text: L6_HPC 49,910
    - button "caret-right":
      - img "caret-right"
- treeitem "L6_IPC" [level=1]:
  - button "L6_IPC":
    - text: L6_IPC 68,400
    - button "caret-right":
      - img "caret-right"
- treeitem "L6_TPC:A" [level=1]:
  - button "L6_TPC:A":
    - text: L6_TPC:A 58,880
    - button "caret-right":
      - img "caret-right"
- treeitem "L6_TPC:C" [level=1]:
  - button "L6_TPC:C":
    - text: L6_TPC:C 39,070
    - button "caret-right":
      - img "caret-right"
- treeitem "L6_UPC" [level=1]:
  - button "L6_UPC":
    - text: L6_UPC 31,060
    - button "caret-right":
      - img "caret-right"
- button "expand AI assistant": OBI Assistant
- alert
```

# Test source

```ts
  1   | import { NO_NAVIGATION, untilResponsive, WHOLE_BRAIN_SCENE } from '@fixtures/interactions';
  2   | import { AUTHENTICATED } from '@fixtures/tags';
  3   | import { expect, test } from '@fixtures/test';
  4   | import type { Page } from '@playwright/test';
  5   | 
  6   | import { atlasPanel, figure } from './locators';
  7   | import { mouseAtlasRoute } from './mouse';
  8   | 
  9   | const A_COUNT = /Neurons \[N\][\s~]*[\d,]+/;
  10  | const A_DENSITY = /Neurons \[\/mm3\][\s~]*[\d,]+/;
  11  | 
  12  | /**
  13  |  * How long the page gets to settle before a test reads it.
  14  |  *
  15  |  * Opening the whole mouse brain downloads an 8.7 MB composition summary and
  16  |  * folds it into a tree, and the viewer fetches and paints one mesh per region
  17  |  * in WebGL — on a two-core runner with no GPU, both on the main thread. The
  18  |  * counter is usually up in ten seconds, but the September runs hold passing
  19  |  * attempts of 85 and 101 seconds and every failure died at the 30-second
  20  |  * assertion clock with the skeleton still showing. Reading the page before it
  21  |  * has settled is what turned this scenario flaky, and a click sent while the
  22  |  * meshes are still being built hangs until the runner is free again.
  23  |  *
  24  |  * The spinner leaves when the meshes have arrived, not when they are painted:
  25  |  * the painting is what holds the thread, so the page is also asked to answer
  26  |  * (`untilResponsive`) before a test touches it, and again before every flip of
  27  |  * the switch, which repaints the whole brain in the other colouring.
  28  |  */
  29  | const SETTLES_WITHIN = 150_000;
  30  | 
  31  | /** Flips the count/density switch once the page can take the click. */
  32  | async function flip(page: Page): Promise<void> {
  33  |   await untilResponsive(page, SETTLES_WITHIN);
  34  |   await atlasPanel(page).countOrDensity.click(NO_NAVIGATION);
  35  | }
  36  | 
  37  | test.describe.configure({ lock: WHOLE_BRAIN_SCENE });
  38  | 
  39  | test.describe('The atlas and its neuron counts', () => {
  40  |   test.beforeEach(async ({ page, workspace }) => {
  41  |     // Over the ninety-second budget at eight workers, for the reasons above.
  42  |     test.slow();
  43  | 
  44  |     await page.goto(await mouseAtlasRoute(workspace.labId, workspace.projectId));
  45  | 
  46  |     const atlas = atlasPanel(page);
  47  |     await expect(atlas.view).toBeVisible();
  48  |     // Both halves of the page, together, so a test starts on a page that has
  49  |     // nothing left to draw and the budget above is the whole wait. The spinner
  50  |     // is counted rather than expected hidden: it is simply gone once the meshes
  51  |     // are painted, and there is nothing to be strict about.
  52  |     await Promise.all([
  53  |       // Or the panel's own "failed", so a fetch the app gave up on is reported
  54  |       // the moment it shows rather than as the counter never arriving.
> 55  |       expect(atlas.counter.or(atlas.compositionFailed)).toBeVisible({ timeout: SETTLES_WITHIN }),
      |                                                         ^ Error: expect(locator).toBeVisible() failed
  56  |       expect(atlas.viewLoading).toHaveCount(0, { timeout: SETTLES_WITHIN }),
  57  |     ]);
  58  |     if (await atlas.compositionFailed.isVisible()) {
  59  |       throw new Error(
  60  |         `The composition panel gave up: "${await atlas.compositionFailed.innerText()}".`
  61  |       );
  62  |     }
  63  |     await untilResponsive(page, SETTLES_WITHIN);
  64  |   });
  65  | 
  66  |   test(
  67  |     "The 3D view opens with the region's neuron count",
  68  |     { tag: AUTHENTICATED },
  69  |     async ({ page }) => {
  70  |       const atlas = atlasPanel(page);
  71  | 
  72  |       await expect(atlas.view).toBeVisible();
  73  |       await expect(atlas.counter).toBeVisible();
  74  |       await expect(atlas.counter).toHaveText(A_COUNT);
  75  |       await expect(atlas.resetCamera).toBeVisible();
  76  |     }
  77  |   );
  78  | 
  79  |   test('The switch turns the count into a density', { tag: AUTHENTICATED }, async ({ page }) => {
  80  |     const atlas = atlasPanel(page);
  81  | 
  82  |     await expect(atlas.counter).toHaveText(A_COUNT);
  83  |     const noted = await figure(page);
  84  | 
  85  |     await flip(page);
  86  | 
  87  |     await expect(atlas.countOrDensity).toHaveAttribute('aria-checked', 'true');
  88  |     await expect(atlas.counter).toHaveText(A_DENSITY);
  89  |     expect(await figure(page)).not.toBe(noted);
  90  |   });
  91  | 
  92  |   test(
  93  |     'The switch turns the density back into a count',
  94  |     { tag: AUTHENTICATED },
  95  |     async ({ page }) => {
  96  |       const atlas = atlasPanel(page);
  97  | 
  98  |       await expect(atlas.counter).toHaveText(A_COUNT);
  99  |       const noted = await figure(page);
  100 | 
  101 |       await flip(page);
  102 |       await expect(atlas.counter).toHaveText(A_DENSITY);
  103 | 
  104 |       await flip(page);
  105 | 
  106 |       await expect(atlas.countOrDensity).toHaveAttribute('aria-checked', 'false');
  107 |       await expect(atlas.counter).toHaveText(A_COUNT);
  108 |       expect(await figure(page)).toBe(noted);
  109 |     }
  110 |   );
  111 | 
  112 |   test('The region is broken down by cell type', { tag: AUTHENTICATED }, async ({ page }) => {
  113 |     const atlas = atlasPanel(page);
  114 | 
  115 |     await expect(atlas.composition).toBeVisible();
  116 |     await expect(atlas.composition).toContainText('M-TYPES');
  117 | 
  118 |     // Each cell type is listed with the number of cells beside it.
  119 |     await expect(atlas.composition).toHaveText(/[A-Z][\w-]*\s*[\d,]+/);
  120 |   });
  121 | });
  122 | 
```