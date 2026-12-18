# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/workflows/process-em-mesh-skeletonization/process-em-mesh-skeletonization.spec.ts >> EM mesh skeletonization >> The form will not launch until it is complete
- Location: scenarios/workflows/process-em-mesh-skeletonization/process-em-mesh-skeletonization.spec.ts:33:2

# Error details

```
Error: fill: Error: strict mode violation: getByTestId('data-grid-toolbar').getByTestId('data-grid-search').or(getByTestId('data-grid-toolbar').getByRole('textbox', { name: 'Search' })) resolved to 2 elements:
    1) <input value="" type="text" tabindex="0" aria-label="Search" data-testid="data-grid-search" placeholder="Search for entities…" class="w-full bg-transparent px-2 py-2 font-medium text-primary-9 outline-none placeholder:font-light placeholder:text-gray-400"/> aka getByTestId('data-table-container').getByTestId('data-grid-search')
    2) <input value="" type="text" tabindex="0" aria-label="Search" data-testid="data-grid-search" placeholder="Search entities by name, ID" class="w-full bg-transparent px-2 py-2 font-medium text-primary-9 outline-none placeholder:font-light placeholder:text-gray-400"/> aka getByTestId('workflow-activities-table').getByTestId('data-grid-search')

Call log:
  - waiting for getByTestId('data-grid-toolbar').getByTestId('data-grid-search').or(getByTestId('data-grid-toolbar').getByRole('textbox', { name: 'Search' }))

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e7]:
    - generic [ref=e9]:
      - generic [ref=e10]:
        - menubar "t1/Project" [ref=e13]:
          - button "CI Test User" [ref=e14] [cursor=pointer]:
            - img "UserFilled" [ref=e15]
          - button [ref=e19] [cursor=pointer]:
            - heading "t1" [level=3] [ref=e20]
          - button "toggle-workspace-panel" [ref=e24] [cursor=pointer]
        - link [disabled] [ref=e27] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/a7a6ada0-11d1-4d17-b868-f0168a169b1a/credits
          - img "Coins"
      - generic [ref=e30]:
        - link "Home" [ref=e33] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/a7a6ada0-11d1-4d17-b868-f0168a169b1a
          - img "Home"
        - link "Learn Learn" [ref=e36] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/a7a6ada0-11d1-4d17-b868-f0168a169b1a/learn
          - generic [ref=e37]: Learn
          - img "Learn"
        - link "Data Explore" [ref=e40] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/a7a6ada0-11d1-4d17-b868-f0168a169b1a/data
          - generic [ref=e41]: Data
          - img "Explore"
        - link "Workflows Workflow" [ref=e44] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/a7a6ada0-11d1-4d17-b868-f0168a169b1a/workflows
          - generic [ref=e45]: Workflows
          - img "Workflow"
        - link "Notebooks Notebook" [ref=e48] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/a7a6ada0-11d1-4d17-b868-f0168a169b1a/notebooks
          - generic [ref=e49]: Notebooks
          - img "Notebook"
        - link "Reports" [ref=e52] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/a7a6ada0-11d1-4d17-b868-f0168a169b1a/reports
        - generic [ref=e55]:
          - generic [ref=e56] [cursor=pointer]:
            - img "Feedback star"
          - generic [ref=e57]: Feedback
    - generic [ref=e59]:
      - navigation "Breadcrumb" [ref=e63]:
        - list [ref=e64]:
          - listitem [ref=e65]:
            - link "EM mesh skeletonization data processing" [ref=e66] [cursor=pointer]:
              - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/a7a6ada0-11d1-4d17-b868-f0168a169b1a/workflows?activity=process&type=skeletonization_campaign
          - listitem [ref=e67]
          - listitem [ref=e70]:
            - generic [ref=e71]: Select EM meshes
      - generic [ref=e73]:
        - generic [ref=e75]:
          - generic [ref=e76]:
            - tablist [ref=e79]:
              - tab "Public" [selected] [ref=e80] [cursor=pointer]
              - tab "Project" [ref=e82] [cursor=pointer]
            - generic [ref=e84]:
              - generic [ref=e85]:
                - button "Close search" [ref=e86] [cursor=pointer]
                - textbox "Search" [active] [ref=e91]:
                  - /placeholder: Search for entities…
              - button "Filters" [ref=e92] [cursor=pointer]
              - button "Columns" [ref=e97] [cursor=pointer]
          - grid [ref=e106]:
            - rowgroup [ref=e107]:
              - row [ref=e108]:
                - columnheader [ref=e109]:
                  - checkbox "Column with Header Selection" [ref=e110] [cursor=pointer]
            - rowgroup [ref=e111]:
              - row [ref=e112]:
                - columnheader "Name Filter Name" [ref=e113]:
                  - generic [ref=e115]:
                    - button "Name" [ref=e116] [cursor=pointer]
                    - button "Filter Name" [ref=e121] [cursor=pointer]
                - columnheader "Brain region Filter Brain region" [ref=e124]:
                  - generic [ref=e126]:
                    - button "Brain region" [ref=e127] [cursor=pointer]
                    - button "Filter Brain region" [ref=e132] [cursor=pointer]
                - columnheader "Species Filter Species" [ref=e135]:
                  - generic [ref=e137]:
                    - button "Species" [ref=e138] [cursor=pointer]
                    - button "Filter Species" [ref=e143] [cursor=pointer]
                - columnheader "Version Filter Version" [ref=e146]:
                  - generic [ref=e148]:
                    - button "Version" [ref=e149] [cursor=pointer]
                    - button "Filter Version" [ref=e154] [cursor=pointer]
                - columnheader "Dataset Filter Dataset" [ref=e157]:
                  - generic [ref=e159]:
                    - button "Dataset" [ref=e160] [cursor=pointer]
                    - button "Filter Dataset" [ref=e165] [cursor=pointer]
                - columnheader "Registration date Filter Registration date" [ref=e168]:
                  - generic [ref=e170]:
                    - button "Registration date" [ref=e171] [cursor=pointer]
                    - button "Filter Registration date" [ref=e176] [cursor=pointer]
                - columnheader "Lifecycle status Filter Lifecycle status" [ref=e179]:
                  - generic [ref=e181]:
                    - button "Lifecycle status" [ref=e182]
                    - button "Filter Lifecycle status" [ref=e184] [cursor=pointer]
            - rowgroup [ref=e187]:
              - row [ref=e188] [cursor=pointer]:
                - gridcell [ref=e189]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e190]
              - row [ref=e191] [cursor=pointer]:
                - gridcell [ref=e192]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e193]
              - row [ref=e194] [cursor=pointer]:
                - gridcell [ref=e195]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e196]
              - row [ref=e197] [cursor=pointer]:
                - gridcell [ref=e198]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e199]
              - row [ref=e200] [cursor=pointer]:
                - gridcell [ref=e201]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e202]
              - row [ref=e203] [cursor=pointer]:
                - gridcell [ref=e204]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e205]
              - row [ref=e206] [cursor=pointer]:
                - gridcell [ref=e207]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e208]
              - row [ref=e209] [cursor=pointer]:
                - gridcell [ref=e210]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e211]
              - row [ref=e212] [cursor=pointer]:
                - gridcell [ref=e213]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e214]
              - row [ref=e215] [cursor=pointer]:
                - gridcell [ref=e216]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e217]
              - row [ref=e218] [cursor=pointer]:
                - gridcell [ref=e219]:
                  - checkbox "Press Space to toggle row selection (unchecked)" [ref=e220]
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
            - rowgroup [ref=e233]:
              - row [ref=e234] [cursor=pointer]:
                - gridcell "h01_v20210601_7052969349" [ref=e235]
                - gridcell "Temporal lobe" [ref=e236]
                - gridcell "Homo sapiens" [ref=e237]
                - gridcell "20210601" [ref=e238]
                - gridcell [ref=e239]
                - gridcell "Jul 8, 2026" [ref=e241]
                - gridcell "Active" [ref=e242]
              - row [ref=e244] [cursor=pointer]:
                - gridcell "h01_v20210601_3680152874" [ref=e245]
                - gridcell "Temporal lobe" [ref=e246]
                - gridcell "Homo sapiens" [ref=e247]
                - gridcell "20210601" [ref=e248]
                - gridcell [ref=e249]
                - gridcell "Jul 8, 2026" [ref=e251]
                - gridcell "Active" [ref=e252]
              - row [ref=e254] [cursor=pointer]:
                - gridcell "h01_v20210601_2889815798" [ref=e255]
                - gridcell "Temporal lobe" [ref=e256]
                - gridcell "Homo sapiens" [ref=e257]
                - gridcell "20210601" [ref=e258]
                - gridcell [ref=e259]
                - gridcell "Jul 8, 2026" [ref=e261]
                - gridcell "Active" [ref=e262]
              - row [ref=e264] [cursor=pointer]:
                - gridcell "h01_v20210601_3751392341" [ref=e265]
                - gridcell "Temporal lobe" [ref=e266]
                - gridcell "Homo sapiens" [ref=e267]
                - gridcell "20210601" [ref=e268]
                - gridcell [ref=e269]
                - gridcell "Jul 8, 2026" [ref=e271]
                - gridcell "Active" [ref=e272]
              - row [ref=e274] [cursor=pointer]:
                - gridcell "h01_v20210601_5832764277" [ref=e275]
                - gridcell "Temporal lobe" [ref=e276]
                - gridcell "Homo sapiens" [ref=e277]
                - gridcell "20210601" [ref=e278]
                - gridcell [ref=e279]
                - gridcell "Jul 8, 2026" [ref=e281]
                - gridcell "Active" [ref=e282]
              - row [ref=e284] [cursor=pointer]:
                - gridcell "h01_v20210601_5061320552" [ref=e285]
                - gridcell "Temporal lobe" [ref=e286]
                - gridcell "Homo sapiens" [ref=e287]
                - gridcell "20210601" [ref=e288]
                - gridcell [ref=e289]
                - gridcell "Jul 8, 2026" [ref=e291]
                - gridcell "Active" [ref=e292]
              - row [ref=e294] [cursor=pointer]:
                - gridcell "h01_v20210601_3432315514" [ref=e295]
                - gridcell "Temporal lobe" [ref=e296]
                - gridcell "Homo sapiens" [ref=e297]
                - gridcell "20210601" [ref=e298]
                - gridcell [ref=e299]
                - gridcell "Jul 8, 2026" [ref=e301]
                - gridcell "Active" [ref=e302]
              - row [ref=e304] [cursor=pointer]:
                - gridcell "h01_v20210601_5352961465" [ref=e305]
                - gridcell "Temporal lobe" [ref=e306]
                - gridcell "Homo sapiens" [ref=e307]
                - gridcell "20210601" [ref=e308]
                - gridcell [ref=e309]
                - gridcell "Jul 8, 2026" [ref=e311]
                - gridcell "Active" [ref=e312]
              - row [ref=e314] [cursor=pointer]:
                - gridcell "h01_v20210601_2903686765" [ref=e315]
                - gridcell "Temporal lobe" [ref=e316]
                - gridcell "Homo sapiens" [ref=e317]
                - gridcell "20210601" [ref=e318]
                - gridcell [ref=e319]
                - gridcell "Jul 8, 2026" [ref=e321]
                - gridcell "Active" [ref=e322]
              - row [ref=e324] [cursor=pointer]:
                - gridcell "h01_v20210601_4260528559" [ref=e325]
                - gridcell "Temporal lobe" [ref=e326]
                - gridcell "Homo sapiens" [ref=e327]
                - gridcell "20210601" [ref=e328]
                - gridcell [ref=e329]
                - gridcell "Jul 8, 2026" [ref=e331]
                - gridcell "Active" [ref=e332]
              - row [ref=e334] [cursor=pointer]:
                - gridcell "h01_v20210601_7196644737" [ref=e335]
                - gridcell "Temporal lobe" [ref=e336]
                - gridcell "Homo sapiens" [ref=e337]
                - gridcell "20210601" [ref=e338]
                - gridcell [ref=e339]
                - gridcell "Jul 8, 2026" [ref=e341]
                - gridcell "Active" [ref=e342]
              - row [ref=e344] [cursor=pointer]:
                - gridcell "h01_v20210601_2074305737" [ref=e345]
                - gridcell "Temporal lobe" [ref=e346]
                - gridcell "Homo sapiens" [ref=e347]
                - gridcell "20210601" [ref=e348]
                - gridcell [ref=e349]
                - gridcell "Jul 8, 2026" [ref=e351]
                - gridcell "Active" [ref=e352]
              - row [ref=e354] [cursor=pointer]:
                - gridcell "h01_v20210601_4582188328" [ref=e355]
                - gridcell "Temporal lobe" [ref=e356]
                - gridcell "Homo sapiens" [ref=e357]
                - gridcell "20210601" [ref=e358]
                - gridcell [ref=e359]
                - gridcell "Jul 8, 2026" [ref=e361]
                - gridcell "Active" [ref=e362]
              - row [ref=e364] [cursor=pointer]:
                - gridcell "h01_v20210601_620880207" [ref=e365]
                - gridcell "Temporal lobe" [ref=e366]
                - gridcell "Homo sapiens" [ref=e367]
                - gridcell "20210601" [ref=e368]
                - gridcell [ref=e369]
                - gridcell "Jul 8, 2026" [ref=e371]
                - gridcell "Active" [ref=e372]
              - row [ref=e374] [cursor=pointer]:
                - gridcell "h01_v20210601_3111823553" [ref=e375]
                - gridcell "Temporal lobe" [ref=e376]
                - gridcell "Homo sapiens" [ref=e377]
                - gridcell "20210601" [ref=e378]
                - gridcell [ref=e379]
                - gridcell "Jul 8, 2026" [ref=e381]
                - gridcell "Active" [ref=e382]
            - rowgroup
            - rowgroup
            - rowgroup
            - rowgroup
          - generic [ref=e388]:
            - generic [ref=e389]:
              - list [ref=e390]:
                - listitem "Previous Page" [ref=e391]:
                  - button [disabled] [ref=e392]:
                    - img "left" [ref=e393]
                - listitem "1" [ref=e396] [cursor=pointer]
                - listitem "2" [ref=e398] [cursor=pointer]
                - listitem "3" [ref=e400] [cursor=pointer]
                - listitem "4" [ref=e402] [cursor=pointer]
                - listitem "5" [ref=e404] [cursor=pointer]
                - listitem "Next 5 Pages" [ref=e406] [cursor=pointer]:
                  - generic [ref=e408]:
                    - img "double-right" [ref=e409]
                    - generic [ref=e412]: •••
                - listitem "92" [ref=e413] [cursor=pointer]
                - listitem "Next Page" [ref=e415] [cursor=pointer]:
                  - button [ref=e416]:
                    - img "right" [ref=e417]
              - combobox [ref=e420] [cursor=pointer]:
                - generic: 30 / page
            - generic [ref=e421]: 2,739 results
        - generic [ref=e423]:
          - button "Use selection" [disabled]
    - button "expand AI assistant" [ref=e425] [cursor=pointer]:
      - generic [ref=e428]: OBI Assistant
  - alert [ref=e429]
```

# Test source

```ts
  77  | async function pickRow(
  78  |   name: string,
  79  |   pick: () => Promise<void>,
  80  |   took: () => Promise<void>
  81  | ): Promise<void> {
  82  |   await expect(async () => {
  83  |     await pick();
  84  |     await took();
  85  |   }, `Selecting "${name}" did not take: the listing kept it unselected.`).toPass({
  86  |     timeout: 45_000,
  87  |   });
  88  | }
  89  | 
  90  | /** Why a step could not run, or null when it ran. */
  91  | export type WorkflowUnavailable = string | null;
  92  | 
  93  | /** Opens a workflow from the hub. */
  94  | export async function startWorkflow(
  95  |   page: Page,
  96  |   activity: string,
  97  |   workflow: { label: string; type: string }
  98  | ): Promise<void> {
  99  |   const hub = workflowsHub(page);
  100 | 
  101 |   await expect(hub.category(activity), `The hub offers no ${activity} workflows.`).toBeVisible();
  102 | 
  103 |   await expect(async () => {
  104 |     await hub.category(activity).click(NO_NAVIGATION);
  105 |     await expect(hub.typeMenu(activity)).toBeVisible({ timeout: 2_000 });
  106 |   }).toPass();
  107 | 
  108 |   const card = hub.type(workflow.type);
  109 |   await expect(card, `The ${activity} workflows do not include "${workflow.label}".`).toBeVisible();
  110 | 
  111 |   await expect(
  112 |     card,
  113 |     `"${workflow.label}" is disabled, so it cannot be started. A workflow behind a feature ` +
  114 |       'flag needs that flag set before the page loads.'
  115 |   ).not.toHaveAttribute('aria-disabled', 'true');
  116 | 
  117 |   /*
  118 |    * Clicked once, never retried. The card opens a route of its own, and a
  119 |    * retry that fires while that navigation is still in flight finds the hub
  120 |    * gone and waits out the action timeout for a card that has left the page,
  121 |    * over and over, until the test runs out of clock. A slow route compile
  122 |    * turned four Synaptome tests into eight-minute timeouts that way. The
  123 |    * hydration this used to guard against is already settled: the category
  124 |    * click above only opened its menu because React was listening.
  125 |    */
  126 |   await card.click();
  127 |   await page.waitForURL(new RegExp(`/workflows/${activity}/(new|configure)/`));
  128 | }
  129 | 
  130 | /** The cell of `row` that shows `name`: the one a single pick clicks. */
  131 | export function entityNameCell(row: Locator, name: string): Locator {
  132 |   // The first of the cells showing the name: a description can repeat it.
  133 |   return row.getByRole('gridcell').filter({ hasText: name }).first();
  134 | }
  135 | 
  136 | /**
  137 |  * Brings up the listing the workflow picks from, on the scope the selection
  138 |  * names. Nothing to do when the workflow picks nothing.
  139 |  */
  140 | export async function openEntityListing(page: Page, selection: ScanConfigSelection): Promise<void> {
  141 |   const browse = workflowBrowse(page);
  142 |   const listing = entityListing(page);
  143 | 
  144 |   if (selection.mode === 'none') return;
  145 | 
  146 |   // The prerequisite is a page of its own, ahead of the listing and its scope
  147 |   // tabs: the EM circuit build asks for the dataset before it shows a morphology.
  148 |   if (selection.mode === 'multiple' && selection.prerequisite) {
  149 |     await browse.prerequisite(selection.prerequisite).click(NO_NAVIGATION);
  150 |   }
  151 | 
  152 |   await expect(listing.table).toBeVisible();
  153 | 
  154 |   // Clicked until the tab reports itself active: a click the listing drops
  155 |   // while it is still settling leaves the search on the public scope, where a
  156 |   // project's own entity is never found.
  157 |   if (selection.scope) {
  158 |     await clickUntil(browse.scope(selection.scope), browse.activeScope(selection.scope));
  159 |   }
  160 | }
  161 | 
  162 | /**
  163 |  * Searches the listing for `name` and returns its row, or null when the
  164 |  * project holds none.
  165 |  *
  166 |  * `rowId` is for an entity whose name others share, such as a circuit a build
  167 |  * registered: every build of one circuit registers its copy under the same
  168 |  * name, and a copy another test is still uploading is the newest row.
  169 |  */
  170 | export async function searchEntity(
  171 |   page: Page,
  172 |   name: string,
  173 |   rowId?: string
  174 | ): Promise<Locator | null> {
  175 |   const listing = entityListing(page);
  176 | 
> 177 |   await listing.search.fill(name);
      |                       ^ Error: fill: Error: strict mode violation: getByTestId('data-grid-toolbar').getByTestId('data-grid-search').or(getByTestId('data-grid-toolbar').getByRole('textbox', { name: 'Search' })) resolved to 2 elements:
  178 |   await expect(listing.resultCount).toBeVisible();
  179 |   // The search refetches, and a row the old results still show sits under the
  180 |   // loading overlay until the new ones arrive: picked then, the click never
  181 |   // lands. Under load that took longer than a click's thirty seconds.
  182 |   await expect(listing.loading, `The listing never finished loading "${name}".`).toBeHidden({
  183 |     timeout: LISTING_LOADS_WITHIN,
  184 |   });
  185 | 
  186 |   // The name's first row, unless one id was asked for: the search matches by
  187 |   // substring, and the id alone names the row then. What the search box finds
  188 |   // need not be what the row shows — a skeletonized morphology is found by
  189 |   // the neuron id in its description and shown under its mesh's id.
  190 |   const row = (
  191 |     rowId
  192 |       ? listing.rows.and(page.locator(`[row-id="${rowId}"]`))
  193 |       : listing.rows.filter({ hasText: name })
  194 |   ).first();
  195 |   if (!(await appears(row))) return null;
  196 |   if (rowId) return row;
  197 | 
  198 |   // A name can start others: "nbS1" finds "nbS1-HEX0" and "nbS1-O1" too, in no
  199 |   // set order. The row named exactly so wins when the listing holds one. It is
  200 |   // given a moment, since a row matching the start can show while the listing
  201 |   // is still narrowing; a name nothing matches exactly costs that moment.
  202 |   // The first: every build of one circuit registers its copy under the same name.
  203 |   const exact = listing.rows.and(page.getByTestId(`data-grid-row-${name}`)).first();
  204 |   return (await appears(exact, EXACT_ROW_WITHIN)) ? exact : row;
  205 | }
  206 | 
  207 | /** Picks the row `searchEntity` found for `name`. Returns a reason when it offers nothing to pick. */
  208 | export async function pickEntity(
  209 |   page: Page,
  210 |   selection: ScanConfigSelection,
  211 |   name: string,
  212 |   row: Locator
  213 | ): Promise<WorkflowUnavailable> {
  214 |   const browse = workflowBrowse(page);
  215 |   const listing = entityListing(page);
  216 | 
  217 |   if (selection.mode === 'multiple') {
  218 |     const checkbox = selectionCheckbox(listing, await row.getAttribute('row-index'));
  219 |     if ((await checkbox.count()) === 0) {
  220 |       return `The "${name}" listing offers nothing to tick, so nothing can be selected.`;
  221 |     }
  222 |     await pickRow(
  223 |       name,
  224 |       () => checkbox.check(NO_NAVIGATION),
  225 |       () => expect(checkbox).toBeChecked({ timeout: 5_000 })
  226 |     );
  227 |     return null;
  228 |   }
  229 | 
  230 |   await pickRow(
  231 |     name,
  232 |     () => entityNameCell(row, name).click(NO_NAVIGATION),
  233 |     () => expect(browse.useModel).toBeVisible({ timeout: 5_000 })
  234 |   );
  235 |   return null;
  236 | }
  237 | 
  238 | /** Takes what was picked into the editor. */
  239 | export async function useChosenEntities(page: Page, selection: ScanConfigSelection): Promise<void> {
  240 |   const browse = workflowBrowse(page);
  241 | 
  242 |   await (selection.mode === 'single' ? browse.useModel : browse.useSelection).click();
  243 | 
  244 |   // The editor is a route, so this waits on the navigation clock rather than
  245 |   // the shorter one an assertion gets.
  246 |   await page.waitForURL(/\/configure\//);
  247 | }
  248 | 
  249 | /**
  250 |  * Picks what the workflow works from. Returns a reason when the project has none.
  251 |  *
  252 |  * The listing, each search and pick, and the step into the editor are steps
  253 |  * of their own above, so a film can look closer between them.
  254 |  */
  255 | export async function chooseEntities(
  256 |   page: Page,
  257 |   selection: ScanConfigSelection,
  258 |   rowId?: string
  259 | ): Promise<WorkflowUnavailable> {
  260 |   if (selection.mode === 'none') return null;
  261 | 
  262 |   await openEntityListing(page, selection);
  263 | 
  264 |   for (const name of selection.entities) {
  265 |     const row = await searchEntity(page, name, rowId);
  266 |     if (!row) return `This project holds no "${name}" to build from.`;
  267 | 
  268 |     const unpickable = await pickEntity(page, selection, name, row);
  269 |     if (unpickable) return unpickable;
  270 |   }
  271 | 
  272 |   await useChosenEntities(page, selection);
  273 |   return null;
  274 | }
  275 | 
```