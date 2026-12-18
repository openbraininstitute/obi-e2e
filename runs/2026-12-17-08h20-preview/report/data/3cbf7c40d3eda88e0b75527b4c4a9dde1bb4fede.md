# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/workflows/extract-circuit/nbs1-o1-ssub-post-dim2-ncn-hex0-l6-01/nbs1-o1-ssub-post-dim2-ncn-hex0-l6-01.spec.ts >> Circuit extraction from nbS1-O1-sSub-post-dim2-nCN-HEX0-L6-01 >> Generate an extraction campaign and launch it: the pair of neurons with IDs 0 and 1, without virtual populations
- Location: scenarios/workflows/extract-circuit/nbs1-o1-ssub-post-dim2-ncn-hex0-l6-01/nbs1-o1-ssub-post-dim2-ncn-hex0-l6-01.spec.ts:49:4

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
        - menubar "undefined/e2e-50004858628-1" [ref=e13]:
          - button "e2e-50004858628-1" [ref=e17] [cursor=pointer]
          - button "toggle-workspace-panel" [ref=e18] [cursor=pointer]
        - link "Coins 2000.00" [ref=e21] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/292a73d0-4e9f-4f95-a6e7-6ed320529d51/credits
          - img "Coins"
          - generic [ref=e22]: "2000.00"
      - generic [ref=e23]:
        - link "Home" [ref=e26] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/292a73d0-4e9f-4f95-a6e7-6ed320529d51
          - img "Home"
        - link "Learn Learn" [ref=e29] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/292a73d0-4e9f-4f95-a6e7-6ed320529d51/learn
          - generic [ref=e30]: Learn
          - img "Learn"
        - link "Data Explore" [ref=e33] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/292a73d0-4e9f-4f95-a6e7-6ed320529d51/data
          - generic [ref=e34]: Data
          - img "Explore"
        - link "Workflows Workflow" [ref=e37] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/292a73d0-4e9f-4f95-a6e7-6ed320529d51/workflows
          - generic [ref=e38]: Workflows
          - img "Workflow"
        - link "Notebooks Notebook" [ref=e41] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/292a73d0-4e9f-4f95-a6e7-6ed320529d51/notebooks
          - generic [ref=e42]: Notebooks
          - img "Notebook"
        - link "Reports" [ref=e45] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/292a73d0-4e9f-4f95-a6e7-6ed320529d51/reports
        - generic [ref=e48]:
          - generic [ref=e49] [cursor=pointer]:
            - img "Feedback star"
          - generic [ref=e50]: Feedback
    - generic [ref=e52]:
      - navigation "Breadcrumb" [ref=e56]:
        - list [ref=e57]:
          - listitem [ref=e58]:
            - link "Circuit extraction" [ref=e59] [cursor=pointer]:
              - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/292a73d0-4e9f-4f95-a6e7-6ed320529d51/workflows?activity=extract&type=circuit_extraction_campaign
          - listitem [ref=e60]
          - listitem [ref=e63]:
            - generic [ref=e64]: Select circuit
      - generic [ref=e68]:
        - generic [ref=e69]:
          - tablist [ref=e72]:
            - tab "Public" [selected] [ref=e73] [cursor=pointer]
            - tab "Project" [ref=e75] [cursor=pointer]
          - generic [ref=e77]:
            - generic [ref=e78]:
              - button "Close search" [ref=e79] [cursor=pointer]
              - textbox "Search" [active] [ref=e84]:
                - /placeholder: Search for entities…
            - button "Filters" [ref=e85] [cursor=pointer]
            - button "Columns" [ref=e90] [cursor=pointer]
        - grid [ref=e99]:
          - rowgroup [ref=e100]:
            - row [ref=e101]:
              - columnheader "Name Filter Name" [ref=e102]:
                - generic [ref=e104]:
                  - button "Name" [ref=e105] [cursor=pointer]
                  - button "Filter Name" [ref=e110] [cursor=pointer]
              - columnheader "Description" [ref=e113]:
                - button "Description" [ref=e116]
              - columnheader "Brain region Filter Brain region" [ref=e118]:
                - generic [ref=e120]:
                  - button "Brain region" [ref=e121] [cursor=pointer]
                  - button "Filter Brain region" [ref=e126] [cursor=pointer]
              - columnheader "Species Filter Species" [ref=e129]:
                - generic [ref=e131]:
                  - button "Species" [ref=e132] [cursor=pointer]
                  - button "Filter Species" [ref=e137] [cursor=pointer]
              - columnheader "Scale Filter Scale" [ref=e140]:
                - generic [ref=e142]:
                  - button "Scale" [ref=e143] [cursor=pointer]
                  - button "Filter Scale" [ref=e148] [cursor=pointer]
              - columnheader "Number of neurons Filter Number of neurons" [ref=e151]:
                - generic [ref=e153]:
                  - button "Number of neurons" [ref=e154] [cursor=pointer]
                  - button "Filter Number of neurons" [ref=e159] [cursor=pointer]
              - columnheader "Number of synapses Filter Number of synapses" [ref=e162]:
                - generic [ref=e164]:
                  - button "Number of synapses" [ref=e165] [cursor=pointer]
                  - button "Filter Number of synapses" [ref=e170] [cursor=pointer]
              - columnheader "Number of connections Filter Number of connections" [ref=e173]:
                - generic [ref=e175]:
                  - button "Number of connections" [ref=e176] [cursor=pointer]
                  - button "Filter Number of connections" [ref=e181] [cursor=pointer]
          - rowgroup [ref=e184]
          - rowgroup
          - rowgroup
          - rowgroup
          - generic [ref=e185]: Loading entities
        - status "Loading results count" [ref=e193]
    - button "expand AI assistant" [ref=e197] [cursor=pointer]:
      - generic [ref=e200]: OBI Assistant
  - alert [ref=e201]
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