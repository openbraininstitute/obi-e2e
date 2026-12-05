# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/workflows/build-circuit-synaptic-physiology/build-circuit-synaptic-physiology.spec.ts >> Circuit synaptic physiology build >> The form will not launch until it is complete
- Location: scenarios/workflows/build-circuit-synaptic-physiology/build-circuit-synaptic-physiology.spec.ts:41:2

# Error details

```
Error: expect(locator).toBeDisabled() failed

Locator:  getByTestId('scan-config-submit')
Expected: disabled
Received: enabled
Timeout:  30000ms

Call log:
  - Expect "to.be.disabled" with timeout 30000ms
  - waiting for getByTestId('scan-config-submit')
    57 × locator resolved to <button type="submit" data-testid="scan-config-submit" class="flex min-h-12.5 p-2 w-full items-center justify-center rounded-full ring-1 ring-black/5 text-base font-semibold text-balance bg-[linear-gradient(94.93deg,#389E0D_18.84%,#143805_116.7%)] shadow-[0_3px_8px_-1px_rgb(20_56_5/0.3)] transition-[scale] duration-200 ease-out motion-safe:hover:scale-[1.02] text-white">…</button>
       - unexpected value "enabled"

```

```yaml
- button "Generate build(s)"
```

# Test source

```ts
  1  | import { loadSeed, notDeployedHere, runsOnThisDeployment } from '@fixtures/scan-config';
  2  | import { scanConfigWords } from '@fixtures/scan-config/activities';
  3  | import {
  4  |   campaignTags,
  5  |   campaignTimeout,
  6  |   registeredId,
  7  |   runCampaign,
  8  |   runForItsOutput,
  9  | } from '@fixtures/steps/campaign';
  10 | import { chooseEntities, openWorkflowsHub, startWorkflow } from '@fixtures/steps/workflows';
  11 | import { CREDITS } from '@fixtures/tags';
  12 | import { expect, test } from '@fixtures/test';
  13 | import { scanConfigEditor } from '@locators/scan-config';
  14 | import type { Page } from '@playwright/test';
  15 | 
  16 | const fixture = loadSeed(import.meta.dir);
  17 | const words = scanConfigWords[fixture.activity];
  18 | 
  19 | /** The Paired neurons simulation of what the first configuration builds. */
  20 | const simulation = loadSeed(import.meta.dir, 'simulation.json');
  21 | 
  22 | test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));
  23 | 
  24 | test.describe.configure({ timeout: campaignTimeout(fixture) });
  25 | 
  26 | /** Starts the workflow and picks the circuit, leaving the form open. */
  27 | async function openEditor(page: Page): Promise<void> {
  28 |   await startWorkflow(page, fixture.activity, fixture.workflow);
  29 | 
  30 |   const missing = await chooseEntities(page, fixture.selection);
  31 |   test.skip(missing !== null, missing ?? '');
  32 | 
  33 |   await expect(page).toHaveURL(new RegExp(`/configure/${fixture.workflow.type}/`));
  34 | }
  35 | 
  36 | test.describe('Circuit synaptic physiology build', () => {
  37 |   test.beforeEach(async ({ page, workspace }) => {
  38 |     await openWorkflowsHub(page, workspace);
  39 |   });
  40 | 
  41 |   test('The form will not launch until it is complete', { tag: CREDITS }, async ({ page }) => {
  42 |     await openEditor(page);
  43 | 
  44 |     await expect(scanConfigEditor(page).submit).toHaveText(words.generate);
> 45 |     await expect(scanConfigEditor(page).submit).toBeDisabled();
     |                                                ^ Error: expect(locator).toBeDisabled() failed
  46 |   });
  47 | 
  48 |   for (const configuration of fixture.cases) {
  49 |     test(
  50 |       `Generate a build campaign and launch it: ${configuration.name}`,
  51 |       { tag: campaignTags(configuration) },
  52 |       async ({ page }) => {
  53 |         await openEditor(page);
  54 |         await runCampaign(page, fixture, configuration);
  55 |       }
  56 |     );
  57 |   }
  58 | 
  59 |   test(
  60 |     'Simulate the circuit the build registered',
  61 |     { tag: CREDITS },
  62 |     async ({ page, workspace }) => {
  63 |       const [build] = fixture.cases;
  64 |       const [run] = simulation.cases;
  65 |       const [circuit] = simulation.selection.mode === 'single' ? simulation.selection.entities : [];
  66 |       if (!build || !run || !circuit) {
  67 |         throw new Error('The seed and simulation.json each need a configuration, and a circuit.');
  68 |       }
  69 | 
  70 |       // The build comes first, so the clock covers both runs.
  71 |       test.setTimeout(campaignTimeout(fixture) + campaignTimeout(simulation));
  72 | 
  73 |       await openEditor(page);
  74 |       await runForItsOutput(page, fixture, build);
  75 |       const circuitId = await registeredId(page, circuit);
  76 | 
  77 |       await openWorkflowsHub(page, workspace);
  78 |       await startWorkflow(page, simulation.activity, simulation.workflow);
  79 | 
  80 |       const missing = await chooseEntities(page, simulation.selection, circuitId);
  81 |       expect(
  82 |         missing,
  83 |         'The build registered the circuit, but Simulate does not offer it.'
  84 |       ).toBeNull();
  85 | 
  86 |       await runCampaign(page, simulation, run);
  87 |     }
  88 |   );
  89 | });
  90 | 
```