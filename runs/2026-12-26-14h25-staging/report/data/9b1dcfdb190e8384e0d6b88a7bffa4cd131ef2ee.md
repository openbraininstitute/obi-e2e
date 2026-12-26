# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/virtual-labs/notebooks/notebooks.spec.ts >> Notebooks >> Switching to my project's notebooks
- Location: scenarios/virtual-labs/notebooks/notebooks.spec.ts:132:3

# Error details

```
Error: The click never took: the page did not answer it.

click: Timeout 5000ms exceeded.
Call log:
  - waiting for getByTestId('visibility-toggle-private').visible()


Call Log:
- Timeout 45000ms exceeded while waiting on the predicate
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
      - generic [ref=e59]:
        - tablist [ref=e62]:
          - tab "Public" [selected] [ref=e63] [cursor=pointer]
          - tab "Project" [ref=e65] [cursor=pointer]
        - button "Open JupyterHub Jupyter hub down" [ref=e68] [cursor=pointer]:
          - generic [ref=e69]: Open JupyterHub
          - img "Jupyter hub" [ref=e70]
          - img "down" [ref=e71]
      - generic [ref=e74]:
        - complementary [ref=e75]:
          - navigation [ref=e76]:
            - button "Notebooks 42 of 42" [ref=e77] [cursor=pointer]:
              - generic [ref=e78]: Notebooks
              - generic [ref=e80]:
                - generic [ref=e81]: "42"
                - generic [ref=e82]: of
                - generic [ref=e83]: "42"
            - button "Results 0 of 0" [ref=e84] [cursor=pointer]:
              - generic [ref=e85]: Results
              - generic [ref=e87]:
                - generic [ref=e88]: "0"
                - generic [ref=e89]: of
                - generic [ref=e90]: "0"
        - generic [ref=e92]:
          - generic [ref=e94]:
            - generic [ref=e95]:
              - button "Close search" [ref=e96] [cursor=pointer]
              - textbox "Search" [active] [ref=e101]:
                - /placeholder: Search for entities…
            - button "Columns" [ref=e102] [cursor=pointer]
          - grid [ref=e111]:
            - rowgroup [ref=e112]:
              - row [ref=e113]:
                - columnheader "Name Filter Name" [ref=e114]:
                  - generic [ref=e116]:
                    - button "Name" [ref=e117] [cursor=pointer]
                    - button "Filter Name" [ref=e122] [cursor=pointer]
                - columnheader "Description" [ref=e125]:
                  - button "Description" [ref=e128]
                - columnheader "Scale" [ref=e130]:
                  - button "Scale" [ref=e133]
                - columnheader "Contributors Filter Contributors" [ref=e135]:
                  - generic [ref=e137]:
                    - button "Contributors" [ref=e138]
                    - button "Filter Contributors" [ref=e140] [cursor=pointer]
                - columnheader "Registration date Filter Registration date" [ref=e143]:
                  - generic [ref=e145]:
                    - button "Registration date" [ref=e146] [cursor=pointer]
                    - button "Filter Registration date" [ref=e151] [cursor=pointer]
                - columnheader "Lifecycle status Filter Lifecycle status" [ref=e154]:
                  - generic [ref=e156]:
                    - button "Lifecycle status" [ref=e157]
                    - button "Filter Lifecycle status" [ref=e159] [cursor=pointer]
            - rowgroup [ref=e162]:
              - row [ref=e163] [cursor=pointer]:
                - gridcell "Explore a circuit simulation campaign" [ref=e164]
                - gridcell [ref=e165]:
                  - generic [ref=e166]:
                    - paragraph [ref=e167]: "Loads the spikes of any circuit simulation campaign: point or detailed neurons, one or several node populations, any stimuli, and a scan over any number of parameters. On the platform it links the mounted files rather than downloading them. It shows the neurons and the circuit's connectivity, then the spikes: a raster of every simulation, an interactive raster with the stimuli and recorded traces, statistics of any selection of neurons across the scan, and tables, rasters and histograms by group."
                    - button "Show the full description" [ref=e168]
                - gridcell "Circuit" [ref=e171]
                - gridcell "Open Brain Institute, Lausanne, Switzerland 1 more contributors" [ref=e172]:
                  - generic [ref=e173]:
                    - generic [ref=e174]: Open Brain Institute, Lausanne, Switzerland
                    - button "1 more contributors" [ref=e175]: "+1"
                - gridcell "Oct 22, 2026" [ref=e176]
                - gridcell "Active" [ref=e177]
              - row [ref=e179] [cursor=pointer]:
                - gridcell "Load spiking output of a circuit simulation campaign" [ref=e180]
                - gridcell [ref=e181]:
                  - generic [ref=e182]:
                    - paragraph [ref=e183]: Notebook for downloading the spiking output of a successfully run simulation campaign. Instead of downloading the entire circuit along with it, only its connectivity matrix is downloaded and loaded using Connectome-Utilities.
                    - button "Show the full description" [ref=e184]
                - gridcell "Circuit" [ref=e187]
                - gridcell "Open Brain Institute, Lausanne, Switzerland 2 more contributors" [ref=e188]:
                  - generic [ref=e189]:
                    - generic [ref=e190]: Open Brain Institute, Lausanne, Switzerland
                    - button "2 more contributors" [ref=e191]: "+2"
                - gridcell "Oct 10, 2026" [ref=e192]
                - gridcell "Active" [ref=e193]
              - row [ref=e195] [cursor=pointer]:
                - gridcell "Visualize and test synapse mapping" [ref=e196]
                - gridcell [ref=e197]:
                  - generic [ref=e198]:
                    - paragraph [ref=e199]: "In this notebook we select, download and visualize an `EM synaptome`. That is: a skeleton representation of a single neuron from an electron microscopic dense tissue reconstruction, plus the spines on its surface, individually extracted, plus all afferent synapses onto the neuron, mapped to individual spines, shafts or the soma."
                    - button "Show the full description" [ref=e200]
                - gridcell "Cellular" [ref=e203]
                - gridcell "Open Brain Institute, Lausanne, Switzerland 1 more contributors" [ref=e204]:
                  - generic [ref=e205]:
                    - generic [ref=e206]: Open Brain Institute, Lausanne, Switzerland
                    - button "1 more contributors" [ref=e207]: "+1"
                - gridcell "Jun 23, 2026" [ref=e208]
                - gridcell "Active" [ref=e209]
              - row [ref=e211] [cursor=pointer]:
                - gridcell "Calculate neuron 'f-factor'." [ref=e212]
                - gridcell [ref=e213]:
                  - generic [ref=e214]:
                    - paragraph [ref=e215]: We calculate how spiny a neuron is. That is, by how much does the surface area of each part of the neuron increase through spines? **Please note that this notebook only works with CellMorphologies that have reconstructed spines**. You can create such morphologies by running our 'EM Cell Mesh Skeletonization' workflow!
                    - button "Show the full description" [ref=e216]
                - gridcell "Cellular" [ref=e219]
                - gridcell "Open Brain Institute, Lausanne, Switzerland 1 more contributors" [ref=e220]:
                  - generic [ref=e221]:
                    - generic [ref=e222]: Open Brain Institute, Lausanne, Switzerland
                    - button "1 more contributors" [ref=e223]: "+1"
                - gridcell "Jun 19, 2026" [ref=e224]
                - gridcell "Active" [ref=e225]
              - row [ref=e227] [cursor=pointer]:
                - gridcell "Visualize extracted spines and show head/neck annotation." [ref=e228]
                - gridcell [ref=e229]:
                  - generic [ref=e230]:
                    - paragraph [ref=e231]: In this notebook the user selects a cell morphology they built using the OBI skeletonization service. Then, a spine can be selected and it will be visualized including its head/neck classification.
                    - button "Show the full description" [ref=e232]
                - gridcell "Cellular" [ref=e235]
                - gridcell "Open Brain Institute, Lausanne, Switzerland 2 more contributors" [ref=e236]:
                  - generic [ref=e237]:
                    - generic [ref=e238]: Open Brain Institute, Lausanne, Switzerland
                    - button "2 more contributors" [ref=e239]: "+2"
                - gridcell "Jun 19, 2026" [ref=e240]
                - gridcell "Active" [ref=e241]
              - row [ref=e243] [cursor=pointer]:
                - gridcell "Circuit registration" [ref=e244]
                - gridcell [ref=e245]:
                  - generic [ref=e246]:
                    - paragraph [ref=e247]: This notebook allows a user to register a new SONATA circuit together with metadata as a private Circuit entity in the entitycore database. Additional circuit assets (connectivity matrix, basic connectivity plots, etc.) will be generated automatically upon upload.
                    - button "Show the full description" [ref=e248]
                - gridcell "Circuit" [ref=e251]
                - gridcell "Open Brain Institute, Lausanne, Switzerland 1 more contributors" [ref=e252]:
                  - generic [ref=e253]:
                    - generic [ref=e254]: Open Brain Institute, Lausanne, Switzerland
                    - button "1 more contributors" [ref=e255]: "+1"
                - gridcell "Jun 16, 2026" [ref=e256]
                - gridcell "Active" [ref=e257]
              - row [ref=e259] [cursor=pointer]:
                - gridcell "Analysis of theta oscillation" [ref=e260]
                - gridcell [ref=e261]:
                  - generic [ref=e262]:
                    - paragraph [ref=e263]: In this notebook, we analyze a simulation performed at the Blue Brain Project and published in Romani et al. (2024). The simulation is part of a larger campaign designed to identify the parameter conditions that best induce theta oscillations in a rat CA1 model. Here, we focus on the simulation corresponding to the best-performing conditions identified in that campaign.
                    - button "Show the full description" [ref=e264]
                - gridcell "Circuit" [ref=e267]
                - gridcell "Open Brain Institute, Lausanne, Switzerland 1 more contributors" [ref=e268]:
                  - generic [ref=e269]:
                    - generic [ref=e270]: Open Brain Institute, Lausanne, Switzerland
                    - button "1 more contributors" [ref=e271]: "+1"
                - gridcell "Jun 4, 2026" [ref=e272]
                - gridcell "Active" [ref=e273]
              - row [ref=e275] [cursor=pointer]:
                - gridcell "Visualize skeletonized neuronal morphologies including neuronal meshes and segmented spine meshes." [ref=e276]
                - gridcell [ref=e277]:
                  - generic [ref=e278]:
                    - paragraph [ref=e279]: In this notebook the user selects a skeletonized cell morphology for visualization and analysis. The morphology is visualized together with its corresponding EM mesh and segmented spine meshes (if available). The notebook also provides basic analysis of the morphology and its spines.
                    - button "Show the full description" [ref=e280]
                - gridcell "Cellular" [ref=e283]
                - gridcell "Open Brain Institute, Lausanne, Switzerland 2 more contributors" [ref=e284]:
                  - generic [ref=e285]:
                    - generic [ref=e286]: Open Brain Institute, Lausanne, Switzerland
                    - button "2 more contributors" [ref=e287]: "+2"
                - gridcell "Nov 20, 2025" [ref=e288]
                - gridcell "Active" [ref=e289]
              - row [ref=e291] [cursor=pointer]:
                - gridcell "Simulate Ion Channel" [ref=e292]
                - gridcell [ref=e293]:
                  - generic [ref=e294]:
                    - paragraph [ref=e295]: This notebook is used to simulate an Ion Channel Model built or regsitered on the Open Brain Institute Platform. The notebook intializes the Ion Channel Model into a single compartment cynlidrical soma and then simulates a voltage clamp experiment to show ion channel currents recorded at different voltages.
                    - button "Show the full description" [ref=e296]
                - gridcell "Subcellular" [ref=e299]
                - gridcell "Darshan Mandge" [ref=e300]
                - gridcell "Nov 17, 2025" [ref=e303]
                - gridcell "Active" [ref=e304]
              - row [ref=e306] [cursor=pointer]:
                - gridcell "BBP simulation campaign analysis - whisker deflections scan" [ref=e307]
                - gridcell [ref=e308]:
                  - generic [ref=e309]:
                    - paragraph [ref=e310]: "This notebook loads and analyzes a simulation campaign recorded at the Blue Brain Project (BBP) using the nbS1-O1-SM (Schneider-Mizell) circuit. The campaign consists of 72 simulations with whisker flick stimulation on VPM fibers, scanned over different values of calcium, Ornstein-Uhlenbeck std to mean ratio R_OU, in-vivo firing rate proportion P_FR, and percentage of VPM fibers. Related publication: Isbister et al., 2025 (DOI: 10.7554/eLife.99693.2)"
                    - button "Show the full description" [ref=e311]
                - gridcell "Circuit" [ref=e314]
                - gridcell "Open Brain Institute, Lausanne, Switzerland 2 more contributors" [ref=e315]:
                  - generic [ref=e316]:
                    - generic [ref=e317]: Open Brain Institute, Lausanne, Switzerland
                    - button "2 more contributors" [ref=e318]: "+2"
                - gridcell "Nov 14, 2025" [ref=e319]
                - gridcell "Active" [ref=e320]
              - row [ref=e322] [cursor=pointer]:
                - gridcell "Large-scale circuit connectivity analyses" [ref=e323]
                - gridcell [ref=e324]:
                  - generic [ref=e325]:
                    - paragraph [ref=e326]: This notebook teaches efficient coding schemes for large-scale connectivity analyses at cellular resolution (10k to 250k neurons).
                    - button "Show the full description" [ref=e327]
                - gridcell "Circuit" [ref=e330]
                - gridcell "Open Brain Institute, Lausanne, Switzerland 1 more contributors" [ref=e331]:
                  - generic [ref=e332]:
                    - generic [ref=e333]: Open Brain Institute, Lausanne, Switzerland
                    - button "1 more contributors" [ref=e334]: "+1"
                - gridcell "Nov 12, 2025" [ref=e335]
                - gridcell "Active" [ref=e336]
            - rowgroup
            - rowgroup
            - rowgroup
          - generic [ref=e341]:
            - generic [ref=e342]:
              - list [ref=e343]:
                - listitem "Previous Page" [ref=e344]:
                  - button [disabled] [ref=e345]:
                    - img "left" [ref=e346]
                - listitem "1" [ref=e349] [cursor=pointer]
                - listitem "2" [ref=e351] [cursor=pointer]
                - listitem "Next Page" [ref=e353] [cursor=pointer]:
                  - button [ref=e354]:
                    - img "right" [ref=e355]
              - combobox [ref=e358] [cursor=pointer]:
                - generic: 30 / page
            - generic [ref=e359]: 42 results
    - button "expand AI assistant" [ref=e362] [cursor=pointer]:
      - generic [ref=e365]: OBI Assistant
  - alert [ref=e366]
```

# Test source

```ts
  1   | /** Options we pass to clicks, a click that survives hydration, and a wait for a page that answers. */
  2   | 
  3   | import { expect, type Locator, type Page } from '@playwright/test';
  4   | 
  5   | /**
  6   |  * Add this to a click that stays on the same page.
  7   |  *
  8   |  * After a click, Playwright pauses to see whether a new page starts loading.
  9   |  * Our app is always loading something in the background, so that pause can last
  10  |  * the full 30 seconds and the click fails — even though the click worked.
  11  |  *
  12  |  * This option removes the pause.
  13  |  *
  14  |  * Yes: menus, tabs, dropdown options, checkboxes, a button that swaps a panel.
  15  |  *
  16  |  * No: anything that opens a new page — a workflow card, "Use model", a link to
  17  |  * a details page. There the pause is useful.
  18  |  *
  19  |  * Passing other options too: `click({ ...NO_NAVIGATION, force: true })`
  20  |  */
  21  | export const NO_NAVIGATION = { noWaitAfter: true } as const;
  22  | 
  23  | /**
  24  |  * Clicks `target` until `shows` is visible. Use it for the first click after a
  25  |  * page load.
  26  |  *
  27  |  * The server sends a button before React listens to it. A click in that window
  28  |  * does nothing and raises no error. Staging hydrates slowly enough to lose that
  29  |  * click on every run; main.preview mostly does not.
  30  |  *
  31  |  * Clicks again only while `shows` is hidden, so a toggle (picker, panel, menu)
  32  |  * never gets clicked shut. Each click waits 5s at most and each check 2s, and
  33  |  * the whole attempt gives up after 45s with "The click never took".
  34  |  *
  35  |  * `shows` must be what this click alone brings up: an open picker's first
  36  |  * option, the panel's input, the menu the category opens. An element already on
  37  |  * the page makes the helper return without clicking.
  38  |  *
  39  |  * Yes: pickers, panels, menus, a category that swaps the page's content.
  40  |  *
  41  |  * No: a click that opens a tab (wait for the `popup` inside `toPass`, as the
  42  |  * credits spec does), or one that leaves the page, which a retry would fire
  43  |  * again mid-navigation.
  44  |  *
  45  |  * `await clickUntil(filters.category, filters.options.first())`
  46  |  */
  47  | export async function clickUntil(target: Locator, shows: Locator): Promise<void> {
  48  |   await expect(async () => {
  49  |     if (!(await shows.isVisible())) await target.click({ ...NO_NAVIGATION, timeout: 5_000 });
  50  |     await expect(shows).toBeVisible({ timeout: 2_000 });
> 51  |   }, 'The click never took: the page did not answer it.').toPass({
      |                                                           ^ Error: The click never took: the page did not answer it.
  52  |     timeout: 45_000,
  53  |   });
  54  | }
  55  | 
  56  | /**
  57  |  * The test lock of the pages that paint a whole brain in WebGL. On a runner
  58  |  * with no GPU the painting is all CPU, and four of them at once (four workers,
  59  |  * four atlas tests) held a page's thread past every clock: a click was sent
  60  |  * and never handled, then passed on retry once its neighbours were done. One
  61  |  * at a time, and the other workers keep running everything else.
  62  |  *
  63  |  * `test.describe.configure({ lock: WHOLE_BRAIN_SCENE })`
  64  |  */
  65  | export const WHOLE_BRAIN_SCENE = 'whole-brain-scene';
  66  | 
  67  | /**
  68  |  * A frame this soon after the last is one from a thread that answers.
  69  |  *
  70  |  * Not one from a smooth page: the atlas alone draws 120 frames a second once
  71  |  * its spinner has gone, but four of them on one machine, or one on a runner
  72  |  * with no GPU, take longer than a smooth frame for every frame, and a click
  73  |  * still lands on such a page. What a click cannot survive is the thread held
  74  |  * outright — the runner's atlas answered nothing for over thirty seconds — and
  75  |  * half a second between frames tells the two apart.
  76  |  */
  77  | const IDLE_FRAME_GAP_MS = 500;
  78  | 
  79  | /**
  80  |  * Frames in a row that must come this soon: a page that paints in bursts
  81  |  * yields a frame or two between them, so one quick pair proves nothing.
  82  |  */
  83  | const IDLE_FRAMES = 5;
  84  | 
  85  | /**
  86  |  * Waits until the page draws five frames in succession: a main thread that
  87  |  * has finished whatever held it.
  88  |  *
  89  |  * A viewer that builds and paints meshes in WebGL does so on the main thread,
  90  |  * and on a runner with no GPU that holds the thread for tens of seconds after
  91  |  * its spinner has gone. While it is held, nothing answers: a locator does not
  92  |  * resolve, a click never finds its element "stable", and the action clock runs
  93  |  * out as if the element were missing. No wait on an element sees this coming,
  94  |  * since the element is there; only the thread itself says when it is free.
  95  |  *
  96  |  * Measured in the page, from `requestAnimationFrame`: a frame fires only once
  97  |  * the thread yields, so the gap between two is the time the thread was busy.
  98  |  * Resolves on the first `IDLE_FRAMES` in a row within `IDLE_FRAME_GAP_MS` of
  99  |  * each other, and fails with a plain reason when they never come within
  100 |  * `within` — never a timeout on the action that happened to run next.
  101 |  *
  102 |  * Use it right before an interaction with a page that paints heavily: a 3D
  103 |  * atlas, a circuit scene. A page that is already idle costs five frames.
  104 |  */
  105 | export async function untilResponsive(page: Page, within: number): Promise<void> {
  106 |   const idle = await page.evaluate(
  107 |     ({ gap, frames, deadline }) =>
  108 |       new Promise<boolean>((resolve) => {
  109 |         const end = performance.now() + deadline;
  110 |         let last = performance.now();
  111 |         let quick = 0;
  112 |         // The clock, not the frame's own timestamp: a frame the thread was late
  113 |         // for carries the time it was due, not the time it ran.
  114 |         const tick = () => {
  115 |           const now = performance.now();
  116 |           quick = now - last <= gap ? quick + 1 : 0;
  117 |           last = now;
  118 |           if (quick >= frames) resolve(true);
  119 |           else if (now > end) resolve(false);
  120 |           else requestAnimationFrame(tick);
  121 |         };
  122 |         requestAnimationFrame(tick);
  123 |       }),
  124 |     { gap: IDLE_FRAME_GAP_MS, frames: IDLE_FRAMES, deadline: within }
  125 |   );
  126 | 
  127 |   if (!idle) {
  128 |     throw new Error(
  129 |       `The page never came back: no ${IDLE_FRAMES} frames in a row within ` +
  130 |         `${IDLE_FRAME_GAP_MS} ms of each other in ${within} ms.`
  131 |     );
  132 |   }
  133 | }
  134 | 
```