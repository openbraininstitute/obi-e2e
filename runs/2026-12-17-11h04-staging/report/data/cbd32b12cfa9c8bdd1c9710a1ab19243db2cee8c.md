# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/memodel/view/view.spec.ts >> ME-model details >> Open the full ME-model page
- Location: scenarios/data/memodel/view/view.spec.ts:55:2

# Error details

```
Error: simulate is missing.

expect(locator).toHaveCount(expected) failed

Locator:  getByTestId('data-view-actions').getByTestId('data-view-action-simulate')
Expected: 1
Received: 0
Timeout:  30000ms

Call log:
  - Expect "to.have.count" with timeout 30000ms
  - waiting for getByTestId('data-view-actions').getByTestId('data-view-action-simulate')
    63 × locator resolved to 0 elements
       - unexpected value "0"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e7]:
    - generic [ref=e9]:
      - generic [ref=e10]:
        - menubar "t1/e2e-50037773765-1" [ref=e13]:
          - button "CI Test User" [ref=e14] [cursor=pointer]:
            - img "UserFilled" [ref=e15]
          - button [ref=e19] [cursor=pointer]:
            - heading "t1" [level=3] [ref=e20]
          - button "e2e-50037773765-1" [ref=e23] [cursor=pointer]
          - button "toggle-workspace-panel" [ref=e24] [cursor=pointer]
        - link "Coins 0.00" [ref=e27] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/581a7a65-39ae-4c5d-a2ee-db1e5fd1ff6c/credits
          - img "Coins"
          - generic [ref=e28]: "0.00"
      - generic [ref=e29]:
        - link "Home" [ref=e32] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/581a7a65-39ae-4c5d-a2ee-db1e5fd1ff6c
          - img "Home"
        - link "Learn Learn" [ref=e35] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/581a7a65-39ae-4c5d-a2ee-db1e5fd1ff6c/learn
          - generic [ref=e36]: Learn
          - img "Learn"
        - link "Data Explore" [ref=e39] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/581a7a65-39ae-4c5d-a2ee-db1e5fd1ff6c/data
          - generic [ref=e40]: Data
          - img "Explore"
        - link "Workflows Workflow" [ref=e43] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/581a7a65-39ae-4c5d-a2ee-db1e5fd1ff6c/workflows
          - generic [ref=e44]: Workflows
          - img "Workflow"
        - link "Notebooks Notebook" [ref=e47] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/581a7a65-39ae-4c5d-a2ee-db1e5fd1ff6c/notebooks
          - generic [ref=e48]: Notebooks
          - img "Notebook"
        - link "Reports" [ref=e51] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/581a7a65-39ae-4c5d-a2ee-db1e5fd1ff6c/reports
        - generic [ref=e54]:
          - generic [ref=e55] [cursor=pointer]:
            - img "Feedback star"
          - generic [ref=e56]: Feedback
    - generic [ref=e58]:
      - generic [ref=e59]:
        - navigation "Breadcrumb" [ref=e62]:
          - list [ref=e63]:
            - listitem [ref=e64]:
              - link "Data" [ref=e65] [cursor=pointer]:
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/581a7a65-39ae-4c5d-a2ee-db1e5fd1ff6c/data?s=all
            - listitem [ref=e66]
            - listitem [ref=e69]:
              - link "Model" [ref=e70] [cursor=pointer]:
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/581a7a65-39ae-4c5d-a2ee-db1e5fd1ff6c/data?s=all&group=models
            - listitem [ref=e71]
            - listitem [ref=e74]:
              - link "ME-model" [ref=e75] [cursor=pointer]:
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/581a7a65-39ae-4c5d-a2ee-db1e5fd1ff6c/data/browse/entity/memodel?s=all&group=models&scope=public
            - listitem [ref=e76]
            - listitem [ref=e79]:
              - generic [ref=e81]:
                - generic [ref=e82]: MEM__jy180314_B_idA__dNAD_lt
                - generic [ref=e83]: b_VPM_TC
        - link [ref=e85] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/581a7a65-39ae-4c5d-a2ee-db1e5fd1ff6c/data/browse/entity/memodel?group=models&scope=public
          - img "close" [ref=e86]
      - generic [ref=e90]:
        - generic [ref=e91]:
          - generic [ref=e92]:
            - link "Overview" [ref=e93] [cursor=pointer]:
              - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/581a7a65-39ae-4c5d-a2ee-db1e5fd1ff6c/data/view/memodel/9f521816-d2f5-4257-bf77-7da1de301063/overview?s=all
            - link "Analysis" [ref=e96] [cursor=pointer]:
              - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/581a7a65-39ae-4c5d-a2ee-db1e5fd1ff6c/data/view/memodel/9f521816-d2f5-4257-bf77-7da1de301063/analysis?s=all
            - link "Configuration" [ref=e99] [cursor=pointer]:
              - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/581a7a65-39ae-4c5d-a2ee-db1e5fd1ff6c/data/view/memodel/9f521816-d2f5-4257-bf77-7da1de301063/configuration?s=all
            - link "Related artifacts" [ref=e102] [cursor=pointer]:
              - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/581a7a65-39ae-4c5d-a2ee-db1e5fd1ff6c/data/view/memodel/9f521816-d2f5-4257-bf77-7da1de301063/related-artifacts?s=all
          - generic [ref=e106]:
            - generic [ref=e107]: Start workflow
            - button "Simulate single neuron experiment" [ref=e108] [cursor=pointer]:
              - generic [ref=e109]: Simulate single neuron
              - img "experiment" [ref=e111]
            - button "Build synaptome tool" [ref=e112] [cursor=pointer]:
              - generic [ref=e113]: Build synaptome
              - img "tool" [ref=e115]
          - generic [ref=e116]:
            - button "Copy ID copy" [ref=e117] [cursor=pointer]:
              - generic [ref=e118]: Copy ID
              - img "copy" [ref=e120]
            - button "Download download" [ref=e121] [cursor=pointer]:
              - generic [ref=e122]: Download
              - img "download" [ref=e124]
        - generic [ref=e127]:
          - generic [ref=e128]:
            - generic [ref=e129]: MEM__jy180314_B_idA__dNAD_ltb_VPM_TC
            - generic [ref=e131]: "Thalamus mouse morpho-electrical model. Source of this model: Iavarone et al., 2023, Cell Reports 42, 112200. doi: https://doi.org/10.1016/j.celrep.2023.112200"
          - generic [ref=e134]:
            - generic [ref=e135]:
              - generic [ref=e136]: Created by
              - generic [ref=e137]: service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa
            - generic [ref=e138]:
              - generic [ref=e139]: Contributors
              - generic [ref=e140]: service-account-obp-singlecell-uploader-sa service-account-obp-singlecell-uploader-sa
            - generic [ref=e143]:
              - generic [ref=e144]: Institutional Contributors
              - generic [ref=e145]: —
            - generic [ref=e146]:
              - generic [ref=e147]: Registration date
              - generic [ref=e148]: 21.05.2025
            - generic [ref=e149]:
              - generic [ref=e150]: Brain Region
              - generic [ref=e151]: Thalamus
            - generic [ref=e152]:
              - generic [ref=e153]: Validated
              - generic [ref=e154]: "True"
            - generic [ref=e155]:
              - generic [ref=e156]: M-Type
              - generic "VPM_TC" [ref=e158]
            - generic [ref=e159]:
              - generic [ref=e160]: E-Type
              - generic "dNAD_ltb" [ref=e162]
            - generic [ref=e163]:
              - generic [ref=e164]: Species
              - generic "Mus musculus" [ref=e166]
            - generic [ref=e167]:
              - generic [ref=e168]: Strain
              - generic [ref=e169]: —
            - generic [ref=e170]:
              - generic [ref=e171]: Lifecycle status
              - generic [ref=e172]: Active
    - button "expand AI assistant" [ref=e175] [cursor=pointer]:
      - generic [ref=e178]: OBI Assistant
  - alert [ref=e179]: MEM__jy180314_B_idA__dNAD_ltb_VPM_TC
```

# Test source

```ts
  1  | /** The detail page's action menu is exactly the set its type is supposed to show. */
  2  | 
  3  | import type { DetailActions, DetailActionState } from '@fixtures/detail-actions';
  4  | import { expect, type Page } from '@playwright/test';
  5  | 
  6  | const TEST_ID = {
  7  |   copyId: 'data-view-action-copy-id',
  8  |   simulate: 'data-view-action-simulate',
  9  |   build: 'data-view-action-build',
  10 |   download: 'data-view-action-download',
  11 |   delete: 'data-view-action-delete',
  12 | } as const;
  13 | 
  14 | /**
  15 |  * The buttons on the open detail page equal `expected`.
  16 |  *
  17 |  * Presence is not enough: an action the type grew, or one it lost, both fail.
  18 |  * Enabled and disabled are different states, because a draft entity keeps
  19 |  * Simulate and Build on screen and refuses them.
  20 |  */
  21 | export async function expectDetailActions(
  22 |   page: Page,
  23 |   expected: DetailActions | null
  24 | ): Promise<void> {
  25 |   const menu = page.getByTestId('data-view-actions');
  26 |   if (expected === null) {
  27 |     await expect(menu, 'This page should not have an action menu.').toHaveCount(0);
  28 |     return;
  29 |   }
  30 |   await expect(menu).toBeVisible();
  31 | 
  32 |   const found = await menu
  33 |     .locator('[data-testid^="data-view-action-"]')
  34 |     .evaluateAll((elements) => elements.map((element) => element.getAttribute('data-testid')));
  35 |   const known = new Set<string>(Object.values(TEST_ID));
  36 |   const unexpected = [...new Set(found.filter((id) => id !== null && !known.has(id)))];
  37 |   expect(unexpected, `The detail menu has an action this check does not know.`).toEqual([]);
  38 | 
  39 |   for (const [name, state] of Object.entries(expected) as [
  40 |     keyof DetailActions,
  41 |     DetailActionState,
  42 |   ][]) {
  43 |     const action = menu.getByTestId(TEST_ID[name]);
  44 |     if (state === 'absent') {
  45 |       await expect(action, `${name} is on a page that should not offer it.`).toHaveCount(0);
  46 |       continue;
  47 |     }
> 48 |     await expect(action, `${name} is missing.`).toHaveCount(1);
     |                                                ^ Error: simulate is missing.
  49 |     if (state === 'enabled') await expect(action).toBeEnabled();
  50 |     else await expect(action).toBeDisabled();
  51 |   }
  52 | }
  53 | 
```