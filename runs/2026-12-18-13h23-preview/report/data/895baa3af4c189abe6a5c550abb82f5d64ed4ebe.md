# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/data/single-neuron-circuit/view/view.spec.ts >> Synaptome details >> Open the full Synaptome page
- Location: scenarios/data/single-neuron-circuit/view/view.spec.ts:49:2

# Error details

```
Error: The detail page shows other buttons than its type should.

The detail page shows other buttons than its type should.

expect(received).toEqual(expected) // deep equality

- Expected  - 0
+ Received  + 1

@@ -2,6 +2,7 @@
    "build-circuit_synaptic_physiology_campaign",
    "build-extracellular_recording_array_campaign",
    "copy-id",
    "download",
    "extract-circuit_extraction_campaign",
+   "simulate",
  ]

Call Log:
- Timeout 30000ms exceeded while waiting on the predicate
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e7]:
    - generic [ref=e9]:
      - generic [ref=e10]:
        - menubar "t1/e2e-50295266693-1" [ref=e13]:
          - button "CI Test User" [ref=e14] [cursor=pointer]:
            - img "UserFilled" [ref=e15]
          - button [ref=e19] [cursor=pointer]:
            - heading "t1" [level=3] [ref=e20]
          - button "e2e-50295266693-1" [ref=e23] [cursor=pointer]
          - button "toggle-workspace-panel" [ref=e24] [cursor=pointer]
        - link "Coins 2000.00" [ref=e27] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/2af87900-7776-4d16-8e07-28df503237d9/credits
          - img "Coins"
          - generic [ref=e28]: "2000.00"
      - generic [ref=e29]:
        - link "Home" [ref=e32] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/2af87900-7776-4d16-8e07-28df503237d9
          - img "Home"
        - link "Learn Learn" [ref=e35] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/2af87900-7776-4d16-8e07-28df503237d9/learn
          - generic [ref=e36]: Learn
          - img "Learn"
        - link "Data Explore" [ref=e39] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/2af87900-7776-4d16-8e07-28df503237d9/data
          - generic [ref=e40]: Data
          - img "Explore"
        - link "Workflows Workflow" [ref=e43] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/2af87900-7776-4d16-8e07-28df503237d9/workflows
          - generic [ref=e44]: Workflows
          - img "Workflow"
        - link "Notebooks Notebook" [ref=e47] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/2af87900-7776-4d16-8e07-28df503237d9/notebooks
          - generic [ref=e48]: Notebooks
          - img "Notebook"
        - link "Reports" [ref=e51] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/2af87900-7776-4d16-8e07-28df503237d9/reports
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
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/2af87900-7776-4d16-8e07-28df503237d9/data?s=all
            - listitem [ref=e66]
            - listitem [ref=e69]:
              - link "Model" [ref=e70] [cursor=pointer]:
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/2af87900-7776-4d16-8e07-28df503237d9/data?s=all&group=models
            - listitem [ref=e71]
            - listitem [ref=e74]:
              - link "Synaptome" [ref=e75] [cursor=pointer]:
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/2af87900-7776-4d16-8e07-28df503237d9/data/browse/entity/single-neuron-circuit?s=all&group=models
            - listitem [ref=e76]
            - listitem [ref=e79]:
              - generic [ref=e81]:
                - generic [ref=e82]: rCA1-CYLINDER-REF__6211__cNA
                - generic [ref=e83]: C__SO_BP
        - link [ref=e85] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/2af87900-7776-4d16-8e07-28df503237d9/data/browse/entity/single-neuron-circuit?group=models
          - img "close" [ref=e86]
      - generic [ref=e90]:
        - generic [ref=e91]:
          - generic [ref=e92]:
            - link "Overview" [ref=e93] [cursor=pointer]:
              - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/2af87900-7776-4d16-8e07-28df503237d9/data/view/single-neuron-circuit/2df52086-6b56-4333-a2eb-6c31d13e9e6a/overview?s=all
            - link "Configuration" [ref=e96] [cursor=pointer]:
              - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/2af87900-7776-4d16-8e07-28df503237d9/data/view/single-neuron-circuit/2df52086-6b56-4333-a2eb-6c31d13e9e6a/configuration?s=all
            - link "Related publications" [ref=e99] [cursor=pointer]:
              - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/2af87900-7776-4d16-8e07-28df503237d9/data/view/single-neuron-circuit/2df52086-6b56-4333-a2eb-6c31d13e9e6a/related-publications?s=all
            - link "Related artifacts" [ref=e102] [cursor=pointer]:
              - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/2af87900-7776-4d16-8e07-28df503237d9/data/view/single-neuron-circuit/2df52086-6b56-4333-a2eb-6c31d13e9e6a/related-artifacts?s=all
          - generic [ref=e106]:
            - generic [ref=e107]: Start workflow
            - button "Simulate circuit experiment" [ref=e108] [cursor=pointer]:
              - generic [ref=e109]: Simulate circuit
              - img "experiment" [ref=e111]
            - button "Recording array tool" [ref=e112] [cursor=pointer]:
              - generic [ref=e113]: Recording array
              - img "tool" [ref=e115]
            - button "Parameterize synapses tool" [ref=e116] [cursor=pointer]:
              - generic [ref=e117]: Parameterize synapses
              - img "tool" [ref=e119]
            - button "Extract circuit export" [ref=e120] [cursor=pointer]:
              - generic [ref=e121]: Extract circuit
              - img "export" [ref=e123]
          - generic [ref=e124]:
            - button "Copy ID copy" [ref=e125] [cursor=pointer]:
              - generic [ref=e126]: Copy ID
              - img "copy" [ref=e128]
            - button "Download download" [ref=e129] [cursor=pointer]:
              - generic [ref=e130]: Download
              - img "download" [ref=e132]
        - generic [ref=e135]:
          - generic [ref=e136]:
            - generic [ref=e137]: rCA1-CYLINDER-REF__6211__cNAC__SO_BP
            - generic [ref=e139]: A single neuron synaptome from rCA1-CYLINDER-REF circuit, located in Layer SO. The neuron (me-model) has an e-type cNAC, m-type SO_BP, morphology class INT and has a SONATA circuit node id of 6211 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_cNAC_970911C_2019030512040 and morphology 980120A_-_Scale_x1.000_y1.150_z1.000_-_Clone_0.
          - generic [ref=e141]:
            - generic [ref=e144]:
              - generic:
                - generic [ref=e146]:
                  - generic [ref=e147]:
                    - generic:
                      - generic:
                        - button "View from +X" [ref=e150] [cursor=pointer]: X
                        - button "View from +Y" [ref=e151] [cursor=pointer]: "Y"
                        - button "View from +Z" [ref=e152] [cursor=pointer]: Z
                        - button "View from −X" [ref=e153] [cursor=pointer]
                        - button "View from −Y" [ref=e154] [cursor=pointer]
                        - button "View from −Z" [ref=e155] [cursor=pointer]
                      - generic: Hold Ctrl + scroll to zoom
                  - complementary "Synapses" [ref=e156]:
                    - button "Synapses" [expanded] [ref=e157] [cursor=pointer]
                    - list [ref=e164]:
                      - listitem [ref=e165]:
                        - generic [ref=e167]: Excitatory
                        - button "Hide Excitatory synapses" [ref=e168] [cursor=pointer]
                      - listitem [ref=e171]:
                        - generic [ref=e173]: Inhibitory
                        - button "Hide Inhibitory synapses" [ref=e174] [cursor=pointer]
                - generic:
                  - generic:
                    - generic [ref=e177]:
                      - generic [ref=e178]:
                        - button "3D visualization" [pressed] [ref=e179] [cursor=pointer]
                        - button "Circuit visualization" [ref=e182] [cursor=pointer]
                      - button "Show nodes table" [ref=e185] [cursor=pointer]
                      - button "Full screen" [ref=e188] [cursor=pointer]
                      - generic [ref=e191]:
                        - button "Viewer settings" [ref=e192] [cursor=pointer]
                        - button "Populations 1 of 2" [ref=e195] [cursor=pointer]:
                          - generic [ref=e198]: Populations
                          - generic [ref=e199]: 1 of 2
                    - button "Re-centre view" [ref=e203] [cursor=pointer]
            - generic [ref=e206]:
              - generic [ref=e207]:
                - generic [ref=e208]: Created by
                - generic [ref=e209]: ilkan kilic
              - generic [ref=e210]:
                - generic [ref=e211]: Contributors
                - generic [ref=e213]:
                  - generic [ref=e214]:
                    - generic [ref=e215]: Marwan Abdellah;
                    - generic [ref=e216]: Alberto Antonietti;
                    - generic [ref=e217]: Anton Arkhipov;
                    - generic [ref=e218]: Alexis Arnaudon;
                    - generic [ref=e219]: Maxim Bazhenov;
                    - text: Davide Bella
                  - button "View 58 Contributors" [ref=e220] [cursor=pointer]
              - generic [ref=e222]:
                - generic [ref=e223]: Institutional Contributors
                - generic [ref=e225]:
                  - generic [ref=e226]:
                    - generic [ref=e227]: Allen Institute for Brain Science, Seattle, WA, USA;
                    - generic [ref=e228]: Blue Brain Project, École polytechnique fédérale de Lausanne (EPFL), Geneva, Switzerland;
                    - generic [ref=e229]: Centre Hospitalier Universitaire (CHU) Sainte-Justine Research Center, Montréal, Canada;
                    - generic [ref=e230]: Department of Engineering "Enzo Ferrari", University of Modena and Reggio Emilia, Modena, Italy;
                    - generic [ref=e231]: Department of Neurosciences, Faculty of Medicine, Université de Montréal, Montréal, Canada;
                    - text: Faculty of Information Technology and Bionics, Pázmány Péter Catholic University, Budapest, Hungary
                  - button "View 21 Contributors" [ref=e232] [cursor=pointer]
              - generic [ref=e234]:
                - generic [ref=e235]: Registration date
                - generic [ref=e236]: 18.12.2026
              - generic [ref=e237]:
                - generic [ref=e238]: Brain Region
                - generic [ref=e239]: Cornu ammonis 1
              - generic [ref=e240]:
                - generic [ref=e241]: Root circuit
                - generic [ref=e242]: rCA1
              - generic [ref=e243]:
                - generic [ref=e244]: License
                - link "CC BY 4.0 🔗" [ref=e246] [cursor=pointer]:
                  - /url: https://creativecommons.org/licenses/by/4.0/
              - generic [ref=e247]:
                - generic [ref=e248]: Number of connections
                - generic [ref=e249]: 10'183
              - generic [ref=e250]:
                - generic [ref=e251]: Number of synapses
                - generic [ref=e252]: 12'697
              - generic [ref=e253]:
                - generic [ref=e254]: Published in
                - generic [ref=e255]: Romani et al.
              - generic [ref=e256]:
                - generic [ref=e257]: Experiment date
                - generic [ref=e258]: 01.12.2026
              - generic [ref=e259]:
                - generic [ref=e260]: Contact email
                - link "romani.armando@gmail.com" [ref=e262] [cursor=pointer]:
                  - /url: mailto:romani.armando@gmail.com
              - generic [ref=e263]:
                - generic [ref=e264]: Lifecycle status
                - generic [ref=e265]: Active
            - generic [ref=e267]:
              - heading "Subject" [level=2] [ref=e268]
              - generic [ref=e269]:
                - generic [ref=e270]:
                  - generic [ref=e271]:
                    - generic [ref=e272]: Name
                    - generic [ref=e273]: Average rat
                  - generic [ref=e274]:
                    - generic [ref=e275]: Description
                    - generic [ref=e276]: Abstract representation of a rat model built from average statistical metrics across individual rats
                - generic [ref=e277]:
                  - generic [ref=e278]:
                    - generic [ref=e279]: Species
                    - generic [ref=e280]: Rattus norvegicus
                  - generic [ref=e281]:
                    - generic [ref=e282]: Strain
                    - generic [ref=e283]: —
                  - generic [ref=e284]:
                    - generic [ref=e285]: Sex
                    - generic [ref=e286]: unknown
                  - generic [ref=e287]:
                    - generic [ref=e288]: Weight
                    - generic [ref=e289]: —
                - generic [ref=e290]:
                  - generic [ref=e291]:
                    - generic [ref=e292]: Age
                    - generic [ref=e293]: —
                  - generic [ref=e294]:
                    - generic [ref=e295]: Age min
                    - generic [ref=e296]: —
                  - generic [ref=e297]:
                    - generic [ref=e298]: Age max
                    - generic [ref=e299]: —
                  - generic [ref=e300]:
                    - generic [ref=e301]: Age period
                    - generic [ref=e302]: —
    - button "expand AI assistant" [ref=e304] [cursor=pointer]:
      - generic [ref=e307]: OBI Assistant
  - alert [ref=e308]: rCA1-CYLINDER-REF__6211__cNAC__SO_BP
```

# Test source

```ts
  1  | /** The detail page's buttons are exactly the set its type is supposed to show. */
  2  | 
  3  | import { SHOWN } from '@locators/helpers';
  4  | import { expect, type Page } from '@playwright/test';
  5  | 
  6  | const PREFIX = 'data-view-action-';
  7  | 
  8  | /**
  9  |  * The buttons on the open detail page, the action menu and the "Start
  10 |  * workflow" box above it, equal `expected`, and each is enabled.
  11 |  *
  12 |  * Presence is not enough: a button the type grew, or one it lost, both fail.
  13 |  * Only shown buttons count: a page left behind stays mounted, hidden, with the
  14 |  * same ids (Next.js Cache Components).
  15 |  */
  16 | export async function expectDetailActions(
  17 |   page: Page,
  18 |   expected: readonly string[] | null
  19 | ): Promise<void> {
  20 |   const buttons = page.locator(`[data-testid^="${PREFIX}"]`).filter(SHOWN);
  21 |   if (expected === null) {
  22 |     await expect(
  23 |       page.getByTestId('data-view-actions').filter(SHOWN),
  24 |       'This page should not have an action menu.'
  25 |     ).toHaveCount(0);
  26 |     await expect(buttons).toHaveCount(0);
  27 |     return;
  28 |   }
  29 |   await expect(page.getByTestId('data-view-actions').filter(SHOWN)).toBeVisible();
  30 | 
  31 |   // The workflow buttons depend on feature flags, which can arrive after the menu.
  32 |   await expect
  33 |     .poll(
  34 |       async () =>
  35 |         (
  36 |           await buttons.evaluateAll((elements) =>
  37 |             elements.map((element) => element.getAttribute('data-testid') ?? '')
  38 |           )
  39 |         )
  40 |           .map((id) => id.slice(PREFIX.length))
  41 |           .toSorted(),
  42 |       'The detail page shows other buttons than its type should.'
  43 |     )
> 44 |     .toEqual(expected.toSorted());
     |     ^ Error: The detail page shows other buttons than its type should.
  45 | 
  46 |   for (const id of expected) {
  47 |     await expect(page.getByTestId(PREFIX + id).filter(SHOWN)).toBeEnabled();
  48 |   }
  49 | }
  50 | 
```