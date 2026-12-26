# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/workflows/extract-circuit/allen-v1/allen-v1.spec.ts >> Circuit extraction from Allen-V1 >> Generate an extraction campaign and launch it: the point neurons with IDs 80000 to 80019
- Location: scenarios/workflows/extract-circuit/allen-v1/allen-v1.spec.ts:51:5

# Error details

```
TimeoutError: focus: Timeout 30000ms exceeded.
Call log:
  - waiting for getByTestId(/^scan-config-block-/).and(locator('[data-scan-config-block]')).getByTestId('scan-config-field-neuron_ids').first().getByTestId('scan-config-neuron-ids-editor').getByRole('textbox', { name: 'Editor content' }).or(getByTestId(/^scan-config-block-/).and(locator('[data-scan-config-block]')).getByTestId('scan-config-field-neuron_ids').first().getByRole('textbox', { name: 'Editor content' }).locator('xpath=self::*[not(//*[@data-testid = "scan-config-neuron-ids-editor"])]'))

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e7]:
    - banner [ref=e9]:
      - menubar "t1/e2e-51079871538-1" [ref=e13]:
        - button "CI Test User" [ref=e14] [cursor=pointer]:
          - img "UserFilled" [ref=e15]
        - generic [ref=e19]:
          - button [ref=e20] [cursor=pointer]:
            - heading "t1" [level=3] [ref=e21]
          - button "e2e-51079871538-1" [ref=e22] [cursor=pointer]
      - navigation "Project" [ref=e23]:
        - link "Home" [ref=e25] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/7cd90965-f4dd-443e-b938-01a828e63af6
        - link "Learn" [ref=e28] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/7cd90965-f4dd-443e-b938-01a828e63af6/learn
        - link "Data" [ref=e30] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/7cd90965-f4dd-443e-b938-01a828e63af6/data
        - link "Workflows" [ref=e32] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/7cd90965-f4dd-443e-b938-01a828e63af6/workflows
        - link "Notebooks" [ref=e34] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/7cd90965-f4dd-443e-b938-01a828e63af6/notebooks/browse/analysis_notebook_template
        - link "Reports" [ref=e36] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/7cd90965-f4dd-443e-b938-01a828e63af6/reports
      - generic [ref=e37]:
        - link "Project credits 1985.50" [ref=e38] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/7cd90965-f4dd-443e-b938-01a828e63af6/credits
          - generic [ref=e47]: Project credits
          - generic: "1985.50"
        - button "Send Feedback" [ref=e48] [cursor=pointer]
        - button "Open AI Assistant" [ref=e49] [cursor=pointer]: AI
    - generic [ref=e57]:
      - tablist "extract workflow" [ref=e59]:
        - tab "configuration" [selected] [ref=e64] [cursor=pointer]
        - tab "extractions" [disabled] [ref=e72]
        - navigation "Breadcrumb" [ref=e80]:
          - list [ref=e81]:
            - listitem [ref=e82]:
              - link "Extract" [ref=e83] [cursor=pointer]:
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/7cd90965-f4dd-443e-b938-01a828e63af6/workflows?activity=extract
            - listitem [aria-hidden] [ref=e84]
            - listitem [ref=e87]:
              - link "Circuit" [ref=e88] [cursor=pointer]:
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/7cd90965-f4dd-443e-b938-01a828e63af6/workflows?activity=extract&type=circuit_extraction_campaign
            - listitem [aria-hidden] [ref=e89]
            - listitem [ref=e92]:
              - generic [ref=e93]: Allen-V1
      - tabpanel "configuration" [ref=e96]:
        - generic [ref=e100]:
          - form "Configuration" [ref=e101]:
            - generic [ref=e103]:
              - generic [ref=e104]:
                - generic [ref=e105]:
                  - heading "Setup" [level=4] [ref=e107]
                  - button "Info" [ref=e111] [cursor=pointer]
                  - button "Initialization" [ref=e116] [cursor=pointer]
                - generic [ref=e118]:
                  - heading "Circuit components" [level=4] [ref=e120]
                  - generic [ref=e121]:
                    - generic [ref=e122]:
                      - button "Neuron sets warning 1" [ref=e124] [cursor=pointer]:
                        - generic [ref=e125]: Neuron sets
                        - generic [ref=e126]:
                          - img "warning" [ref=e127]
                          - generic [ref=e130]: "1"
                      - button "Add neuron set" [ref=e133] [cursor=pointer]
                    - button "Neuron set 0 warning" [ref=e139] [cursor=pointer]:
                      - generic [ref=e140]: Neuron set 0
                      - img "warning" [ref=e144]
              - button "Generate extraction(s)" [disabled] [ref=e148]
            - generic [ref=e153]:
              - generic [ref=e154]:
                - generic [ref=e155]: By ID (point)
                - button "Close" [ref=e156] [cursor=pointer]:
                  - img "close" [ref=e157]
              - generic [ref=e160]:
                - paragraph [ref=e161]: Neuron set definition by providing a list of neuron IDs.
                - paragraph [ref=e162]: Resolved in one selected point neuron population.
              - generic [ref=e163]:
                - generic [ref=e164]:
                  - generic [ref=e165]: Population
                  - group "Population" [ref=e168]:
                    - generic [ref=e171]:
                      - combobox [ref=e173]
                      - generic [ref=e174]: point_process
                - generic [ref=e175]:
                  - generic [ref=e176]:
                    - generic [ref=e177]: Sample
                    - generic [ref=e178]: "%"
                  - group "Sample" [ref=e180]:
                    - generic [ref=e182]:
                      - spinbutton [ref=e185]: "100"
                      - button "Scan over several values" [ref=e187] [cursor=pointer]
                - generic [ref=e190]:
                  - generic [ref=e191]: Sample seed
                  - group "Sample seed" [ref=e194]:
                    - generic [ref=e196]:
                      - spinbutton [ref=e199]: "1"
                      - button "Scan over several values" [ref=e201] [cursor=pointer]
                - generic [ref=e204]:
                  - generic [ref=e205]: Neuron IDs
                  - group "Neuron IDs" [ref=e208]:
                    - generic [ref=e209]:
                      - generic [ref=e210]:
                        - button "down List 1" [expanded] [ref=e212] [cursor=pointer]:
                          - img "down" [ref=e213]
                          - generic [ref=e216]: List 1
                        - generic [ref=e219]:
                          - textbox "List 1 name" [ref=e220]:
                            - /placeholder: List 1
                            - text: List 1
                          - code [ref=e224]:
                            - generic [ref=e225]:
                              - textbox "Editor content" [ref=e226]
                              - textbox [aria-hidden] [ref=e227]
                              - generic [ref=e230]: "1"
                          - generic [ref=e239]:
                            - button "Cancel" [ref=e240] [cursor=pointer]
                            - button "Apply" [ref=e242] [cursor=pointer]
                        - paragraph [ref=e244]: Add at least one ID
                      - button "Add a list" [ref=e245] [cursor=pointer]
                  - generic [ref=e247]: Required
          - generic [ref=e255]:
            - generic:
              - generic [ref=e258]:
                - generic:
                  - generic:
                    - button "View from +X" [ref=e261] [cursor=pointer]: X
                    - button "View from +Y" [ref=e262] [cursor=pointer]: "Y"
                    - button "View from +Z" [ref=e263] [cursor=pointer]: Z
                    - button "View from −X" [ref=e264] [cursor=pointer]
                    - button "View from −Y" [ref=e265] [cursor=pointer]
                    - button "View from −Z" [ref=e266] [cursor=pointer]
                  - generic [aria-hidden]: Hold Ctrl + scroll to zoom
              - generic:
                - generic:
                  - generic [ref=e267]:
                    - generic [ref=e268]:
                      - button "3D visualization" [pressed] [ref=e269] [cursor=pointer]
                      - button "Circuit visualization" [ref=e272] [cursor=pointer]
                    - button "Show nodes table" [ref=e275] [cursor=pointer]
                    - button "Full screen" [ref=e278] [cursor=pointer]
                    - generic [ref=e281]:
                      - button "Viewer settings" [ref=e282] [cursor=pointer]
                      - button "Populations 2 of 3" [ref=e285] [cursor=pointer]:
                        - generic [ref=e288]: Populations
                        - generic [ref=e289]: 2 of 3
                  - button "Re-centre view" [ref=e293] [cursor=pointer]
                - button "Colour by All" [ref=e298] [cursor=pointer]:
                  - generic [ref=e299]: Colour by
                  - generic [ref=e300]: All
  - alert [ref=e303]: Allen-V1
  - generic [ref=e304]:
    - alert
    - alert
```

# Test source

```ts
  258 |     value: unknown,
  259 |     at: string
  260 |   ): Promise<void> {
  261 |     switch (uiElement) {
  262 |       case ScanConfigUiElement.StringInput:
  263 |         await scanConfigControl(field).fill(String(value));
  264 |         return;
  265 | 
  266 |       case ScanConfigUiElement.BooleanInput: {
  267 |         const checkbox = field.getByRole('checkbox');
  268 |         if (value === true) await checkbox.check(NO_NAVIGATION);
  269 |         else await checkbox.uncheck(NO_NAVIGATION);
  270 |         return;
  271 |       }
  272 | 
  273 |       case ScanConfigUiElement.FloatParameterSweep:
  274 |       case ScanConfigUiElement.IntParameterSweep:
  275 |         await this.setSweep(field, value, at);
  276 |         return;
  277 | 
  278 |       case ScanConfigUiElement.FloatOptional:
  279 |         await this.setOptionalNumber(field, value);
  280 |         return;
  281 | 
  282 |       case ScanConfigUiElement.StringSelectionEnhanced:
  283 |       case ScanConfigUiElement.Reference:
  284 |       case ScanConfigUiElement.EntityPropertyDropdown:
  285 |         await this.setSelection(field, value, at);
  286 |         return;
  287 | 
  288 |       // A task result is picked from the same catalogue a model is, as one row.
  289 |       case ScanConfigUiElement.ModelSelectorSingle:
  290 |       case ScanConfigUiElement.TaskResultSelector:
  291 |         await this.pickModel(field, value, at);
  292 |         return;
  293 | 
  294 |       case ScanConfigUiElement.EtypeSelector:
  295 |         await this.pickEType(field, value, at);
  296 |         return;
  297 | 
  298 |       case ScanConfigUiElement.SelectEFeaturesByProtocol:
  299 |         await this.selectProtocols(field, value, at);
  300 |         return;
  301 | 
  302 |       case ScanConfigUiElement.MorphologyLocationSelection:
  303 |         await this.setMorphologyLocations(value, at);
  304 |         return;
  305 | 
  306 |       case ScanConfigUiElement.MorphologySectionTypeSelection:
  307 |         await this.setSectionTypes(field, value, at);
  308 |         return;
  309 | 
  310 |       case ScanConfigUiElement.NeuronPropertyFilter:
  311 |         await this.setPropertyFilter(field, value, at);
  312 |         return;
  313 |       case ScanConfigUiElement.NeuronIds:
  314 |         await this.setNeuronIds(field, value, at);
  315 |         return;
  316 |       case ScanConfigUiElement.NeuronSetCombination:
  317 |         await this.setCombination(field, value, at);
  318 |         return;
  319 | 
  320 |       // What the browse step already chose arrives filled in, and a fixture that
  321 |       // names nothing leaves it that way.
  322 |       case ScanConfigUiElement.ModelIdentifier:
  323 |         return;
  324 | 
  325 |       case ScanConfigUiElement.ModelIdentifierMultiple:
  326 |         if (value === null || value === undefined) return;
  327 |         await this.pickEntities(field, value, at);
  328 |         return;
  329 | 
  330 |       default:
  331 |         throw new Error(
  332 |           `${at}: the editor rendered ui_element "${uiElement ?? 'none'}", which this driver ` +
  333 |             'does not know how to set. Add a case rather than skipping it.'
  334 |         );
  335 |     }
  336 |   }
  337 | 
  338 |   /**
  339 |    * Types the neuron IDs into the field's editor and applies them.
  340 |    *
  341 |    * The field then reads how many it holds, which is what proves the editor
  342 |    * took them: a list the editor could not read leaves "No IDs" or a lower count.
  343 |    */
  344 |   private async setNeuronIds(field: Locator, value: unknown, at: string): Promise<void> {
  345 |     if (
  346 |       !Array.isArray(value) ||
  347 |       value.length === 0 ||
  348 |       !value.every((id) => Number.isInteger(id) && id >= 0)
  349 |     ) {
  350 |       throw new Error(`${at}: needs a list of neuron IDs, such as [0] for the first neuron`);
  351 |     }
  352 |     // The field counts each ID once, so a repeated one would read as a wrong count.
  353 |     if (new Set(value).size !== value.length) {
  354 |       throw new Error(`${at}: names a neuron ID twice`);
  355 |     }
  356 |     const ids = scanConfigNeuronIds(field);
  357 |     await ids.edit.click(NO_NAVIGATION);
> 358 |     await ids.editor.focus();
      |                      ^ TimeoutError: focus: Timeout 30000ms exceeded.
  359 |     // Inserted in one event, not typed: under load the editor drops and reorders
  360 |     // keystrokes, and twenty five-digit IDs once came out as fifteen.
  361 |     await this.page.keyboard.insertText(value.join(', '));
  362 |     await ids.apply.click(NO_NAVIGATION);
  363 |     await expect(
  364 |       ids.count,
  365 |       `${at}: the field does not hold the ${value.length} IDs typed`
  366 |     ).toContainText(neuronIdCount(value.length));
  367 |   }
  368 | 
  369 |   /**
  370 |    * Adds one "Combine with" row per entry, `[<neuron set>, "union"]`, and picks
  371 |    * its neuron set. The operator is left at "Union", its default, and checked:
  372 |    * the dropdown draws its other choices with nothing but classes to tell them
  373 |    * apart, so a seed asking for another one is stopped rather than guessed at.
  374 |    */
  375 |   private async setCombination(field: Locator, value: unknown, at: string): Promise<void> {
  376 |     if (!Array.isArray(value) || value.length === 0) {
  377 |       throw new Error(`${at}: needs [[<neuron set>, "union"], …], one entry per operation`);
  378 |     }
  379 |     const combination = scanConfigCombination(field);
  380 |     for (const [index, entry] of value.entries()) {
  381 |       const where = `${at}[${index}]`;
  382 |       if (!Array.isArray(entry) || entry.length !== 2) {
  383 |         throw new Error(`${where}: needs [<neuron set>, "union"]`);
  384 |       }
  385 |       const [neuronSet, operation] = entry as [unknown, unknown];
  386 |       if (operation !== 'union') {
  387 |         throw new Error(
  388 |           `${where}: the driver sets "union" only, the operator's default; ` +
  389 |             `"${String(operation)}" needs a test id on the dropdown's choices first`
  390 |         );
  391 |       }
  392 |       await combination.add.click(NO_NAVIGATION);
  393 |       const row = combination.operation(index + 1);
  394 |       await expect(row, `${where}: pressing "Add operation" added no row.`).toBeVisible();
  395 |       await expect(combination.operator(row, 'Union')).toBeVisible();
  396 |       await this.setSelection(row, neuronSet, where);
  397 |     }
  398 |   }
  399 | 
  400 |   /** A number that can be left unset: null clears it. Not a sweep — there is nothing to expand. */
  401 |   private async setOptionalNumber(field: Locator, value: unknown): Promise<void> {
  402 |     if (value === undefined) return;
  403 | 
  404 |     const number = scanConfigOptionalNumber(field);
  405 | 
  406 |     if (value === null) {
  407 |       await number.clear.click(NO_NAVIGATION);
  408 |       return;
  409 |     }
  410 | 
  411 |     await number.value.fill(String(value));
  412 |   }
  413 | 
  414 |   private async setSweep(field: Locator, value: unknown, at: string): Promise<void> {
  415 |     if (value === null || value === undefined) return;
  416 | 
  417 |     if (!Array.isArray(value)) {
  418 |       await scanConfigSweepValues(field).first().fill(String(value));
  419 |       return;
  420 |     }
  421 | 
  422 |     if (typeof value[0] !== 'number') {
  423 |       throw new Error(`${at}: a sweep takes numbers, got ${JSON.stringify(value[0])}`);
  424 |     }
  425 | 
  426 |     if (value.length < 2) {
  427 |       throw new Error(`${at}: a sweep needs at least two values, got ${value.length}`);
  428 |     }
  429 | 
  430 |     const sweep = scanConfigSweep(field);
  431 |     const inputs = scanConfigSweepValues(field);
  432 |     await sweep.expand.click(NO_NAVIGATION);
  433 |     // Expanding opens the value already there plus one empty row (core-web-app
  434 |     // #2080, "one press is enough to start a scan"). Counting from one and
  435 |     // then pressing add once more leaves a row the seed never asked for.
  436 |     await expect(inputs).toHaveCount(2);
  437 |     for (let count = 2; count < value.length; count += 1) {
  438 |       await sweep.add.click(NO_NAVIGATION);
  439 |       await expect(inputs).toHaveCount(count + 1);
  440 |     }
  441 |     for (const [index, entry] of value.entries()) {
  442 |       await inputs.nth(index).fill(String(entry));
  443 |     }
  444 |   }
  445 | 
  446 |   private async setMorphologyLocations(value: unknown, at: string): Promise<void> {
  447 |     if (!Array.isArray(value)) {
  448 |       throw new Error(`${at}: explicit locations must be a list, one entry per location`);
  449 |     }
  450 | 
  451 |     const rows = morphologyLocations(this.page);
  452 |     await addLocationsFromViewer(this.page, value.length);
  453 |     await expect(rows.rows).toHaveCount(value.length);
  454 | 
  455 |     for (const [index, entry] of value.entries()) {
  456 |       if (!isRecord(entry) || typeof entry.offset !== 'number') {
  457 |         throw new Error(`${at}[${index}]: needs an "offset" between 0 and 1`);
  458 |       }
```