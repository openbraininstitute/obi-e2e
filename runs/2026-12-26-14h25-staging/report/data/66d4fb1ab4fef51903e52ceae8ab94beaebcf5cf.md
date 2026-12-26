# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/workflows/process-em-mesh-skeletonization/process-em-mesh-skeletonization.spec.ts >> EM mesh skeletonization >> Generate a skeletonization campaign and launch it: one public mesh, its spines removed from the skeleton
- Location: scenarios/workflows/process-em-mesh-skeletonization/process-em-mesh-skeletonization.spec.ts:41:5

# Error details

```
Error: The click never took: the page did not answer it.

click: Timeout 5000ms exceeded.
Call log:
  - waiting for getByTestId('visibility-toggle-public').visible()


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
        - link "Coins 1995.50" [ref=e27] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/credits
          - img "Coins"
          - generic [ref=e28]: "1995.50"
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
      - navigation "Breadcrumb" [ref=e62]:
        - list [ref=e63]:
          - listitem [ref=e64]:
            - link "EM mesh skeletonization data processing" [ref=e65] [cursor=pointer]:
              - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/4f5ff81c-1670-4f55-8194-b573683eba45/workflows?activity=process&type=skeletonization_campaign
          - listitem [aria-hidden] [ref=e66]
          - listitem [ref=e69]:
            - generic [ref=e70]: Select EM meshes
      - generic [ref=e72]:
        - generic [ref=e74]:
          - generic [ref=e75]:
            - tablist [ref=e78]:
              - tab "Public" [selected] [ref=e79] [cursor=pointer]
              - tab "Project" [ref=e81] [cursor=pointer]
            - generic [ref=e83]:
              - generic [ref=e84]:
                - button "Close search" [ref=e85] [cursor=pointer]
                - textbox "Search" [active] [ref=e90]:
                  - /placeholder: Search for entities…
              - button "Filters" [ref=e91] [cursor=pointer]
              - button "Columns" [ref=e96] [cursor=pointer]
          - grid [ref=e105]:
            - rowgroup [ref=e106]:
              - row [ref=e107]:
                - columnheader "Column with Header Selection" [ref=e108]:
                  - checkbox "Column with Header Selection" [ref=e109] [cursor=pointer]
            - rowgroup [ref=e110]:
              - row [ref=e111]:
                - columnheader "Name Filter Name" [ref=e112]:
                  - generic [ref=e114]:
                    - button "Name" [ref=e115] [cursor=pointer]
                    - button "Filter Name" [ref=e120] [cursor=pointer]
                - columnheader "Brain region Filter Brain region" [ref=e123]:
                  - generic [ref=e125]:
                    - button "Brain region" [ref=e126] [cursor=pointer]
                    - button "Filter Brain region" [ref=e131] [cursor=pointer]
                - columnheader "Species Filter Species" [ref=e134]:
                  - generic [ref=e136]:
                    - button "Species" [ref=e137] [cursor=pointer]
                    - button "Filter Species" [ref=e142] [cursor=pointer]
                - columnheader "Version Filter Version" [ref=e145]:
                  - generic [ref=e147]:
                    - button "Version" [ref=e148] [cursor=pointer]
                    - button "Filter Version" [ref=e153] [cursor=pointer]
                - columnheader "Dataset Filter Dataset" [ref=e156]:
                  - generic [ref=e158]:
                    - button "Dataset" [ref=e159] [cursor=pointer]
                    - button "Filter Dataset" [ref=e164] [cursor=pointer]
                - columnheader "Registration date Filter Registration date" [ref=e167]:
                  - generic [ref=e169]:
                    - button "Registration date" [ref=e170] [cursor=pointer]
                    - button "Filter Registration date" [ref=e175] [cursor=pointer]
                - columnheader "Lifecycle status Filter Lifecycle status" [ref=e178]:
                  - generic [ref=e180]:
                    - button "Lifecycle status" [ref=e181]
                    - button "Filter Lifecycle status" [ref=e183] [cursor=pointer]
            - rowgroup [ref=e186]:
              - row [ref=e187] [cursor=pointer]:
                - gridcell [ref=e188]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e189]
              - row [ref=e190] [cursor=pointer]:
                - gridcell [ref=e191]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e192]
              - row [ref=e193] [cursor=pointer]:
                - gridcell [ref=e194]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e195]
              - row [ref=e196] [cursor=pointer]:
                - gridcell [ref=e197]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e198]
              - row [ref=e199] [cursor=pointer]:
                - gridcell [ref=e200]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e201]
              - row [ref=e202] [cursor=pointer]:
                - gridcell [ref=e203]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e204]
              - row [ref=e205] [cursor=pointer]:
                - gridcell [ref=e206]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e207]
              - row [ref=e208] [cursor=pointer]:
                - gridcell [ref=e209]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e210]
              - row [ref=e211] [cursor=pointer]:
                - gridcell [ref=e212]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e213]
              - row [ref=e214] [cursor=pointer]:
                - gridcell [ref=e215]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e216]
              - row [ref=e217] [cursor=pointer]:
                - gridcell [ref=e218]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e219]
              - row [ref=e220] [cursor=pointer]:
                - gridcell [ref=e221]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e222]
              - row [ref=e223] [cursor=pointer]:
                - gridcell [ref=e224]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e225]
              - row [ref=e226] [cursor=pointer]:
                - gridcell [ref=e227]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e228]
              - row [ref=e229] [cursor=pointer]:
                - gridcell [ref=e230]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e231]
            - rowgroup [ref=e232]:
              - row [ref=e233] [cursor=pointer]:
                - gridcell "h01_v20210601_7052969349" [ref=e234]
                - gridcell "Temporal lobe" [ref=e235]
                - gridcell "Homo sapiens" [ref=e236]
                - gridcell "20210601" [ref=e237]
                - gridcell "H01 Dataset (Human Female)" [ref=e238]
                - gridcell "Jul 8, 2026" [ref=e240]
                - gridcell "Active" [ref=e241]
              - row [ref=e243] [cursor=pointer]:
                - gridcell "h01_v20210601_3680152874" [ref=e244]
                - gridcell "Temporal lobe" [ref=e245]
                - gridcell "Homo sapiens" [ref=e246]
                - gridcell "20210601" [ref=e247]
                - gridcell "H01 Dataset (Human Female)" [ref=e248]
                - gridcell "Jul 8, 2026" [ref=e250]
                - gridcell "Active" [ref=e251]
              - row [ref=e253] [cursor=pointer]:
                - gridcell "h01_v20210601_2889815798" [ref=e254]
                - gridcell "Temporal lobe" [ref=e255]
                - gridcell "Homo sapiens" [ref=e256]
                - gridcell "20210601" [ref=e257]
                - gridcell "H01 Dataset (Human Female)" [ref=e258]
                - gridcell "Jul 8, 2026" [ref=e260]
                - gridcell "Active" [ref=e261]
              - row [ref=e263] [cursor=pointer]:
                - gridcell "h01_v20210601_3751392341" [ref=e264]
                - gridcell "Temporal lobe" [ref=e265]
                - gridcell "Homo sapiens" [ref=e266]
                - gridcell "20210601" [ref=e267]
                - gridcell "H01 Dataset (Human Female)" [ref=e268]
                - gridcell "Jul 8, 2026" [ref=e270]
                - gridcell "Active" [ref=e271]
              - row [ref=e273] [cursor=pointer]:
                - gridcell "h01_v20210601_5832764277" [ref=e274]
                - gridcell "Temporal lobe" [ref=e275]
                - gridcell "Homo sapiens" [ref=e276]
                - gridcell "20210601" [ref=e277]
                - gridcell "H01 Dataset (Human Female)" [ref=e278]
                - gridcell "Jul 8, 2026" [ref=e280]
                - gridcell "Active" [ref=e281]
              - row [ref=e283] [cursor=pointer]:
                - gridcell "h01_v20210601_5061320552" [ref=e284]
                - gridcell "Temporal lobe" [ref=e285]
                - gridcell "Homo sapiens" [ref=e286]
                - gridcell "20210601" [ref=e287]
                - gridcell "H01 Dataset (Human Female)" [ref=e288]
                - gridcell "Jul 8, 2026" [ref=e290]
                - gridcell "Active" [ref=e291]
              - row [ref=e293] [cursor=pointer]:
                - gridcell "h01_v20210601_3432315514" [ref=e294]
                - gridcell "Temporal lobe" [ref=e295]
                - gridcell "Homo sapiens" [ref=e296]
                - gridcell "20210601" [ref=e297]
                - gridcell "H01 Dataset (Human Female)" [ref=e298]
                - gridcell "Jul 8, 2026" [ref=e300]
                - gridcell "Active" [ref=e301]
              - row [ref=e303] [cursor=pointer]:
                - gridcell "h01_v20210601_5352961465" [ref=e304]
                - gridcell "Temporal lobe" [ref=e305]
                - gridcell "Homo sapiens" [ref=e306]
                - gridcell "20210601" [ref=e307]
                - gridcell "H01 Dataset (Human Female)" [ref=e308]
                - gridcell "Jul 8, 2026" [ref=e310]
                - gridcell "Active" [ref=e311]
              - row [ref=e313] [cursor=pointer]:
                - gridcell "h01_v20210601_2903686765" [ref=e314]
                - gridcell "Temporal lobe" [ref=e315]
                - gridcell "Homo sapiens" [ref=e316]
                - gridcell "20210601" [ref=e317]
                - gridcell "H01 Dataset (Human Female)" [ref=e318]
                - gridcell "Jul 8, 2026" [ref=e320]
                - gridcell "Active" [ref=e321]
              - row [ref=e323] [cursor=pointer]:
                - gridcell "h01_v20210601_4260528559" [ref=e324]
                - gridcell "Temporal lobe" [ref=e325]
                - gridcell "Homo sapiens" [ref=e326]
                - gridcell "20210601" [ref=e327]
                - gridcell "H01 Dataset (Human Female)" [ref=e328]
                - gridcell "Jul 8, 2026" [ref=e330]
                - gridcell "Active" [ref=e331]
              - row [ref=e333] [cursor=pointer]:
                - gridcell "h01_v20210601_7196644737" [ref=e334]
                - gridcell "Temporal lobe" [ref=e335]
                - gridcell "Homo sapiens" [ref=e336]
                - gridcell "20210601" [ref=e337]
                - gridcell "H01 Dataset (Human Female)" [ref=e338]
                - gridcell "Jul 8, 2026" [ref=e340]
                - gridcell "Active" [ref=e341]
              - row [ref=e343] [cursor=pointer]:
                - gridcell "h01_v20210601_2074305737" [ref=e344]
                - gridcell "Temporal lobe" [ref=e345]
                - gridcell "Homo sapiens" [ref=e346]
                - gridcell "20210601" [ref=e347]
                - gridcell "H01 Dataset (Human Female)" [ref=e348]
                - gridcell "Jul 8, 2026" [ref=e350]
                - gridcell "Active" [ref=e351]
              - row [ref=e353] [cursor=pointer]:
                - gridcell "h01_v20210601_4582188328" [ref=e354]
                - gridcell "Temporal lobe" [ref=e355]
                - gridcell "Homo sapiens" [ref=e356]
                - gridcell "20210601" [ref=e357]
                - gridcell "H01 Dataset (Human Female)" [ref=e358]
                - gridcell "Jul 8, 2026" [ref=e360]
                - gridcell "Active" [ref=e361]
              - row [ref=e363] [cursor=pointer]:
                - gridcell "h01_v20210601_620880207" [ref=e364]
                - gridcell "Temporal lobe" [ref=e365]
                - gridcell "Homo sapiens" [ref=e366]
                - gridcell "20210601" [ref=e367]
                - gridcell "H01 Dataset (Human Female)" [ref=e368]
                - gridcell "Jul 8, 2026" [ref=e370]
                - gridcell "Active" [ref=e371]
              - row [ref=e373] [cursor=pointer]:
                - gridcell "h01_v20210601_3111823553" [ref=e374]
                - gridcell "Temporal lobe" [ref=e375]
                - gridcell "Homo sapiens" [ref=e376]
                - gridcell "20210601" [ref=e377]
                - gridcell "H01 Dataset (Human Female)" [ref=e378]
                - gridcell "Jul 8, 2026" [ref=e380]
                - gridcell "Active" [ref=e381]
            - rowgroup
            - rowgroup
            - rowgroup
            - rowgroup
          - generic [ref=e390]:
            - generic [ref=e391]:
              - list [ref=e392]:
                - listitem "Previous Page" [ref=e393]:
                  - button [disabled] [ref=e394]:
                    - img "left" [ref=e395]
                - listitem "1" [ref=e398] [cursor=pointer]
                - listitem "2" [ref=e400] [cursor=pointer]
                - listitem "3" [ref=e402] [cursor=pointer]
                - listitem "4" [ref=e404] [cursor=pointer]
                - listitem "5" [ref=e406] [cursor=pointer]
                - listitem "Next 5 Pages" [ref=e408] [cursor=pointer]:
                  - generic [ref=e410]:
                    - img "double-right" [ref=e411]
                    - generic [ref=e414]: •••
                - listitem "92" [ref=e415] [cursor=pointer]
                - listitem "Next Page" [ref=e417] [cursor=pointer]:
                  - button [ref=e418]:
                    - img "right" [ref=e419]
              - combobox [ref=e422] [cursor=pointer]:
                - generic: 30 / page
            - generic [ref=e423]: 2,739 results
        - generic [ref=e425]:
          - button "Use selection" [disabled]
    - button "expand AI assistant" [ref=e427] [cursor=pointer]:
      - generic [ref=e430]: OBI Assistant
  - alert [ref=e431]: Category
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