# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/workflows/simulate-single-neuron/simulate-single-neuron.spec.ts >> Single neuron simulation >> The form will not launch until it is complete
- Location: scenarios/workflows/simulate-single-neuron/simulate-single-neuron.spec.ts:33:2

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
        - menubar "undefined/e2e-50071045194-1" [ref=e13]:
          - button "CI Test User" [ref=e14] [cursor=pointer]:
            - img "UserFilled" [ref=e15]
          - button "e2e-50071045194-1" [ref=e22] [cursor=pointer]
          - button "toggle-workspace-panel" [ref=e23] [cursor=pointer]
        - link "Coins 1994.00" [ref=e26] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/df18a0fa-4705-4832-b65d-2cb9babe22ac/credits
          - img "Coins"
          - generic [ref=e27]: "1994.00"
      - generic [ref=e28]:
        - link "Home" [ref=e31] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/df18a0fa-4705-4832-b65d-2cb9babe22ac
          - img "Home"
        - link "Learn Learn" [ref=e34] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/df18a0fa-4705-4832-b65d-2cb9babe22ac/learn
          - generic [ref=e35]: Learn
          - img "Learn"
        - link "Data Explore" [ref=e38] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/df18a0fa-4705-4832-b65d-2cb9babe22ac/data
          - generic [ref=e39]: Data
          - img "Explore"
        - link "Workflows Workflow" [ref=e42] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/df18a0fa-4705-4832-b65d-2cb9babe22ac/workflows
          - generic [ref=e43]: Workflows
          - img "Workflow"
        - link "Notebooks Notebook" [ref=e46] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/df18a0fa-4705-4832-b65d-2cb9babe22ac/notebooks
          - generic [ref=e47]: Notebooks
          - img "Notebook"
        - link "Reports" [ref=e50] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/df18a0fa-4705-4832-b65d-2cb9babe22ac/reports
        - generic [ref=e53]:
          - generic [ref=e54] [cursor=pointer]:
            - img "Feedback star"
          - generic [ref=e55]: Feedback
    - generic [ref=e57]:
      - navigation "Breadcrumb" [ref=e61]:
        - list [ref=e62]:
          - listitem [ref=e63]:
            - link "Single neuron simulation" [ref=e64] [cursor=pointer]:
              - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/df18a0fa-4705-4832-b65d-2cb9babe22ac/workflows?activity=simulate&type=me_model_circuit_simulation
          - listitem [ref=e65]
          - listitem [ref=e68]:
            - generic [ref=e69]: Select single neuron
      - generic [ref=e73]:
        - generic [ref=e74]:
          - tablist [ref=e77]:
            - tab "Public" [selected] [ref=e78] [cursor=pointer]
            - tab "Project" [ref=e80] [cursor=pointer]
          - generic [ref=e82]:
            - generic [ref=e83]:
              - button "Close search" [ref=e84] [cursor=pointer]
              - textbox "Search" [active] [ref=e89]:
                - /placeholder: Search for entities…
            - button "Filters" [ref=e90] [cursor=pointer]
            - button "Columns" [ref=e95] [cursor=pointer]
        - grid [ref=e104]:
          - rowgroup [ref=e105]:
            - row [ref=e106]:
              - columnheader "Name Filter Name" [ref=e107]:
                - generic [ref=e109]:
                  - button "Name" [ref=e110] [cursor=pointer]
                  - button "Filter Name" [ref=e115] [cursor=pointer]
              - columnheader "Morphology" [ref=e118]:
                - button "Morphology" [ref=e121]
              - columnheader "Trace" [ref=e123]:
                - button "Trace" [ref=e126]
              - columnheader "Validated" [ref=e128]:
                - button "Validated" [ref=e131]
              - columnheader "Brain region Filter Brain region" [ref=e133]:
                - generic [ref=e135]:
                  - button "Brain region" [ref=e136] [cursor=pointer]
                  - button "Filter Brain region" [ref=e141] [cursor=pointer]
              - columnheader "Species Filter Species" [ref=e144]:
                - generic [ref=e146]:
                  - button "Species" [ref=e147]
                  - button "Filter Species" [ref=e149] [cursor=pointer]
              - columnheader "M-type Filter M-type" [ref=e152]:
                - generic [ref=e154]:
                  - button "M-type" [ref=e155] [cursor=pointer]
                  - button "Filter M-type" [ref=e160] [cursor=pointer]
              - columnheader "E-type Filter E-type" [ref=e163]:
                - generic [ref=e165]:
                  - button "E-type" [ref=e166] [cursor=pointer]
                  - button "Filter E-type" [ref=e171] [cursor=pointer]
              - columnheader "Created by Filter Created by" [ref=e174]:
                - generic [ref=e176]:
                  - button "Created by" [ref=e177] [cursor=pointer]
                  - button "Filter Created by" [ref=e182] [cursor=pointer]
          - rowgroup [ref=e185]
          - rowgroup
          - rowgroup
          - rowgroup
          - generic [ref=e186]: Loading entities
        - status "Loading results count" [ref=e194]
    - button "expand AI assistant" [ref=e198] [cursor=pointer]:
      - generic [ref=e201]: OBI Assistant
  - alert [ref=e202]: Category
```

# Test source

```ts
  71  | async function pickRow(
  72  |   name: string,
  73  |   pick: () => Promise<void>,
  74  |   took: () => Promise<void>
  75  | ): Promise<void> {
  76  |   await expect(async () => {
  77  |     await pick();
  78  |     await took();
  79  |   }, `Selecting "${name}" did not take: the listing kept it unselected.`).toPass({
  80  |     timeout: 45_000,
  81  |   });
  82  | }
  83  | 
  84  | /** Why a step could not run, or null when it ran. */
  85  | export type WorkflowUnavailable = string | null;
  86  | 
  87  | /** Opens a workflow from the hub. */
  88  | export async function startWorkflow(
  89  |   page: Page,
  90  |   activity: string,
  91  |   workflow: { label: string; type: string }
  92  | ): Promise<void> {
  93  |   const hub = workflowsHub(page);
  94  | 
  95  |   await expect(hub.category(activity), `The hub offers no ${activity} workflows.`).toBeVisible();
  96  | 
  97  |   await expect(async () => {
  98  |     await hub.category(activity).click(NO_NAVIGATION);
  99  |     await expect(hub.typeMenu(activity)).toBeVisible({ timeout: 2_000 });
  100 |   }).toPass();
  101 | 
  102 |   const card = hub.type(workflow.type);
  103 |   await expect(card, `The ${activity} workflows do not include "${workflow.label}".`).toBeVisible();
  104 | 
  105 |   await expect(
  106 |     card,
  107 |     `"${workflow.label}" is disabled, so it cannot be started. A workflow behind a feature ` +
  108 |       'flag needs that flag set before the page loads.'
  109 |   ).not.toHaveAttribute('aria-disabled', 'true');
  110 | 
  111 |   /*
  112 |    * Clicked once, never retried. The card opens a route of its own, and a
  113 |    * retry that fires while that navigation is still in flight finds the hub
  114 |    * gone and waits out the action timeout for a card that has left the page,
  115 |    * over and over, until the test runs out of clock. A slow route compile
  116 |    * turned four Synaptome tests into eight-minute timeouts that way. The
  117 |    * hydration this used to guard against is already settled: the category
  118 |    * click above only opened its menu because React was listening.
  119 |    */
  120 |   await card.click();
  121 |   await page.waitForURL(new RegExp(`/workflows/${activity}/(new|configure)/`));
  122 | }
  123 | 
  124 | /** The cell of `row` that shows `name`: the one a single pick clicks. */
  125 | export function entityNameCell(row: Locator, name: string): Locator {
  126 |   // The first of the cells showing the name: a description can repeat it.
  127 |   return row.getByRole('gridcell').filter({ hasText: name }).first();
  128 | }
  129 | 
  130 | /**
  131 |  * Brings up the listing the workflow picks from, on the scope the selection
  132 |  * names. Nothing to do when the workflow picks nothing.
  133 |  */
  134 | export async function openEntityListing(page: Page, selection: ScanConfigSelection): Promise<void> {
  135 |   const browse = workflowBrowse(page);
  136 |   const listing = entityListing(page);
  137 | 
  138 |   if (selection.mode === 'none') return;
  139 | 
  140 |   // The prerequisite is a page of its own, ahead of the listing and its scope
  141 |   // tabs: the EM circuit build asks for the dataset before it shows a morphology.
  142 |   if (selection.mode === 'multiple' && selection.prerequisite) {
  143 |     await browse.prerequisite(selection.prerequisite).click(NO_NAVIGATION);
  144 |   }
  145 | 
  146 |   await expect(listing.table).toBeVisible();
  147 | 
  148 |   // Clicked until the tab reports itself active: a click the listing drops
  149 |   // while it is still settling leaves the search on the public scope, where a
  150 |   // project's own entity is never found.
  151 |   if (selection.scope) {
  152 |     await clickUntil(browse.scope(selection.scope), browse.activeScope(selection.scope));
  153 |   }
  154 | }
  155 | 
  156 | /**
  157 |  * Searches the listing for `name` and returns its row, or null when the
  158 |  * project holds none.
  159 |  *
  160 |  * `rowId` is for an entity whose name others share, such as a circuit a build
  161 |  * registered: every build of one circuit registers its copy under the same
  162 |  * name, and a copy another test is still uploading is the newest row.
  163 |  */
  164 | export async function searchEntity(
  165 |   page: Page,
  166 |   name: string,
  167 |   rowId?: string
  168 | ): Promise<Locator | null> {
  169 |   const listing = entityListing(page);
  170 | 
> 171 |   await listing.search.fill(name);
      |                       ^ Error: fill: Error: strict mode violation: getByTestId('data-grid-toolbar').getByTestId('data-grid-search').or(getByTestId('data-grid-toolbar').getByRole('textbox', { name: 'Search' })) resolved to 2 elements:
  172 |   await expect(listing.resultCount).toBeVisible();
  173 | 
  174 |   // The name's first row, unless one id was asked for: the search matches by
  175 |   // substring, and the id alone names the row then. What the search box finds
  176 |   // need not be what the row shows — a skeletonized morphology is found by
  177 |   // the neuron id in its description and shown under its mesh's id.
  178 |   const row = (
  179 |     rowId
  180 |       ? listing.rows.and(page.locator(`[row-id="${rowId}"]`))
  181 |       : listing.rows.filter({ hasText: name })
  182 |   ).first();
  183 |   return (await appears(row)) ? row : null;
  184 | }
  185 | 
  186 | /** Picks the row `searchEntity` found for `name`. Returns a reason when it offers nothing to pick. */
  187 | export async function pickEntity(
  188 |   page: Page,
  189 |   selection: ScanConfigSelection,
  190 |   name: string,
  191 |   row: Locator
  192 | ): Promise<WorkflowUnavailable> {
  193 |   const browse = workflowBrowse(page);
  194 |   const listing = entityListing(page);
  195 | 
  196 |   if (selection.mode === 'multiple') {
  197 |     const checkbox = selectionCheckbox(listing, await row.getAttribute('row-index'));
  198 |     if ((await checkbox.count()) === 0) {
  199 |       return `The "${name}" listing offers nothing to tick, so nothing can be selected.`;
  200 |     }
  201 |     await pickRow(
  202 |       name,
  203 |       () => checkbox.check(NO_NAVIGATION),
  204 |       () => expect(checkbox).toBeChecked({ timeout: 5_000 })
  205 |     );
  206 |     return null;
  207 |   }
  208 | 
  209 |   await pickRow(
  210 |     name,
  211 |     () => entityNameCell(row, name).click(NO_NAVIGATION),
  212 |     () => expect(browse.useModel).toBeVisible({ timeout: 5_000 })
  213 |   );
  214 |   return null;
  215 | }
  216 | 
  217 | /** Takes what was picked into the editor. */
  218 | export async function useChosenEntities(page: Page, selection: ScanConfigSelection): Promise<void> {
  219 |   const browse = workflowBrowse(page);
  220 | 
  221 |   await (selection.mode === 'single' ? browse.useModel : browse.useSelection).click();
  222 | 
  223 |   // The editor is a route, so this waits on the navigation clock rather than
  224 |   // the shorter one an assertion gets.
  225 |   await page.waitForURL(/\/configure\//);
  226 | }
  227 | 
  228 | /**
  229 |  * Picks what the workflow works from. Returns a reason when the project has none.
  230 |  *
  231 |  * The listing, each search and pick, and the step into the editor are steps
  232 |  * of their own above, so a film can look closer between them.
  233 |  */
  234 | export async function chooseEntities(
  235 |   page: Page,
  236 |   selection: ScanConfigSelection,
  237 |   rowId?: string
  238 | ): Promise<WorkflowUnavailable> {
  239 |   if (selection.mode === 'none') return null;
  240 | 
  241 |   await openEntityListing(page, selection);
  242 | 
  243 |   for (const name of selection.entities) {
  244 |     const row = await searchEntity(page, name, rowId);
  245 |     if (!row) return `This project holds no "${name}" to build from.`;
  246 | 
  247 |     const unpickable = await pickEntity(page, selection, name, row);
  248 |     if (unpickable) return unpickable;
  249 |   }
  250 | 
  251 |   await useChosenEntities(page, selection);
  252 |   return null;
  253 | }
  254 | 
```