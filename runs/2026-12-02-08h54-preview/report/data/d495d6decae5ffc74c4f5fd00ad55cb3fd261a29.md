# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/workflows/simulate-small-microcircuit/simulate-small-microcircuit.spec.ts >> Small microcircuit simulation >> The form will not launch until it is complete
- Location: scenarios/workflows/simulate-small-microcircuit/simulate-small-microcircuit.spec.ts:32:2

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
    46 × locator resolved to <button type="submit" data-testid="scan-config-submit" class="flex min-h-12.5 p-2 w-full items-center justify-center rounded-full ring-1 ring-black/5 text-base font-semibold text-balance bg-[linear-gradient(94.93deg,#389E0D_18.84%,#143805_116.7%)] shadow-[0_3px_8px_-1px_rgb(20_56_5/0.3)] transition-[scale] duration-200 ease-out motion-safe:hover:scale-[1.02] text-white">…</button>
       - unexpected value "enabled"

```

```yaml
- button "Generate simulation(s)"
```

# Test source

```ts
  1  | import { loadSeed, notDeployedHere, runsOnThisDeployment } from '@fixtures/scan-config';
  2  | import { scanConfigWords } from '@fixtures/scan-config/activities';
  3  | import { campaignTags, campaignTimeout, runCampaign } from '@fixtures/steps/campaign';
  4  | import { chooseEntities, openWorkflowsHub, startWorkflow } from '@fixtures/steps/workflows';
  5  | import { CREDITS } from '@fixtures/tags';
  6  | import { expect, test } from '@fixtures/test';
  7  | import { scanConfigEditor } from '@locators/scan-config';
  8  | import type { Page } from '@playwright/test';
  9  | 
  10 | const fixture = loadSeed(import.meta.dir);
  11 | const words = scanConfigWords[fixture.activity];
  12 | 
  13 | test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));
  14 | 
  15 | test.describe.configure({ timeout: campaignTimeout(fixture) });
  16 | 
  17 | /** Starts the workflow and picks the circuit, leaving the form open. */
  18 | async function openEditor(page: Page): Promise<void> {
  19 |   await startWorkflow(page, fixture.activity, fixture.workflow);
  20 | 
  21 |   const missing = await chooseEntities(page, fixture.selection);
  22 |   test.skip(missing !== null, missing ?? '');
  23 | 
  24 |   await expect(page).toHaveURL(new RegExp(`/configure/${fixture.workflow.type}/`));
  25 | }
  26 | 
  27 | test.describe('Small microcircuit simulation', () => {
  28 |   test.beforeEach(async ({ page, workspace }) => {
  29 |     await openWorkflowsHub(page, workspace);
  30 |   });
  31 | 
  32 |   test('The form will not launch until it is complete', { tag: CREDITS }, async ({ page }) => {
  33 |     await openEditor(page);
  34 | 
  35 |     await expect(scanConfigEditor(page).submit).toHaveText(words.generate);
> 36 |     await expect(scanConfigEditor(page).submit).toBeDisabled();
     |                                                ^ Error: expect(locator).toBeDisabled() failed
  37 |   });
  38 | 
  39 |   for (const configuration of fixture.cases) {
  40 |     test(
  41 |       `Generate a simulation campaign and launch it: ${configuration.name}`,
  42 |       { tag: campaignTags(configuration) },
  43 |       async ({ page }) => {
  44 |         await openEditor(page);
  45 |         await runCampaign(page, fixture, configuration);
  46 |       }
  47 |     );
  48 |   }
  49 | });
  50 | 
```