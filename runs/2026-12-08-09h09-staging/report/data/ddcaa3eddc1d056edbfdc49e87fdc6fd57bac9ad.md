# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/workflows/process-em-mesh-skeletonization/process-em-mesh-skeletonization.spec.ts >> EM mesh skeletonization >> Generate a skeletonization campaign and launch it: one public mesh, without the raw spines
- Location: scenarios/workflows/process-em-mesh-skeletonization/process-em-mesh-skeletonization.spec.ts:41:4

# Error details

```
Error: The editor renders no field "spines_voxel_size" in block "initialize". It renders: nothing.
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e7]:
    - generic [ref=e9]:
      - generic [ref=e10]:
        - menubar "t1/e2e-48022593679-1" [ref=e13]:
          - button "CI Test User" [ref=e14] [cursor=pointer]:
            - img "UserFilled" [ref=e15]
          - button [ref=e19] [cursor=pointer]:
            - heading "t1" [level=3] [ref=e20]
          - button "e2e-48022593679-1" [ref=e23] [cursor=pointer]
          - button "toggle-workspace-panel" [ref=e24] [cursor=pointer]
        - link "Coins 1985.50" [ref=e27] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/a31147c3-b78d-4e32-9114-c0e2b16a4aef/credits
          - img "Coins"
          - generic [ref=e28]: "1985.50"
      - generic [ref=e29]:
        - link "Home" [ref=e32] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/a31147c3-b78d-4e32-9114-c0e2b16a4aef
          - img "Home"
        - link "Data Explore" [ref=e35] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/a31147c3-b78d-4e32-9114-c0e2b16a4aef/data
          - generic [ref=e36]: Data
          - img "Explore"
        - link "Workflows Workflow" [ref=e39] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/a31147c3-b78d-4e32-9114-c0e2b16a4aef/workflows
          - generic [ref=e40]: Workflows
          - img "Workflow"
        - link "Notebooks Notebook" [ref=e43] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/a31147c3-b78d-4e32-9114-c0e2b16a4aef/notebooks
          - generic [ref=e44]: Notebooks
          - img "Notebook"
        - link "Reports" [ref=e47] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/a31147c3-b78d-4e32-9114-c0e2b16a4aef/reports
        - generic [ref=e50]:
          - link [ref=e51] [cursor=pointer]:
            - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/a31147c3-b78d-4e32-9114-c0e2b16a4aef/help
          - generic [ref=e52]: Help
        - generic [ref=e54]:
          - generic [ref=e55] [cursor=pointer]:
            - img "Feedback star"
          - generic [ref=e56]: Feedback
    - generic [ref=e60]:
      - tablist "process workflow" [ref=e62]:
        - tab "configuration" [selected] [ref=e67] [cursor=pointer]
        - tab "skeletonizations" [disabled] [ref=e75]
        - navigation "Breadcrumb" [ref=e83]:
          - list [ref=e84]:
            - listitem [ref=e85]:
              - link "Process data" [ref=e86] [cursor=pointer]:
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/a31147c3-b78d-4e32-9114-c0e2b16a4aef/workflows?activity=process
            - listitem [ref=e87]
            - listitem [ref=e90]:
              - link "EM mesh skeletonization" [ref=e91] [cursor=pointer]:
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/a31147c3-b78d-4e32-9114-c0e2b16a4aef/workflows?activity=process&type=skeletonization_campaign
            - listitem [ref=e92]
            - listitem [ref=e95]:
              - generic [ref=e97]:
                - generic [ref=e98]: h01_v20210601_70
                - generic [ref=e99]: "52969349"
      - tabpanel "configuration" [ref=e100]:
        - generic [ref=e104]:
          - form "Configuration" [ref=e105]:
            - generic [ref=e107]:
              - generic [ref=e109]:
                - generic [ref=e110]:
                  - heading "Setup" [level=4] [ref=e111]
                  - button "Ask AI" [ref=e112] [cursor=pointer]
                - button "Info" [ref=e119] [cursor=pointer]
                - button "Initialization" [ref=e124] [cursor=pointer]
              - button "Generate skeletonization(s)" [ref=e127] [cursor=pointer]
            - generic [ref=e132]:
              - generic [ref=e133]:
                - generic [ref=e134]: Initialization
                - button "Close" [ref=e135] [cursor=pointer]:
                  - img "close" [ref=e136]
              - paragraph [ref=e140]: Parameters for initializing the skeletonization.
              - generic [ref=e141]:
                - generic [ref=e142]:
                  - generic [ref=e143]: EM cell mesh
                  - group "EM cell mesh" [ref=e146]:
                    - generic [ref=e148]:
                      - generic [ref=e149]: 1 selected
                      - button "h01_v20210601_7052969349 EM MESH" [ref=e151] [cursor=pointer]:
                        - generic [ref=e152]: h01_v20210601_7052969349
                        - generic [ref=e154]: EM MESH
                      - button "Add em mesh to scan plus" [ref=e156] [cursor=pointer]:
                        - generic [ref=e157]: Add em mesh to scan
                        - img "plus" [ref=e159]
                - generic [ref=e163]:
                  - generic [ref=e164]:
                    - generic [ref=e165]: Neuron voxel size
                    - generic [ref=e166]: μm
                  - group "Neuron voxel size" [ref=e168]:
                    - generic [ref=e170]:
                      - spinbutton [active] [ref=e173]: "0.1"
                      - button "Scan over several values" [ref=e175] [cursor=pointer]
                - generic [ref=e178]:
                  - generic [ref=e179]: Remove spines from skeleton
                  - checkbox "Remove spines from skeleton" [checked] [ref=e186] [cursor=pointer]
                - generic [ref=e188]:
                  - generic [ref=e189]: Repair slicing artifacts
                  - checkbox "Repair slicing artifacts" [ref=e196] [cursor=pointer]
          - generic [ref=e204]:
            - heading "h01_v20210601_7052969349" [level=1] [ref=e206]
            - generic [ref=e207]:
              - generic [ref=e208]: Neuron
              - generic [ref=e213]:
                - generic:
                  - generic [ref=e216]:
                    - generic [ref=e217]:
                      - button "Full screen" [ref=e218] [cursor=pointer]
                      - button "Viewer settings" [ref=e221] [cursor=pointer]
                    - button "Re-centre view" [ref=e224] [cursor=pointer]
                  - 'button "Colour: Cobalt" [disabled] [ref=e229]':
                    - generic [ref=e230]: Colour
                    - generic [ref=e232]: Cobalt
                  - generic:
                    - status:
                      - generic:
                        - text: Downloading
                        - generic: 0.0 / 6.0 MB
                  - generic:
                    - button "View from +X" [ref=e235] [cursor=pointer]: X
                    - button "View from +Y" [ref=e236] [cursor=pointer]: "Y"
                    - button "View from +Z" [ref=e237] [cursor=pointer]: Z
                    - button "View from −X" [ref=e238] [cursor=pointer]
                    - button "View from −Y" [ref=e239] [cursor=pointer]
                    - button "View from −Z" [ref=e240] [cursor=pointer]
                  - generic: Hold Ctrl + scroll to zoom
              - generic [ref=e241]:
                - generic [ref=e242]:
                  - generic [ref=e243]: Brain Region
                  - generic [ref=e244]: Temporal lobe
                - generic [ref=e245]:
                  - generic [ref=e246]: Species
                  - generic [ref=e247]: Homo sapiens
                - generic [ref=e248]:
                  - generic [ref=e249]: M-Type
                  - generic [ref=e250]: —
                - generic [ref=e251]:
                  - generic [ref=e252]: License
                  - generic [ref=e253]: —
                - generic [ref=e254]:
                  - generic [ref=e255]: Lifecycle status
                  - generic [ref=e256]: Active
            - generic [ref=e258]:
              - button "Copy ID" [ref=e259] [cursor=pointer]
              - button "Download" [ref=e261] [cursor=pointer]:
                - img "Download"
              - button "View details" [ref=e262] [cursor=pointer]
    - button "expand AI assistant" [ref=e264] [cursor=pointer]:
      - generic [ref=e267]: OBI Assistant
  - alert [ref=e268]
  - generic [ref=e270]:
    - paragraph [ref=e272]: Neuron reconstruction resolution in micrometers.
    - tooltip [ref=e273]:
      - paragraph [ref=e275]: Neuron reconstruction resolution in micrometers.
```

# Test source

```ts
  129 |       await expect(this.editor.variants.first()).toBeVisible({
  130 |         timeout: 5_000,
  131 |       });
  132 |     }, `The editor never offered anything to add to "${rootElement}".`).toPass({
  133 |       timeout: 60_000,
  134 |     });
  135 |   }
  136 | 
  137 |   private async fillDictionary(
  138 |     rootElement: string,
  139 |     entries: Record<string, unknown>
  140 |   ): Promise<void> {
  141 |     for (const [key, entry] of Object.entries(entries)) {
  142 |       if (!isRecord(entry) || typeof entry.type !== 'string') {
  143 |         throw new Error(`Entry "${rootElement}.${key}" must carry a "type".`);
  144 |       }
  145 | 
  146 |       await this.addAnEntry(rootElement);
  147 | 
  148 |       const title = typeof entry.$variant === 'string' ? entry.$variant : undefined;
  149 |       const variant = this.editor.variant(entry.type);
  150 |       const offered = await variant
  151 |         .waitFor({ state: 'visible' })
  152 |         .then(() => true)
  153 |         .catch(() => false);
  154 |       if (!offered) {
  155 |         // Reading the page can fail too, when the page is what went wrong.
  156 |         const choices = await this.editor.variants.allInnerTexts().catch(() => []);
  157 |         throw new Error(
  158 |           `The "${rootElement}" chooser offers no "${title ?? entry.type}". It offers: ` +
  159 |             `${choices.join(', ') || 'nothing, and could not be read at all'}. ` +
  160 |             'Name the one to pick with "$variant" in the fixture.'
  161 |         );
  162 |       }
  163 |       /*
  164 |        * The editor disables a variant the circuit does not support, and it
  165 |        * reads support from a call of its own. When that call fails the card
  166 |        * stays disabled for good, with nothing on the page to say so, and a
  167 |        * plain click reports thirty seconds of "element is not enabled".
  168 |        */
  169 |       await expect(
  170 |         variant,
  171 |         `The "${title ?? entry.type}" card is offered but disabled, so it cannot be picked. ` +
  172 |           'The editor disables a variant the circuit does not support — check whether the ' +
  173 |           'circuit properties call failed.'
  174 |       ).toBeEnabled();
  175 | 
  176 |       /*
  177 |        * The chooser can close between being read and being clicked: once on CI
  178 |        * the click then waited out its whole timeout for a card no longer on the
  179 |        * page. A click that lands creates the entry, so only a card that has
  180 |        * gone sends the driver back to "add".
  181 |        */
  182 |       await expect(
  183 |         async () => {
  184 |           if (!(await variant.isVisible())) await this.addAnEntry(rootElement);
  185 |           await variant.click({ ...NO_NAVIGATION, timeout: 5_000 });
  186 |         },
  187 |         `The "${title ?? entry.type}" card left the chooser before it could be picked.`
  188 |       ).toPass({
  189 |         timeout: 60_000,
  190 |       });
  191 | 
  192 |       const created = await this.selectedEntryName(rootElement);
  193 |       this.entryNames.set(`${rootElement}/${key}`, created);
  194 | 
  195 |       await this.fillBlock(this.editor.block(), entry, rootElement);
  196 |     }
  197 |   }
  198 | 
  199 |   private async selectedEntryName(rootElement: string): Promise<string> {
  200 |     let name = '';
  201 | 
  202 |     await expect(async () => {
  203 |       const entries = this.editor.entriesOf(rootElement);
  204 |       const count = await entries.count();
  205 |       expect(count).toBeGreaterThan(0);
  206 |       name = (await entries.nth(count - 1).innerText()).trim();
  207 |       expect(name).not.toBe('');
  208 |     }).toPass();
  209 | 
  210 |     return name;
  211 |   }
  212 | 
  213 |   private async fillBlock(
  214 |     block: Locator,
  215 |     values: Record<string, unknown>,
  216 |     rootElement: string
  217 |   ): Promise<void> {
  218 |     await expect(block).toBeVisible();
  219 | 
  220 |     for (const [key, value] of Object.entries(values)) {
  221 |       if (key === 'type' || key === '$variant') continue;
  222 | 
  223 |       const field = scanConfigField(block, key);
  224 |       if ((await field.count()) === 0) {
  225 |         const offered = await block
  226 |           .locator('[title]')
  227 |           .allInnerTexts()
  228 |           .catch(() => []);
> 229 |         throw new Error(
      |                  ^ Error: The editor renders no field "spines_voxel_size" in block "initialize". It renders: nothing.
  230 |           `The editor renders no field "${key}" in block "${rootElement}". ` +
  231 |             `It renders: ${offered.join(', ') || 'nothing'}.`
  232 |         );
  233 |       }
  234 | 
  235 |       const uiElement = await uiElementOf(field.first());
  236 |       await this.setField(field.first(), uiElement, value, `${rootElement}.${key}`);
  237 |     }
  238 |   }
  239 | 
  240 |   private async setField(
  241 |     field: Locator,
  242 |     uiElement: string | null,
  243 |     value: unknown,
  244 |     at: string
  245 |   ): Promise<void> {
  246 |     switch (uiElement) {
  247 |       case ScanConfigUiElement.StringInput:
  248 |         await scanConfigControl(field).fill(String(value));
  249 |         return;
  250 | 
  251 |       case ScanConfigUiElement.BooleanInput: {
  252 |         const checkbox = field.getByRole('checkbox');
  253 |         if (value === true) await checkbox.check(NO_NAVIGATION);
  254 |         else await checkbox.uncheck(NO_NAVIGATION);
  255 |         return;
  256 |       }
  257 | 
  258 |       case ScanConfigUiElement.FloatParameterSweep:
  259 |       case ScanConfigUiElement.IntParameterSweep:
  260 |         await this.setSweep(field, value, at);
  261 |         return;
  262 | 
  263 |       case ScanConfigUiElement.FloatOptional:
  264 |         await this.setOptionalNumber(field, value);
  265 |         return;
  266 | 
  267 |       case ScanConfigUiElement.StringSelectionEnhanced:
  268 |       case ScanConfigUiElement.Reference:
  269 |       case ScanConfigUiElement.EntityPropertyDropdown:
  270 |         await this.setSelection(field, value, at);
  271 |         return;
  272 | 
  273 |       // A task result is picked from the same catalogue a model is, as one row.
  274 |       case ScanConfigUiElement.ModelSelectorSingle:
  275 |       case ScanConfigUiElement.TaskResultSelector:
  276 |         await this.pickModel(field, value, at);
  277 |         return;
  278 | 
  279 |       case ScanConfigUiElement.EtypeSelector:
  280 |         await this.pickEType(field, value, at);
  281 |         return;
  282 | 
  283 |       case ScanConfigUiElement.SelectEFeaturesByProtocol:
  284 |         await this.selectProtocols(field, value, at);
  285 |         return;
  286 | 
  287 |       case ScanConfigUiElement.MorphologyLocationSelection:
  288 |         await this.setMorphologyLocations(value, at);
  289 |         return;
  290 | 
  291 |       case ScanConfigUiElement.MorphologySectionTypeSelection:
  292 |         await this.setSectionTypes(field, value, at);
  293 |         return;
  294 | 
  295 |       case ScanConfigUiElement.NeuronPropertyFilter:
  296 |         await this.setPropertyFilter(field, value, at);
  297 |         return;
  298 | 
  299 |       // What the browse step already chose arrives filled in, and a fixture that
  300 |       // names nothing leaves it that way.
  301 |       case ScanConfigUiElement.ModelIdentifier:
  302 |         return;
  303 | 
  304 |       case ScanConfigUiElement.ModelIdentifierMultiple:
  305 |         if (value === null || value === undefined) return;
  306 |         await this.pickEntities(field, value, at);
  307 |         return;
  308 | 
  309 |       default:
  310 |         throw new Error(
  311 |           `${at}: the editor rendered ui_element "${uiElement ?? 'none'}", which this driver ` +
  312 |             'does not know how to set. Add a case rather than skipping it.'
  313 |         );
  314 |     }
  315 |   }
  316 | 
  317 |   /** A number that can be left unset: null clears it. Not a sweep — there is nothing to expand. */
  318 |   private async setOptionalNumber(field: Locator, value: unknown): Promise<void> {
  319 |     if (value === undefined) return;
  320 | 
  321 |     const number = scanConfigOptionalNumber(field);
  322 | 
  323 |     if (value === null) {
  324 |       await number.clear.click(NO_NAVIGATION);
  325 |       return;
  326 |     }
  327 | 
  328 |     await number.value.fill(String(value));
  329 |   }
```