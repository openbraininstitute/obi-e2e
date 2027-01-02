# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/workflows/simulate-ion-channel/simulate-ion-channel.spec.ts >> Ion channel simulation >> Generate a simulation campaign and launch it: a three-level voltage clamp recorded at the soma
- Location: scenarios/workflows/simulate-ion-channel/simulate-ion-channel.spec.ts:46:5

# Error details

```
TimeoutError: fill: Timeout 30000ms exceeded.
Call log:
  - waiting for getByTestId('scan-config-model-picker').getByTestId('data-table-container').getByRole('textbox', { name: 'Search' })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e7]:
    - banner [ref=e9]:
      - menubar "t1/e2e-52557847535-1" [ref=e13]:
        - button "CI Test User" [ref=e14] [cursor=pointer]:
          - img "UserFilled" [ref=e15]
        - generic [ref=e19]:
          - button [ref=e20] [cursor=pointer]:
            - heading "t1" [level=3] [ref=e21]
          - button "e2e-52557847535-1" [ref=e22] [cursor=pointer]
      - navigation "Project" [ref=e23]:
        - link "Home" [ref=e25] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c7cc15a1-4e5a-4c26-bce2-7268af9a0979
        - link "Learn" [ref=e28] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c7cc15a1-4e5a-4c26-bce2-7268af9a0979/learn
        - link "Data" [ref=e30] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c7cc15a1-4e5a-4c26-bce2-7268af9a0979/data
        - link "Workflows" [ref=e32] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c7cc15a1-4e5a-4c26-bce2-7268af9a0979/workflows
        - link "Notebooks" [ref=e34] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c7cc15a1-4e5a-4c26-bce2-7268af9a0979/notebooks/browse/analysis_notebook_template
        - link "Reports" [ref=e36] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c7cc15a1-4e5a-4c26-bce2-7268af9a0979/reports
      - generic [ref=e37]:
        - link "Project credits 1840.50" [ref=e38] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c7cc15a1-4e5a-4c26-bce2-7268af9a0979/credits
          - generic [ref=e47]: Project credits
          - generic: "1840.50"
        - button "Walkthroughs" [ref=e48] [cursor=pointer]
        - button "Send Feedback" [ref=e49] [cursor=pointer]
        - button "Open AI Assistant" [ref=e50] [cursor=pointer]: AI
    - generic [ref=e58]:
      - tablist "simulate workflow" [ref=e60]:
        - tab "configuration" [selected] [ref=e65] [cursor=pointer]
        - tab "simulations" [disabled] [ref=e73]
        - navigation "Breadcrumb" [ref=e81]:
          - list [ref=e82]:
            - listitem [ref=e83]:
              - link "Simulate" [ref=e84] [cursor=pointer]:
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c7cc15a1-4e5a-4c26-bce2-7268af9a0979/workflows?activity=simulate
            - listitem [aria-hidden] [ref=e85]
            - listitem [ref=e88]:
              - link "Ion channel" [ref=e89] [cursor=pointer]:
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/c7cc15a1-4e5a-4c26-bce2-7268af9a0979/workflows?activity=simulate&type=ion_channel_model_simulation
      - tabpanel "configuration" [ref=e90]:
        - generic [ref=e94]:
          - generic [ref=e95]:
            - generic [ref=e96]: ION CHANNEL MODEL
            - generic [ref=e100]:
              - button "Confirm check" [disabled]:
                - generic: Confirm
                - generic:
                  - img "check"
              - button "Cancel" [ref=e101] [cursor=pointer]
          - generic [ref=e105]:
            - generic [ref=e107]:
              - generic [ref=e108]:
                - button "Open search" [ref=e109] [cursor=pointer]
                - textbox [ref=e113]:
                  - /placeholder: Search for entities…
              - button "Filters" [ref=e114] [cursor=pointer]
              - button "Columns" [ref=e119] [cursor=pointer]
            - generic [ref=e124]:
              - grid [ref=e129]:
                - rowgroup [ref=e130]:
                  - row [ref=e131]:
                    - columnheader [ref=e132]
                - rowgroup [ref=e133]:
                  - row [ref=e134]:
                    - columnheader "Visibility" [ref=e135]:
                      - group "Visibility" [ref=e137]:
                        - button "Public" [pressed] [ref=e138] [cursor=pointer]:
                          - img "global" [ref=e140]
                        - button "Private" [pressed] [ref=e143] [cursor=pointer]:
                          - img "team" [ref=e145]
                    - columnheader "Preview" [ref=e148]:
                      - button "Preview" [ref=e151]
                    - columnheader "Name Filter Name" [ref=e153]:
                      - generic [ref=e155]:
                        - button "Name" [ref=e156] [cursor=pointer]
                        - button "Filter Name" [ref=e161] [cursor=pointer]
                    - columnheader "Brain region Filter Brain region" [ref=e164]:
                      - generic [ref=e166]:
                        - button "Brain region" [ref=e167] [cursor=pointer]
                        - button "Filter Brain region" [ref=e172] [cursor=pointer]
                    - columnheader "Species Filter Species" [ref=e175]:
                      - generic [ref=e177]:
                        - button "Species" [ref=e178] [cursor=pointer]
                        - button "Filter Species" [ref=e183] [cursor=pointer]
                    - columnheader "Temperature [°C] Filter Temperature" [ref=e186]:
                      - generic [ref=e188]:
                        - button "Temperature [°C]" [ref=e189] [cursor=pointer]:
                          - generic "Temperature" [ref=e190]
                          - generic [ref=e191]: "[°C]"
                        - button "Filter Temperature" [ref=e195] [cursor=pointer]
                    - columnheader "Temperature dependent Filter Temperature dependent" [ref=e198]:
                      - generic [ref=e200]:
                        - button "Temperature dependent" [ref=e201] [cursor=pointer]
                        - button "Filter Temperature dependent" [ref=e206] [cursor=pointer]
                    - columnheader "LJP corrected Filter LJP corrected" [ref=e209]:
                      - generic [ref=e211]:
                        - button "LJP corrected" [ref=e212] [cursor=pointer]
                        - button "Filter LJP corrected" [ref=e217] [cursor=pointer]
                - rowgroup [ref=e220]:
                  - row [ref=e221] [cursor=pointer]:
                    - gridcell [ref=e222]:
                      - checkbox "Press Space to toggle row selection (unchecked)" [ref=e223]
                  - row [ref=e224] [cursor=pointer]:
                    - gridcell [ref=e225]:
                      - checkbox "Press Space to toggle row selection (unchecked)" [ref=e226]
                  - row [ref=e227] [cursor=pointer]:
                    - gridcell [ref=e228]:
                      - checkbox "Press Space to toggle row selection (unchecked)" [ref=e229]
                  - row [ref=e230] [cursor=pointer]:
                    - gridcell [ref=e231]:
                      - checkbox "Press Space to toggle row selection (unchecked)" [ref=e232]
                  - row [ref=e233] [cursor=pointer]:
                    - gridcell [ref=e234]:
                      - checkbox "Press Space to toggle row selection (unchecked)" [ref=e235]
                  - row [ref=e236] [cursor=pointer]:
                    - gridcell [ref=e237]:
                      - checkbox "Press Space to toggle row selection (unchecked)" [ref=e238]
                  - row [ref=e239] [cursor=pointer]:
                    - gridcell [ref=e240]:
                      - checkbox "Press Space to toggle row selection (unchecked)" [ref=e241]
                  - row [ref=e242] [cursor=pointer]:
                    - gridcell [ref=e243]:
                      - checkbox "Press Space to toggle row selection (unchecked)" [ref=e244]
                - rowgroup [ref=e245]:
                  - row [ref=e246] [cursor=pointer]:
                    - gridcell [ref=e247]:
                      - img "Public" [ref=e249]:
                        - img "global" [ref=e251]
                    - gridcell [ref=e254]:
                      - img "Kv3.2" [ref=e256]
                    - gridcell "Kv3.2" [ref=e257]
                    - gridcell "Root" [ref=e258]
                    - gridcell "Cricetulus griseus" [ref=e259]
                    - gridcell "22 °C" [ref=e260]
                    - gridcell "False" [ref=e261]
                    - gridcell "False" [ref=e262]
                  - row [ref=e263] [cursor=pointer]:
                    - gridcell [ref=e264]:
                      - img "Public" [ref=e266]:
                        - img "global" [ref=e268]
                    - gridcell [ref=e271]:
                      - img "HCN3" [ref=e273]
                    - gridcell "HCN3" [ref=e274]
                    - gridcell "Basic cell groups and regions" [ref=e275]
                    - gridcell "Mus musculus" [ref=e276]
                    - gridcell "—" [ref=e277]
                    - gridcell "False" [ref=e278]
                    - gridcell "False" [ref=e279]
                  - row [ref=e280] [cursor=pointer]:
                    - gridcell [ref=e281]:
                      - img "Public" [ref=e283]:
                        - img "global" [ref=e285]
                    - gridcell [ref=e288]:
                      - img "HCN2" [ref=e290]
                    - gridcell "HCN2" [ref=e291]
                    - gridcell "Basic cell groups and regions" [ref=e292]
                    - gridcell "Mus musculus" [ref=e293]
                    - gridcell "—" [ref=e294]
                    - gridcell "False" [ref=e295]
                    - gridcell "False" [ref=e296]
                  - row [ref=e297] [cursor=pointer]:
                    - gridcell [ref=e298]:
                      - img "Public" [ref=e300]:
                        - img "global" [ref=e302]
                    - gridcell [ref=e305]:
                      - img "Kv1.3" [ref=e307]
                    - gridcell "Kv1.3" [ref=e308]
                    - gridcell "Root" [ref=e309]
                    - gridcell "Rattus norvegicus" [ref=e310]
                    - gridcell "—" [ref=e311]
                    - gridcell "False" [ref=e312]
                    - gridcell "False" [ref=e313]
                  - row [ref=e314] [cursor=pointer]:
                    - gridcell [ref=e315]:
                      - img "Public" [ref=e317]:
                        - img "global" [ref=e319]
                    - gridcell "No data No thumbnail available" [ref=e322]:
                      - generic [ref=e324]:
                        - img "No data" [ref=e326]
                        - generic [ref=e332]: No thumbnail available
                    - gridcell "HCN4" [ref=e333]
                    - gridcell "Basic cell groups and regions" [ref=e334]
                    - gridcell "Mus musculus" [ref=e335]
                    - gridcell "—" [ref=e336]
                    - gridcell "False" [ref=e337]
                    - gridcell "False" [ref=e338]
                  - row [ref=e339] [cursor=pointer]:
                    - gridcell [ref=e340]:
                      - img "Public" [ref=e342]:
                        - img "global" [ref=e344]
                    - gridcell "No data No thumbnail available" [ref=e347]:
                      - generic [ref=e349]:
                        - img "No data" [ref=e351]
                        - generic [ref=e357]: No thumbnail available
                    - gridcell "Km3" [ref=e358]
                    - gridcell "Root" [ref=e359]
                    - gridcell "Rattus norvegicus" [ref=e360]
                    - gridcell "—" [ref=e361]
                    - gridcell "False" [ref=e362]
                    - gridcell "False" [ref=e363]
                  - row [ref=e364] [cursor=pointer]:
                    - gridcell [ref=e365]:
                      - img "Public" [ref=e367]:
                        - img "global" [ref=e369]
                    - gridcell "No data No thumbnail available" [ref=e372]:
                      - generic [ref=e374]:
                        - img "No data" [ref=e376]
                        - generic [ref=e382]: No thumbnail available
                    - gridcell "Km2" [ref=e383]
                    - gridcell "Root" [ref=e384]
                    - gridcell "Rattus norvegicus" [ref=e385]
                    - gridcell "—" [ref=e386]
                    - gridcell "False" [ref=e387]
                    - gridcell "False" [ref=e388]
                  - row [ref=e389] [cursor=pointer]:
                    - gridcell [ref=e390]:
                      - img "Public" [ref=e392]:
                        - img "global" [ref=e394]
                    - gridcell "No data No thumbnail available" [ref=e397]:
                      - generic [ref=e399]:
                        - img "No data" [ref=e401]
                        - generic [ref=e407]: No thumbnail available
                    - gridcell "Ih" [ref=e408]
                    - gridcell "Root" [ref=e409]
                    - gridcell "Rattus norvegicus" [ref=e410]
                    - gridcell "34 °C" [ref=e411]
                    - gridcell "False" [ref=e412]
                    - gridcell "False" [ref=e413]
                - rowgroup
                - rowgroup
                - rowgroup
                - rowgroup
              - generic [ref=e422]:
                - generic [ref=e423]:
                  - list [ref=e424]:
                    - listitem "Previous Page" [ref=e425]:
                      - button [disabled] [ref=e426]:
                        - img "left" [ref=e427]
                    - listitem "1" [ref=e430] [cursor=pointer]
                    - listitem "2" [ref=e432] [cursor=pointer]
                    - listitem "3" [ref=e434] [cursor=pointer]
                    - listitem "4" [ref=e436] [cursor=pointer]
                    - listitem "5" [ref=e438] [cursor=pointer]
                    - listitem "6" [ref=e440] [cursor=pointer]
                    - listitem "Next Page" [ref=e442] [cursor=pointer]:
                      - button [ref=e443]:
                        - img "right" [ref=e444]
                  - combobox [ref=e447] [cursor=pointer]:
                    - generic: 30 / page
                - generic [ref=e448]: 153 results
  - alert [ref=e450]
```

# Test source

```ts
  639 |     }
  640 | 
  641 |     await expect(
  642 |       protocol.features,
  643 |       `${at}: "${label}" carries a different set of features than the fixture expects.`
  644 |     ).toHaveCount(features.length);
  645 |   }
  646 | 
  647 |   /**
  648 |    * Selects the amplitudes for one protocol and unselects all others.
  649 |    *
  650 |    * @param amplitudes - Pairs of `[amplitude, forValidation]`, with the amplitude in nA. When
  651 |    * `forValidation` is true, the amplitude is also marked for validation.
  652 |    */
  653 |   private async setProtocolAmplitudes(
  654 |     protocol: ReturnType<typeof scanConfigProtocol>,
  655 |     label: string,
  656 |     amplitudes: unknown,
  657 |     at: string
  658 |   ): Promise<void> {
  659 |     if (!Array.isArray(amplitudes)) return;
  660 | 
  661 |     const wanted = new Map(
  662 |       amplitudes.map((pair, index) => {
  663 |         if (!Array.isArray(pair) || typeof pair[0] !== 'number') {
  664 |           throw new Error(
  665 |             `${at}.extraction_amplitudes[${index}]: needs [amplitude, forValidation]`
  666 |           );
  667 |         }
  668 |         return [String(pair[0]), pair[1] === true];
  669 |       })
  670 |     );
  671 | 
  672 |     await protocol.settings.click(NO_NAVIGATION);
  673 | 
  674 |     const panel = scanConfigAmplitudes(this.page);
  675 | 
  676 |     await expect(
  677 |       panel.rows,
  678 |       `${at}: "${label}" offers no amplitudes, so this extraction has nothing to run on.`
  679 |     ).not.toHaveCount(0);
  680 | 
  681 |     const offered = new Set<string>();
  682 | 
  683 |     for (const row of await panel.rows.all()) {
  684 |       const amplitude = await panel.amplitudeOf(row);
  685 |       offered.add(amplitude);
  686 | 
  687 |       const forValidation = wanted.get(amplitude);
  688 |       const extract = panel.extract(row);
  689 | 
  690 |       if (forValidation === undefined) {
  691 |         await extract.uncheck(NO_NAVIGATION);
  692 |         continue;
  693 |       }
  694 | 
  695 |       await extract.check(NO_NAVIGATION);
  696 |       const validation = panel.validation(row);
  697 |       if (forValidation) await validation.check(NO_NAVIGATION);
  698 |       else await validation.uncheck(NO_NAVIGATION);
  699 |     }
  700 | 
  701 |     const missing = [...wanted.keys()].filter((amplitude) => !offered.has(amplitude));
  702 |     if (missing.length > 0) {
  703 |       throw new Error(
  704 |         `${at}: the chosen recordings no longer hold ${missing.join(', ')} nA for "${label}". ` +
  705 |           `They offer ${[...offered].join(', ') || 'nothing'}.`
  706 |       );
  707 |     }
  708 | 
  709 |     // The open panel covers the card of the next protocol.
  710 |     await this.page.keyboard.press('Escape');
  711 |   }
  712 | 
  713 |   /**
  714 |    * Selects one entity in the editor's catalogue, by name or by id.
  715 |    *
  716 |    * Use an id when several entities share the name. `scope` selects the public entities or those of
  717 |    * the project, where a run registers its results. The catalogue keeps the scope it showed last,
  718 |    * so a selection that follows one from the project must also set its scope.
  719 |    */
  720 |   private async pickModel(field: Locator, value: unknown, at: string): Promise<void> {
  721 |     const entity = await entityToPick(value, at);
  722 | 
  723 |     const scope = isRecord(value) ? value.scope : undefined;
  724 |     if (scope !== undefined && scope !== 'public' && scope !== 'project') {
  725 |       throw new Error(`${at}: "scope" must be "public" or "project", got ${JSON.stringify(scope)}`);
  726 |     }
  727 | 
  728 |     const picker = scanConfigModelPicker(this.page);
  729 |     await field.getByTestId('scan-config-select-model').first().click(NO_NAVIGATION);
  730 | 
  731 |     const catalogue = picker.panel;
  732 |     await expect(catalogue).toBeVisible();
  733 | 
  734 |     if (scope !== undefined) {
  735 |       const control = picker.scope(scope);
  736 |       await clickUntil(control.target, control.shown);
  737 |     }
  738 | 
> 739 |     await catalogue.getByRole('textbox', { name: 'Search' }).fill(entity.name);
      |                                                              ^ TimeoutError: fill: Timeout 30000ms exceeded.
  740 | 
  741 |     await tickRow(picker, entity, at);
  742 |     await expect(
  743 |       picker.confirm,
  744 |       `${at}: "${entity.name}" was selected but the picker cannot confirm it.`
  745 |     ).toBeEnabled();
  746 | 
  747 |     await confirmPicker(picker, at);
  748 |   }
  749 | 
  750 |   /** Selects an e-type by its label, such as "bAC". */
  751 |   private async pickEType(field: Locator, value: unknown, at: string): Promise<void> {
  752 |     if (!isRecord(value) || typeof value.name !== 'string') {
  753 |       throw new Error(`${at}: needs a { "name": … } naming the e-type, such as "bAC"`);
  754 |     }
  755 | 
  756 |     const picker = scanConfigETypePicker(field);
  757 | 
  758 |     await clickUntil(picker.open, picker.search);
  759 |     await picker.search.fill(value.name);
  760 | 
  761 |     await expect(
  762 |       picker.option(value.name),
  763 |       `${at}: no e-type is called "${value.name}".`
  764 |     ).toBeVisible();
  765 |     await picker.option(value.name).click(NO_NAVIGATION);
  766 | 
  767 |     await expect(
  768 |       field,
  769 |       `${at}: "${value.name}" was picked but the field does not show it.`
  770 |     ).toContainText(value.name);
  771 |   }
  772 | 
  773 |   /**
  774 |    * Fills the Mechanisms section of the e-model optimisation form.
  775 |    *
  776 |    * The driver uses three of its four tabs:
  777 |    *
  778 |    * - Mechanism Selection: selects the ion channel models.
  779 |    * - Region Assignment: assigns models to each section list.
  780 |    * - Parameters Selection: sets which parameters the optimizer can change, and their bounds.
  781 |    *
  782 |    * The global and passive parameters keep the form's own values. A seed that sets them is refused.
  783 |    */
  784 |   private async fillEModelMechanisms(
  785 |     rootElement: string,
  786 |     value: Record<string, unknown>
  787 |   ): Promise<void> {
  788 |     const unsupported = ['global_parameters', 'base_parameters', 'distribution_parameters'].filter(
  789 |       (key) => key in value
  790 |     );
  791 |     if (unsupported.length > 0) {
  792 |       throw new Error(
  793 |         `${rootElement}: the driver keeps the form's own ${unsupported.join(', ')}. ` +
  794 |           'Leave them out of the seed, or teach the driver the Global Parameters tab.'
  795 |       );
  796 |     }
  797 | 
  798 |     const mechanisms = isRecord(value.mechanisms) ? value.mechanisms : null;
  799 |     const models = mechanisms?.ion_channel_models;
  800 |     const regions = mechanisms?.mechanism_regions;
  801 |     if (!Array.isArray(models) || models.length === 0 || !isRecord(regions)) {
  802 |       throw new Error(
  803 |         `${rootElement}.mechanisms: needs "ion_channel_models" and the "mechanism_regions" ` +
  804 |           'each of them goes to'
  805 |       );
  806 |     }
  807 | 
  808 |     const section = scanConfigEModelMechanisms(this.page);
  809 |     const middle = this.page.getByTestId('scan-config-middle-content');
  810 |     const at = `${rootElement}.mechanisms`;
  811 | 
  812 |     // The drawers show each model by its entity name, so read the name of every id first.
  813 |     const picked = new Map<string, MechanismModel>();
  814 |     for (const [index, entry] of models.entries()) {
  815 |       const model = await entityToPick(entry, `${at}.ion_channel_models[${index}]`);
  816 |       picked.set(model.id ?? model.name, model);
  817 |     }
  818 |     const modelOf = (reference: unknown, where: string): MechanismModel => {
  819 |       const key = isRecord(reference) ? (reference.id_str ?? reference.name) : undefined;
  820 |       const model = typeof key === 'string' ? picked.get(key) : undefined;
  821 |       if (model === undefined) {
  822 |         throw new Error(`${where}: assigns a model "ion_channel_models" does not list`);
  823 |       }
  824 |       return model;
  825 |     };
  826 | 
  827 |     await this.openMechanismsTab(section, 'mechanism_selection');
  828 |     await this.pickEntities(middle, models, `${at}.ion_channel_models`);
  829 | 
  830 |     const assignments = Object.entries(regions).map(([region, entries]) => {
  831 |       if (!Array.isArray(entries) || entries.length === 0) {
  832 |         throw new Error(`${at}.mechanism_regions.${region}: needs at least one model`);
  833 |       }
  834 |       return { region, entries: entries.filter(isRecord) };
  835 |     });
  836 | 
  837 |     if (assignments.length === 0) {
  838 |       throw new Error(`${at}.mechanism_regions: names no section list`);
  839 |     }
```