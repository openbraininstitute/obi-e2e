# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/workflows/build-synaptome/build-synaptome.spec.ts >> Synaptome build >> A project with no credits can still generate a campaign
- Location: scenarios/workflows/build-synaptome/build-synaptome.spec.ts:61:2

# Error details

```
Error: expect(locator).toBeEnabled() failed

Locator:  getByTestId('scan-config-tab-results')
Expected: enabled
Received: disabled
Timeout:  30000ms

Call log:
  - Expect "to.be.enabled" with timeout 30000ms
  - waiting for getByTestId('scan-config-tab-results')
    63 × locator resolved to <button disabled role="tab" type="button" tabindex="-1" aria-disabled="true" aria-selected="false" id="_r_8_-tab-results" aria-controls="_r_8_-panel" data-testid="scan-config-tab-results" class="group relative z-10 flex h-full w-full min-w-0 items-center gap-2 overflow-hidden rounded-t-[1.5rem] px-3 text-left outline-none transition-colors pb-2 text-neutral-4 cursor-not-allowed opacity-60 hover:text-neutral-4">…</button>
       - unexpected value "disabled"

```

```yaml
- tab "results" [disabled]
```

# Test source

```ts
  1   | import { NO_NAVIGATION } from '@fixtures/interactions';
  2   | import { loadSeed, notDeployedHere, runsOnThisDeployment } from '@fixtures/scan-config';
  3   | import { scanConfigWords } from '@fixtures/scan-config/activities';
  4   | import { addLocationsFromViewer, ScanConfigDriver } from '@fixtures/scan-config/driver';
  5   | import { campaignTags, campaignTimeout, runCampaign } from '@fixtures/steps/campaign';
  6   | import { pretendNoCredits } from '@fixtures/steps/credits';
  7   | import { enableFeature } from '@fixtures/steps/feature-flags';
  8   | import { chooseEntities, openWorkflowsHub, startWorkflow } from '@fixtures/steps/workflows';
  9   | import { CREDITS } from '@fixtures/tags';
  10  | import { expect, test } from '@fixtures/test';
  11  | import { scanConfigEditor } from '@locators/scan-config';
  12  | import { morphologyLocations, morphologyViewer } from '@locators/viewer';
  13  | import { lowCredits } from '@locators/workflows';
  14  | import type { Page } from '@playwright/test';
  15  | 
  16  | const fixture = loadSeed(import.meta.dir);
  17  | const words = scanConfigWords[fixture.activity];
  18  | const simpleCase = firstCase(fixture);
  19  | 
  20  | test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));
  21  | 
  22  | test.describe.configure({ timeout: campaignTimeout(fixture) });
  23  | 
  24  | /** Starts the workflow and picks the ME-model, leaving the form open. */
  25  | async function openEditor(page: Page): Promise<void> {
  26  |   await startWorkflow(page, fixture.activity, fixture.workflow);
  27  | 
  28  |   const missing = await chooseEntities(page, fixture.selection);
  29  |   test.skip(missing !== null, missing ?? '');
  30  | 
  31  |   await expect(page).toHaveURL(new RegExp(`/configure/${fixture.workflow.type}/`));
  32  | }
  33  | 
  34  | /** Adds an Explicit Morphology Locations strategy, so its panel shows. */
  35  | async function addExplicitLocations(page: Page): Promise<void> {
  36  |   const editor = scanConfigEditor(page);
  37  | 
  38  |   await editor.rootElement('morphology_locations').click(NO_NAVIGATION);
  39  |   await editor.addEntry('morphology_locations').click(NO_NAVIGATION);
  40  |   await editor.variant('ExplicitMorphologyLocations').click(NO_NAVIGATION);
  41  | 
  42  |   await expect(morphologyLocations(page).panel).toBeVisible();
  43  | }
  44  | 
  45  | test.describe('Synaptome build', () => {
  46  |   /* The flag goes on before the first load: the hub draws the card disabled otherwise. */
  47  |   test.beforeEach(async ({ page, context, workspace, baseURL }) => {
  48  |     const flag = fixture.requires?.featureFlag;
  49  |     if (flag && baseURL) await enableFeature(context, flag, baseURL);
  50  | 
  51  |     await openWorkflowsHub(page, workspace);
  52  |   });
  53  | 
  54  |   test('The form will not launch until it is complete', { tag: CREDITS }, async ({ page }) => {
  55  |     await openEditor(page);
  56  | 
  57  |     await expect(scanConfigEditor(page).submit).toHaveText(words.generate);
  58  |     await expect(scanConfigEditor(page).submit).toBeDisabled();
  59  |   });
  60  | 
  61  |   test(
  62  |     'A project with no credits can still generate a campaign',
  63  |     { tag: CREDITS },
  64  |     async ({ page, workspace }) => {
  65  |       const editor = scanConfigEditor(page);
  66  | 
  67  |       await openEditor(page);
  68  |       await pretendNoCredits(page, workspace.projectId);
  69  |       await page.reload({ waitUntil: 'domcontentloaded' });
  70  | 
  71  |       await expect(editor.submit).toBeVisible();
  72  | 
  73  |       await new ScanConfigDriver(page).apply(simpleCase);
  74  | 
  75  |       await expect(editor.submit).toHaveText(words.generate);
  76  |       await expect(editor.submit).toBeEnabled();
  77  | 
  78  |       await editor.submit.click(NO_NAVIGATION);
  79  | 
  80  |       await expect(lowCredits(page).notice).toBeHidden();
  81  | 
> 82  |       await expect(editor.tab(words.resultsTab)).toBeEnabled();
      |                                                 ^ Error: expect(locator).toBeEnabled() failed
  83  |       await expect(editor.submit).toHaveText(words.newCampaign);
  84  |     }
  85  |   );
  86  | 
  87  |   for (const configuration of fixture.cases) {
  88  |     test(
  89  |       `Generate a build campaign and launch it: ${configuration.name}`,
  90  |       { tag: campaignTags(configuration) },
  91  |       async ({ page }) => {
  92  |         await openEditor(page);
  93  |         await runCampaign(page, fixture, configuration);
  94  |       }
  95  |     );
  96  |   }
  97  | 
  98  |   test('Clicking a neurite adds a location', { tag: CREDITS }, async ({ page }) => {
  99  |     const locations = morphologyLocations(page);
  100 | 
  101 |     await openEditor(page);
  102 |     await addExplicitLocations(page);
  103 | 
  104 |     await expect(locations.rows).toHaveCount(0);
  105 | 
  106 |     await addLocationsFromViewer(page, 2);
  107 | 
  108 |     await expect(locations.rows).toHaveCount(2);
  109 |     await expect(locations.sectionId(0)).not.toHaveValue('');
  110 |     await expect(locations.sectionId(0)).toBeDisabled();
  111 |     await expect(locations.offset(0)).toBeEnabled();
  112 |   });
  113 | 
  114 |   test('An offset stays inside its section', { tag: CREDITS }, async ({ page }) => {
  115 |     const locations = morphologyLocations(page);
  116 | 
  117 |     await openEditor(page);
  118 |     await addExplicitLocations(page);
  119 |     await addLocationsFromViewer(page, 1);
  120 | 
  121 |     await locations.offset(0).fill('0.5');
  122 |     await locations.offset(0).blur();
  123 |     await expect(locations.offset(0)).toHaveValue('0.50');
  124 | 
  125 |     await locations.offset(0).fill('1.4');
  126 |     await locations.offset(0).blur();
  127 |     await expect(locations.offset(0)).toHaveValue('1.00');
  128 | 
  129 |     await locations.offset(0).fill('-0.3');
  130 |     await locations.offset(0).blur();
  131 |     await expect(locations.offset(0)).toHaveValue('0.00');
  132 |   });
  133 | 
  134 |   test('A synapse group keeps its last location', { tag: CREDITS }, async ({ page }) => {
  135 |     const locations = morphologyLocations(page);
  136 | 
  137 |     await openEditor(page);
  138 |     await addExplicitLocations(page);
  139 |     await addLocationsFromViewer(page, 2);
  140 | 
  141 |     await locations.remove(0).click(NO_NAVIGATION);
  142 | 
  143 |     await expect(locations.rows).toHaveCount(1);
  144 |     await expect(locations.remove(0)).toHaveCount(0);
  145 |   });
  146 | 
  147 |   test('Look at the morphology as a dendrogram and back', { tag: CREDITS }, async ({ page }) => {
  148 |     const viewer = morphologyViewer(page);
  149 | 
  150 |     await openEditor(page);
  151 |     await expect(viewer.scene).toBeVisible();
  152 | 
  153 |     await expect(viewer.mode.visualization).toHaveAttribute('aria-pressed', 'true');
  154 |     await expect(viewer.mode.dendrogram).toHaveAttribute('aria-pressed', 'false');
  155 | 
  156 |     await viewer.mode.dendrogram.click(NO_NAVIGATION);
  157 | 
  158 |     await expect(viewer.mode.dendrogram).toHaveAttribute('aria-pressed', 'true');
  159 |     await expect(viewer.mode.visualization).toHaveAttribute('aria-pressed', 'false');
  160 | 
  161 |     await viewer.mode.visualization.click(NO_NAVIGATION);
  162 | 
  163 |     await expect(viewer.mode.visualization).toHaveAttribute('aria-pressed', 'true');
  164 |   });
  165 | 
  166 |   test('Turn the axon on and off', { tag: CREDITS }, async ({ page }) => {
  167 |     const viewer = morphologyViewer(page);
  168 | 
  169 |     await openEditor(page);
  170 |     await expect(viewer.scene).toBeVisible();
  171 | 
  172 |     await viewer.settings.click(NO_NAVIGATION);
  173 | 
  174 |     await expect(viewer.toggle.axons).toBeVisible();
  175 |     await expect(viewer.toggle.axons).not.toBeChecked();
  176 | 
  177 |     await viewer.toggle.axons.click(NO_NAVIGATION);
  178 | 
  179 |     await expect(viewer.toggle.axons).toBeChecked();
  180 | 
  181 |     await viewer.toggle.axons.click(NO_NAVIGATION);
  182 | 
```