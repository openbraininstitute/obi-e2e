# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/virtual-labs/notebooks/notebooks.spec.ts >> Notebooks >> Searching narrows the notebooks
- Location: scenarios/virtual-labs/notebooks/notebooks.spec.ts:54:2

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTestId('data-table-container')
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "to.be.visible" with timeout 30000ms
  - waiting for getByTestId('data-table-container')
    - waiting for "https://main.preview.openbraininstitute.org/app/virtual-lab/sync" navigation to finish...
    - navigated to "https://main.preview.openbraininstitute.org/app/virtual-lab/sync"

```

```yaml
- menubar "t1/p1":
  - button "CI Test User":
    - img "UserFilled"
  - button "t1":
    - heading "t1" [level=3]
  - img
  - button "p1"
  - button "toggle-workspace-panel":
    - img
- link "Coins 0.00":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/64bf3a10-fc05-4321-a1cf-b8e11482528a/credits
  - img "Coins"
  - text: "0.00"
- link "Home":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/64bf3a10-fc05-4321-a1cf-b8e11482528a
  - img "Home"
- link "Data Explore":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/64bf3a10-fc05-4321-a1cf-b8e11482528a/data
  - text: Data
  - img "Explore"
- link "Workflows Workflow":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/64bf3a10-fc05-4321-a1cf-b8e11482528a/workflows
  - text: Workflows
  - img "Workflow"
- link "Notebooks Notebook":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/64bf3a10-fc05-4321-a1cf-b8e11482528a/notebooks
  - text: Notebooks
  - img "Notebook"
- link "Reports":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/64bf3a10-fc05-4321-a1cf-b8e11482528a/reports
- link:
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/64bf3a10-fc05-4321-a1cf-b8e11482528a/help
- text: Help
- img "Feedback star"
- text: Feedback
- link "p1":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/64bf3a10-fc05-4321-a1cf-b8e11482528a
- button "edit project details":
  - img
- text: p1
- button "active": Get started
- button "Quick access 16"
- button "Tutorials 23"
- button "Activities"
- heading "Data" [level=3]
- paragraph: Browse neuron morphologies, electrophysiology recordings, electrical models, synaptic properties, and microcircuit datasets through an interactive neuroscience data explorer.
- link "Explore data":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/64bf3a10-fc05-4321-a1cf-b8e11482528a/data
  - text: Explore data
  - img
- list:
  - listitem:
    - button "Male fruit fly CNS circuit":
      - text: Male fruit fly CNS circuit
      - img
  - listitem:
    - button "MICrONS microcircuit":
      - text: MICrONS microcircuit
      - img
  - listitem:
    - button "Human neurons":
      - text: Human neurons
      - img
  - listitem:
    - button "Rat neuron model with synapses":
      - text: Rat neuron model with synapses
      - img
- heading "Workflows" [level=3]
- paragraph: Launch neuroscience workflows to build ion channels, single-neuron models, synaptomes, microcircuits, and large-scale brain circuit simulations.
- link "Launch workflows":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/64bf3a10-fc05-4321-a1cf-b8e11482528a/workflows
  - text: Launch workflows
  - img
- list:
  - listitem:
    - button "Small microcircuit simulation":
      - text: Small microcircuit simulation
      - img
  - listitem:
    - button "Microcircuit simulation":
      - text: Microcircuit simulation
      - img
  - listitem:
    - button "Optimize neuron model":
      - text: Optimize neuron model
      - img
  - listitem:
    - button "Build ion channel":
      - text: Build ion channel
      - img
- heading "Notebooks" [level=3]
- paragraph: Discover, browse, execute, and adapt neuroscience notebooks to analyze datasets, reproduce experiments, and explore computational modeling methodologies.
- link "Run notebooks":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/64bf3a10-fc05-4321-a1cf-b8e11482528a/notebooks
  - text: Run notebooks
  - img
- list:
  - listitem:
    - button "MICrONS and extracted spines":
      - text: MICrONS and extracted spines
      - img
  - listitem:
    - button "Single neuron IV and FI curves":
      - text: Single neuron IV and FI curves
      - img
  - listitem:
    - button "Currentscape plots":
      - text: Currentscape plots
      - img
  - listitem:
    - button "Neuron morphology quality checks":
      - text: Neuron morphology quality checks
      - img
- heading "Leveraging AI assistants" [level=2]
- paragraph: Work with OBI data, models and simulations from the assistant you prefer.
- img
- heading "OBI Assistant" [level=3]
- text: Built in
- paragraph: Ask questions right here on the platform. The assistant opens in the side panel and works in this project.
- button "Open OBI Assistant":
  - text: Open OBI Assistant
  - img
- heading "Claude" [level=3]
- text: New
- paragraph: Add the Open Brain Institute plugin to Claude and search data, build models and run simulations from your chats.
- link "Set up the Claude plugin":
  - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/64bf3a10-fc05-4321-a1cf-b8e11482528a/ai-assistants/claude
  - text: Set up the Claude plugin
  - img
- img
- heading "ChatGPT" [level=3]
- text: Coming soon
- paragraph: Use OBI from ChatGPT. Setup instructions are on their way.
- button "Instructions coming soon" [disabled]
- button "expand AI assistant":
  - img
  - text: OBI Assistant
- alert
```

# Test source

```ts
  1   | import { AUTHENTICATED } from '@fixtures/tags';
  2   | import { expect, test } from '@fixtures/test';
  3   | import { columnFilter } from '@locators/column-filter';
  4   | import { entityListing } from '@locators/listing';
  5   | import type { Page } from '@playwright/test';
  6   | 
  7   | import { COLUMNS, notebooks, notebooksRoute, PROPERTIES } from './locators';
  8   | 
  9   | const FIRST_NOTEBOOK = 'Visualize and test synapse mapping';
  10  | const FILTERED_NOTEBOOK = 'Circuit registration';
  11  | 
  12  | /**
  13  |  * What the listing says it holds, e.g. "40 results".
  14  |  *
  15  |  * Compared as the text rather than as a number, because narrowing the listing
  16  |  * only changes it after a pause: a count read too early is the old one, and two
  17  |  * early reads agree with each other.
  18  |  */
  19  | function stated(page: Page) {
  20  |   return entityListing(page).resultCount;
  21  | }
  22  | 
  23  | function count(text: string): number {
  24  |   return Number(text.replace(/[^\d]/g, ''));
  25  | }
  26  | 
  27  | test.describe('Notebooks', () => {
  28  |   test.beforeEach(async ({ page, workspace }) => {
  29  |     await page.goto(notebooksRoute(workspace.labId, workspace.projectId));
> 30  |     await expect(entityListing(page).table).toBeVisible();
      |                                            ^ Error: expect(locator).toBeVisible() failed
  31  |     await expect(stated(page)).toContainText(/\d+ results/);
  32  |   });
  33  | 
  34  |   test('See the notebooks the platform publishes', { tag: AUTHENTICATED }, async ({ page }) => {
  35  |     const view = notebooks(page);
  36  | 
  37  |     await expect(view.scope('public')).toBeVisible();
  38  |     await expect(view.scope('project')).toBeVisible();
  39  |     await expect(view.scope('public')).toHaveAttribute('aria-selected', 'true');
  40  | 
  41  |     expect(count(await stated(page).innerText())).toBeGreaterThan(0);
  42  | 
  43  |     await expect(view.openJupyter).toBeVisible();
  44  |   });
  45  | 
  46  |   test('The listing shows the same five columns', { tag: AUTHENTICATED }, async ({ page }) => {
  47  |     const listing = entityListing(page);
  48  | 
  49  |     for (const column of COLUMNS) {
  50  |       await expect(listing.columnHeader(column)).toBeVisible();
  51  |     }
  52  |   });
  53  | 
  54  |   test('Searching narrows the notebooks', { tag: AUTHENTICATED }, async ({ page }) => {
  55  |     const listing = entityListing(page);
  56  |     const view = notebooks(page);
  57  | 
  58  |     await listing.search.fill(FIRST_NOTEBOOK);
  59  | 
  60  |     await expect(view.row(FIRST_NOTEBOOK)).toBeVisible();
  61  |     await expect(view.row(FILTERED_NOTEBOOK)).toBeHidden();
  62  |   });
  63  | 
  64  |   test('Clearing the search brings them all back', { tag: AUTHENTICATED }, async ({ page }) => {
  65  |     const listing = entityListing(page);
  66  |     const view = notebooks(page);
  67  | 
  68  |     await listing.search.fill(FIRST_NOTEBOOK);
  69  |     await expect(view.row(FILTERED_NOTEBOOK)).toBeHidden();
  70  | 
  71  |     await listing.search.fill('');
  72  | 
  73  |     await expect(listing.search).toHaveValue('');
  74  |     await expect(view.row(FIRST_NOTEBOOK)).toBeVisible();
  75  |     await expect(view.row(FILTERED_NOTEBOOK)).toBeVisible();
  76  |   });
  77  | 
  78  |   test('Filtering by name narrows the notebooks', { tag: AUTHENTICATED }, async ({ page }) => {
  79  |     const view = notebooks(page);
  80  |     const filter = columnFilter(page);
  81  |     const before = await stated(page).innerText();
  82  | 
  83  |     await filter.trigger('Name').click();
  84  |     await filter.value.fill(FILTERED_NOTEBOOK);
  85  |     await filter.apply.click();
  86  | 
  87  |     await expect(stated(page)).not.toHaveText(before);
  88  |     expect(count(await stated(page).innerText())).toBeLessThan(count(before));
  89  |     await expect(view.row(FILTERED_NOTEBOOK)).toBeVisible();
  90  |   });
  91  | 
  92  |   test(
  93  |     'Clearing the name filter brings them all back',
  94  |     { tag: AUTHENTICATED },
  95  |     async ({ page }) => {
  96  |       const filter = columnFilter(page);
  97  |       const before = await stated(page).innerText();
  98  | 
  99  |       await filter.trigger('Name').click();
  100 |       await filter.value.fill(FILTERED_NOTEBOOK);
  101 |       await filter.apply.click();
  102 |       await expect(stated(page)).not.toHaveText(before);
  103 | 
  104 |       await filter.trigger('Name').click();
  105 |       await filter.reset.click();
  106 | 
  107 |       await expect(stated(page)).toHaveText(before);
  108 |     }
  109 |   );
  110 | 
  111 |   test('Opening a notebook shows what it does', { tag: AUTHENTICATED }, async ({ page }) => {
  112 |     const view = notebooks(page);
  113 | 
  114 |     await view.row(FIRST_NOTEBOOK).click();
  115 | 
  116 |     await expect(view.detail.panel).toBeVisible();
  117 |     await expect(view.detail.name).toHaveText(FIRST_NOTEBOOK);
  118 | 
  119 |     for (const [label, key] of Object.entries(PROPERTIES)) {
  120 |       await expect(view.detail.property(key)).toContainText(label);
  121 |     }
  122 | 
  123 |     await expect(view.detail.cells).toBeVisible();
  124 |     await expect(view.detail.download).toBeVisible();
  125 |     await expect(view.detail.run).toBeVisible();
  126 |     await expect(view.detail.viewDetails).toBeVisible();
  127 |   });
  128 | 
  129 |   test("Switching to my project's notebooks", { tag: AUTHENTICATED }, async ({ page }) => {
  130 |     const view = notebooks(page);
```