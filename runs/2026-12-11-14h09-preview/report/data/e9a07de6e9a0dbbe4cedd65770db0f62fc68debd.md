# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/workflows/build-synaptome/build-synaptome.spec.ts >> Synaptome build >> Generate a build campaign and launch it: one excitatory synapse group
- Location: scenarios/workflows/build-synaptome/build-synaptome.spec.ts:94:4

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator: getByTestId(/^scan-config-coordinate-/).first().getByTestId('scan-config-status')
Expected pattern: /^done$/i
Received string:  "error"
Timeout: 30000ms

Call log:
  - Expect "to.have.text" with timeout 30000ms
  - waiting for getByTestId(/^scan-config-coordinate-/).first().getByTestId('scan-config-status')
    63 × locator resolved to <span data-testid="scan-config-status" class="flex items-center rounded-full border px-4 py-1 text-sm capitalize tabular-nums transition-colors duration-300 bg-(--card-color) border-(--card-color)! text-white group-hover:border-(--card-color)/70! group-hover:text-white">error</span>
       - unexpected value "error"

```

```yaml
- text: error
```

# Test source

```ts
  110 | }
  111 | 
  112 | /** Time on the clock for the slowest case in a scenario. */
  113 | export function campaignTimeout(fixture: ScanConfigFixture): number {
  114 |   const slowest = Math.max(...fixture.cases.map(runMinutes));
  115 |   return (slowest + FORM_MINUTES) * 60_000;
  116 | }
  117 | 
  118 | /**
  119 |  * Fills the open form from one configuration, generates the campaign, launches
  120 |  * it, and follows it as far as the seed asks.
  121 |  *
  122 |  * A configuration that says what the finished run holds is followed to "done"
  123 |  * and read; one that says nothing only has to start; one marked `launch: false`
  124 |  * stops before it starts at all. See `keepCampaign` for how it survives a
  125 |  * reload.
  126 |  *
  127 |  * `afterFill` runs once the form is filled and before it is generated: a film
  128 |  * renames the blocks there, as a scientist would.
  129 |  */
  130 | export async function runCampaign(
  131 |   page: Page,
  132 |   fixture: ScanConfigFixture,
  133 |   configuration: ScanConfigCase,
  134 |   { afterFill }: { afterFill?: () => Promise<void> } = {}
  135 | ): Promise<void> {
  136 |   const editor = scanConfigEditor(page);
  137 |   const results = scanConfigResults(page);
  138 |   const words = scanConfigWords[fixture.activity];
  139 | 
  140 |   const campaign = await onOnePage(page, async () => {
  141 |     await new ScanConfigDriver(page).apply(configuration);
  142 |     await afterFill?.();
  143 | 
  144 |     await expect(editor.submit).toHaveText(words.generate);
  145 |     await expect(editor.submit).toBeEnabled();
  146 | 
  147 |     return await generateCampaign(page, editor.submit);
  148 |   });
  149 | 
  150 |   // The scenario reads the first coordinate, whatever the campaign holds.
  151 |   const status = results.coordinates.first().getByTestId('scan-config-status');
  152 | 
  153 |   await keepCampaign(page, campaign, words.resultsTab, async (step) => {
  154 |     await step(async () => {
  155 |       // The completed response carries the campaign ID, but the editor enables the
  156 |       // tab only once it has read the grid back: server work, so the call's clock.
  157 |       await expect(editor.tab(words.resultsTab)).toBeEnabled({ timeout: CALL_TIMEOUT });
  158 | 
  159 |       await expect(results.coordinates).toHaveCount(configuration.expect.coordinateCount);
  160 |       await expect(status).toHaveText(/^created$/i);
  161 | 
  162 |       await checkGeneratedFiles(page, configuration);
  163 |     });
  164 | 
  165 |     await step(async () => {
  166 |       // Back on the form, the button offers a new campaign rather than the same one again.
  167 |       await openTab(page, editor, CONFIGURATION_TAB);
  168 |       await expect(editor.submit).toHaveText(words.newCampaign);
  169 | 
  170 |       await openTab(page, editor, words.resultsTab);
  171 |       await expect(results.launch).toContainText(words.launch);
  172 |     });
  173 | 
  174 |     // A case the lab cannot afford to run stops with the button offered, unpressed.
  175 |     if (configuration.launch === false) return;
  176 | 
  177 |     // A case the service refuses to run stops where the refusal leaves it.
  178 |     const refusal = configuration.expect.refused;
  179 |     if (refusal !== undefined) {
  180 |       await step(() => launchRefused(page, fixture, configuration, refusal));
  181 |       await step(() =>
  182 |         expect(status, 'The launch was refused, yet the coordinate left "created".').toHaveText(
  183 |           /^created$/i
  184 |         )
  185 |       );
  186 |       return;
  187 |     }
  188 | 
  189 |     await launchOnce(page, fixture, configuration, step);
  190 | 
  191 |     await step(() =>
  192 |       expect(
  193 |         status,
  194 |         'The launch was accepted, but the coordinate never left "created".'
  195 |       ).not.toHaveText(/^created$/i)
  196 |     );
  197 | 
  198 |     if (!isFollowed(configuration)) return;
  199 | 
  200 |     // Each coordinate the seed names is followed to "done", then read on its
  201 |     // own: the results tab shows the files of the coordinate selected.
  202 |     const completed = configuration.expect.completed ?? [];
  203 |     for (const index of completed.keys()) {
  204 |       await waitForCampaign(coordinateStatus(page, index), runMinutes(configuration));
  205 |     }
  206 | 
  207 |     await step(async () => {
  208 |       for (const [index, run] of completed.entries()) {
  209 |         if (completed.length > 1) await showCoordinate(page, index, run);
> 210 |         await expect(coordinateStatus(page, index)).toHaveText(/^done$/i);
      |                                                    ^ Error: expect(locator).toHaveText(expected) failed
  211 |         await checkCompletedOutput(page, run);
  212 |       }
  213 |     });
  214 |   });
  215 | }
  216 | 
  217 | /** The status a coordinate reads, counting from the first the results tab lists. */
  218 | function coordinateStatus(page: Page, index: number): Locator {
  219 |   return scanConfigResults(page).coordinates.nth(index).getByTestId('scan-config-status');
  220 | }
  221 | 
  222 | /**
  223 |  * Selects one coordinate, so the results tab shows its files.
  224 |  *
  225 |  * Its own output is what says the click took: the entity its seed entry names
  226 |  * a card for, or else its first output besides the task log. Where the page
  227 |  * marks the selected card, that mark is waited for as well. That needs a name no other
  228 |  * coordinate's outputs share, which scanned values give their registrations.
  229 |  */
  230 | export async function showCoordinate(
  231 |   page: Page,
  232 |   index: number,
  233 |   run: ScanConfigCompleted
  234 | ): Promise<void> {
  235 |   const own =
  236 |     Object.keys(run.views ?? {})[0] ??
  237 |     run.outputs.find((name) => name !== LOG_FILE && !name.endsWith('*'));
  238 |   if (!own) {
  239 |     throw new Error(
  240 |       `Coordinate ${index + 1} names no output of its own to tell it from the others by.`
  241 |     );
  242 |   }
  243 |   const results = scanConfigResults(page);
  244 |   const card = results.coordinates.nth(index);
  245 |   // A deployment with core-web-app #2188 marks the selected card with
  246 |   // `aria-current`; one from before shows the selection by colour alone.
  247 |   const marks = (await results.coordinates.and(page.locator('[aria-current="true"]')).count()) > 0;
  248 |   await clickUntil(card, results.file(own));
  249 |   if (marks) {
  250 |     await expect(card, `Coordinate ${index + 1} never became the one shown.`).toHaveAttribute(
  251 |       'aria-current',
  252 |       'true'
  253 |     );
  254 |   }
  255 | }
  256 | 
  257 | /**
  258 |  * Runs a campaign for what it leaves behind rather than to test it: the
  259 |  * precondition of a case that works from its result, such as the e-features
  260 |  * an e-model optimization aims at, or the circuit a simulation runs.
  261 |  *
  262 |  * Nothing the campaign shows is checked — its own scenario does that — only
  263 |  * that each call behind a button is accepted and the run reaches "done".
  264 |  */
  265 | export async function runForItsOutput(
  266 |   page: Page,
  267 |   fixture: ScanConfigFixture,
  268 |   configuration: ScanConfigCase
  269 | ): Promise<void> {
  270 |   const editor = scanConfigEditor(page);
  271 |   const results = scanConfigResults(page);
  272 |   const words = scanConfigWords[fixture.activity];
  273 | 
  274 |   const campaign = await onOnePage(page, async () => {
  275 |     await new ScanConfigDriver(page).apply(configuration);
  276 |     await expect(editor.submit, `${fixture.name}: the form is still incomplete.`).toBeEnabled();
  277 | 
  278 |     return await generateCampaign(page, editor.submit);
  279 |   });
  280 | 
  281 |   const status = results.coordinates.first().getByTestId('scan-config-status');
  282 | 
  283 |   await keepCampaign(page, campaign, words.resultsTab, async (step) => {
  284 |     await step(async () => {
  285 |       await expect(editor.tab(words.resultsTab)).toBeEnabled({ timeout: CALL_TIMEOUT });
  286 |       await openTab(page, editor, words.resultsTab);
  287 |     });
  288 | 
  289 |     await launchOnce(page, fixture, configuration, step);
  290 | 
  291 |     await waitForCampaign(status, runMinutes(configuration));
  292 |     await step(() =>
  293 |       expect(status, `${fixture.name} ran, but did not finish.`).toHaveText(/^done$/i)
  294 |     );
  295 |   });
  296 | }
  297 | 
  298 | /**
  299 |  * The id of the entity a finished campaign registered under this name.
  300 |  *
  301 |  * Its card links to its details page, and that address ends with the id. The
  302 |  * lab and the project come earlier in it, and are ids too. A second workflow
  303 |  * picks the entity by this id, since every run of a build registers its copy
  304 |  * under the same name.
  305 |  */
  306 | export async function registeredId(page: Page, name: string): Promise<string> {
  307 |   const results = scanConfigResults(page);
  308 | 
  309 |   await results.file(name).click(NO_NAVIGATION);
  310 |   await expect(results.preview.entity.viewDetails).toBeVisible();
```