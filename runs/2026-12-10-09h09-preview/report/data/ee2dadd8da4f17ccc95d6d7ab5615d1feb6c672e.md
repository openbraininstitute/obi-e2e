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
        - menubar "t1/e2e-48508170110-1" [ref=e13]:
          - button "CI Test User" [ref=e14] [cursor=pointer]:
            - img "UserFilled" [ref=e15]
          - button [ref=e19] [cursor=pointer]:
            - heading "t1" [level=3] [ref=e20]
          - button "e2e-48508170110-1" [ref=e23] [cursor=pointer]
          - button "toggle-workspace-panel" [ref=e24] [cursor=pointer]
        - link "Coins 1985.50" [ref=e27] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/6431acb6-554d-4d4f-b7c5-3b26a3b58230/credits
          - img "Coins"
          - generic [ref=e28]: "1985.50"
      - generic [ref=e29]:
        - link "Home" [ref=e32] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/6431acb6-554d-4d4f-b7c5-3b26a3b58230
          - img "Home"
        - link "Data Explore" [ref=e35] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/6431acb6-554d-4d4f-b7c5-3b26a3b58230/data
          - generic [ref=e36]: Data
          - img "Explore"
        - link "Workflows Workflow" [ref=e39] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/6431acb6-554d-4d4f-b7c5-3b26a3b58230/workflows
          - generic [ref=e40]: Workflows
          - img "Workflow"
        - link "Notebooks Notebook" [ref=e43] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/6431acb6-554d-4d4f-b7c5-3b26a3b58230/notebooks
          - generic [ref=e44]: Notebooks
          - img "Notebook"
        - link "Reports" [ref=e47] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/6431acb6-554d-4d4f-b7c5-3b26a3b58230/reports
        - generic [ref=e50]:
          - link [ref=e51] [cursor=pointer]:
            - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/6431acb6-554d-4d4f-b7c5-3b26a3b58230/help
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
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/6431acb6-554d-4d4f-b7c5-3b26a3b58230/workflows?activity=process
            - listitem [ref=e87]
            - listitem [ref=e90]:
              - link "EM mesh skeletonization" [ref=e91] [cursor=pointer]:
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/6431acb6-554d-4d4f-b7c5-3b26a3b58230/workflows?activity=process&type=skeletonization_campaign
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
  136 |       await expect(this.editor.variants.first()).toBeVisible({
  137 |         timeout: 5_000,
  138 |       });
  139 |     }, `The editor never offered anything to add to "${rootElement}".`).toPass({
  140 |       timeout: 60_000,
  141 |     });
  142 |   }
  143 | 
  144 |   private async fillDictionary(
  145 |     rootElement: string,
  146 |     entries: Record<string, unknown>
  147 |   ): Promise<void> {
  148 |     for (const [key, entry] of Object.entries(entries)) {
  149 |       if (!isRecord(entry) || typeof entry.type !== 'string') {
  150 |         throw new Error(`Entry "${rootElement}.${key}" must carry a "type".`);
  151 |       }
  152 | 
  153 |       await this.addAnEntry(rootElement);
  154 | 
  155 |       const title = typeof entry.$variant === 'string' ? entry.$variant : undefined;
  156 |       const variant = this.editor.variant(entry.type);
  157 |       const offered = await variant
  158 |         .waitFor({ state: 'visible' })
  159 |         .then(() => true)
  160 |         .catch(() => false);
  161 |       if (!offered) {
  162 |         // Reading the page can fail too, when the page is what went wrong.
  163 |         const choices = await this.editor.variants.allInnerTexts().catch(() => []);
  164 |         throw new Error(
  165 |           `The "${rootElement}" chooser offers no "${title ?? entry.type}". It offers: ` +
  166 |             `${choices.join(', ') || 'nothing, and could not be read at all'}. ` +
  167 |             'Name the one to pick with "$variant" in the fixture.'
  168 |         );
  169 |       }
  170 |       /*
  171 |        * The editor disables a variant the circuit does not support, and it
  172 |        * reads support from a call of its own. When that call fails the card
  173 |        * stays disabled for good, with nothing on the page to say so, and a
  174 |        * plain click reports thirty seconds of "element is not enabled".
  175 |        */
  176 |       await expect(
  177 |         variant,
  178 |         `The "${title ?? entry.type}" card is offered but disabled, so it cannot be picked. ` +
  179 |           'The editor disables a variant the circuit does not support — check whether the ' +
  180 |           'circuit properties call failed.'
  181 |       ).toBeEnabled();
  182 | 
  183 |       /*
  184 |        * The chooser can close between being read and being clicked: once on CI
  185 |        * the click then waited out its whole timeout for a card no longer on the
  186 |        * page. A click that lands creates the entry, so only a card that has
  187 |        * gone sends the driver back to "add".
  188 |        */
  189 |       await expect(
  190 |         async () => {
  191 |           if (!(await variant.isVisible())) await this.addAnEntry(rootElement);
  192 |           await variant.click({ ...NO_NAVIGATION, timeout: 5_000 });
  193 |         },
  194 |         `The "${title ?? entry.type}" card left the chooser before it could be picked.`
  195 |       ).toPass({
  196 |         timeout: 60_000,
  197 |       });
  198 | 
  199 |       const created = await this.selectedEntryName(rootElement);
  200 |       this.entryNames.set(`${rootElement}/${key}`, created);
  201 | 
  202 |       await this.fillBlock(this.editor.block(), entry, rootElement);
  203 |     }
  204 |   }
  205 | 
  206 |   private async selectedEntryName(rootElement: string): Promise<string> {
  207 |     let name = '';
  208 | 
  209 |     await expect(async () => {
  210 |       const entries = this.editor.entriesOf(rootElement);
  211 |       const count = await entries.count();
  212 |       expect(count).toBeGreaterThan(0);
  213 |       name = (await entries.nth(count - 1).innerText()).trim();
  214 |       expect(name).not.toBe('');
  215 |     }).toPass();
  216 | 
  217 |     return name;
  218 |   }
  219 | 
  220 |   private async fillBlock(
  221 |     block: Locator,
  222 |     values: Record<string, unknown>,
  223 |     rootElement: string
  224 |   ): Promise<void> {
  225 |     await expect(block).toBeVisible();
  226 | 
  227 |     for (const [key, value] of Object.entries(values)) {
  228 |       if (key === 'type' || key === '$variant') continue;
  229 | 
  230 |       const field = scanConfigField(block, key);
  231 |       if ((await field.count()) === 0) {
  232 |         const offered = await block
  233 |           .locator('[title]')
  234 |           .allInnerTexts()
  235 |           .catch(() => []);
> 236 |         throw new Error(
      |                  ^ Error: The editor renders no field "spines_voxel_size" in block "initialize". It renders: nothing.
  237 |           `The editor renders no field "${key}" in block "${rootElement}". ` +
  238 |             `It renders: ${offered.join(', ') || 'nothing'}.`
  239 |         );
  240 |       }
  241 | 
  242 |       const uiElement = await uiElementOf(field.first());
  243 |       await this.setField(field.first(), uiElement, value, `${rootElement}.${key}`);
  244 |     }
  245 |   }
  246 | 
  247 |   private async setField(
  248 |     field: Locator,
  249 |     uiElement: string | null,
  250 |     value: unknown,
  251 |     at: string
  252 |   ): Promise<void> {
  253 |     switch (uiElement) {
  254 |       case ScanConfigUiElement.StringInput:
  255 |         await scanConfigControl(field).fill(String(value));
  256 |         return;
  257 | 
  258 |       case ScanConfigUiElement.BooleanInput: {
  259 |         const checkbox = field.getByRole('checkbox');
  260 |         if (value === true) await checkbox.check(NO_NAVIGATION);
  261 |         else await checkbox.uncheck(NO_NAVIGATION);
  262 |         return;
  263 |       }
  264 | 
  265 |       case ScanConfigUiElement.FloatParameterSweep:
  266 |       case ScanConfigUiElement.IntParameterSweep:
  267 |         await this.setSweep(field, value, at);
  268 |         return;
  269 | 
  270 |       case ScanConfigUiElement.FloatOptional:
  271 |         await this.setOptionalNumber(field, value);
  272 |         return;
  273 | 
  274 |       case ScanConfigUiElement.StringSelectionEnhanced:
  275 |       case ScanConfigUiElement.Reference:
  276 |       case ScanConfigUiElement.EntityPropertyDropdown:
  277 |         await this.setSelection(field, value, at);
  278 |         return;
  279 | 
  280 |       // A task result is picked from the same catalogue a model is, as one row.
  281 |       case ScanConfigUiElement.ModelSelectorSingle:
  282 |       case ScanConfigUiElement.TaskResultSelector:
  283 |         await this.pickModel(field, value, at);
  284 |         return;
  285 | 
  286 |       case ScanConfigUiElement.EtypeSelector:
  287 |         await this.pickEType(field, value, at);
  288 |         return;
  289 | 
  290 |       case ScanConfigUiElement.SelectEFeaturesByProtocol:
  291 |         await this.selectProtocols(field, value, at);
  292 |         return;
  293 | 
  294 |       case ScanConfigUiElement.MorphologyLocationSelection:
  295 |         await this.setMorphologyLocations(value, at);
  296 |         return;
  297 | 
  298 |       case ScanConfigUiElement.MorphologySectionTypeSelection:
  299 |         await this.setSectionTypes(field, value, at);
  300 |         return;
  301 | 
  302 |       case ScanConfigUiElement.NeuronPropertyFilter:
  303 |         await this.setPropertyFilter(field, value, at);
  304 |         return;
  305 | 
  306 |       // What the browse step already chose arrives filled in, and a fixture that
  307 |       // names nothing leaves it that way.
  308 |       case ScanConfigUiElement.ModelIdentifier:
  309 |         return;
  310 | 
  311 |       case ScanConfigUiElement.ModelIdentifierMultiple:
  312 |         if (value === null || value === undefined) return;
  313 |         await this.pickEntities(field, value, at);
  314 |         return;
  315 | 
  316 |       default:
  317 |         throw new Error(
  318 |           `${at}: the editor rendered ui_element "${uiElement ?? 'none'}", which this driver ` +
  319 |             'does not know how to set. Add a case rather than skipping it.'
  320 |         );
  321 |     }
  322 |   }
  323 | 
  324 |   /** A number that can be left unset: null clears it. Not a sweep — there is nothing to expand. */
  325 |   private async setOptionalNumber(field: Locator, value: unknown): Promise<void> {
  326 |     if (value === undefined) return;
  327 | 
  328 |     const number = scanConfigOptionalNumber(field);
  329 | 
  330 |     if (value === null) {
  331 |       await number.clear.click(NO_NAVIGATION);
  332 |       return;
  333 |     }
  334 | 
  335 |     await number.value.fill(String(value));
  336 |   }
```