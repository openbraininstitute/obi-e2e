# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/workflows/simulate-small-microcircuit/simulate-small-microcircuit.spec.ts >> Small microcircuit simulation >> Generate a simulation campaign and launch it: a constant current clamp on every biophysical neuron
- Location: scenarios/workflows/simulate-small-microcircuit/simulate-small-microcircuit.spec.ts:41:4

# Error details

```
Error: The scene never finished drawing, so the page never answered again.

expect(locator).toBeHidden() failed

Locator: getByTestId('visualization-loading').or(getByRole('status', { name: /Loading visualization|Downloading nodes|Drawing morphologies/ }))
Expected: hidden
Error: strict mode violation: getByTestId('visualization-loading').or(getByRole('status', { name: /Loading visualization|Downloading nodes|Drawing morphologies/ })) resolved to 2 elements:
    1) <div role="status" aria-live="polite" aria-label="Loading visualization…" data-testid="visualization-loading" class="absolute inset-0 z-10 bg-white/90 backdrop-blur-[1px]">…</div> aka getByRole('status', { name: 'Loading visualization…' })
    2) <div role="status" aria-live="polite" data-testid="visualization-loading" aria-label="Drawing morphologies… 0 of 9" class="absolute inset-0 z-10 bg-white/90 backdrop-blur-[1px]">…</div> aka getByRole('status', { name: 'Drawing morphologies… 0 of' })

Call log:
  - Expect "to.be.hidden" with timeout 180000ms
  - waiting for getByTestId('visualization-loading').or(getByRole('status', { name: /Loading visualization|Downloading nodes|Drawing morphologies/ }))
    5 × locator resolved to <div role="status" aria-live="polite" aria-label="Loading visualization…" data-testid="visualization-loading" class="absolute inset-0 z-10 bg-white/90 backdrop-blur-[1px]">…</div>
      - unexpected value "visible"
    - locator resolved to <div role="status" aria-live="polite" data-testid="visualization-loading" aria-label="Downloading nodes… 3 MB of 4 MB" class="absolute inset-0 z-10 bg-white/90 backdrop-blur-[1px]">…</div>
    - unexpected value "visible"

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e7]:
    - generic [ref=e9]:
      - generic [ref=e10]:
        - menubar "t1/e2e-48417960284-1" [ref=e13]:
          - button "CI Test User" [ref=e14] [cursor=pointer]:
            - img "UserFilled" [ref=e15]
          - button [ref=e19] [cursor=pointer]:
            - heading "t1" [level=3] [ref=e20]
          - button "e2e-48417960284-1" [ref=e23] [cursor=pointer]
          - button "toggle-workspace-panel" [ref=e24] [cursor=pointer]
        - link "Coins 1976.50" [ref=e27] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3ee220c7-95a0-4a5e-a7e6-ed540c28b523/credits
          - img "Coins"
          - generic [ref=e28]: "1976.50"
      - generic [ref=e29]:
        - link "Home" [ref=e32] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3ee220c7-95a0-4a5e-a7e6-ed540c28b523
          - img "Home"
        - link "Data Explore" [ref=e35] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3ee220c7-95a0-4a5e-a7e6-ed540c28b523/data
          - generic [ref=e36]: Data
          - img "Explore"
        - link "Workflows Workflow" [ref=e39] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3ee220c7-95a0-4a5e-a7e6-ed540c28b523/workflows
          - generic [ref=e40]: Workflows
          - img "Workflow"
        - link "Notebooks Notebook" [ref=e43] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3ee220c7-95a0-4a5e-a7e6-ed540c28b523/notebooks
          - generic [ref=e44]: Notebooks
          - img "Notebook"
        - link "Reports" [ref=e47] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3ee220c7-95a0-4a5e-a7e6-ed540c28b523/reports
        - generic [ref=e50]:
          - link [ref=e51] [cursor=pointer]:
            - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3ee220c7-95a0-4a5e-a7e6-ed540c28b523/help
          - generic [ref=e52]: Help
        - generic [ref=e54]:
          - generic [ref=e55] [cursor=pointer]:
            - img "Feedback star"
          - generic [ref=e56]: Feedback
    - generic [ref=e60]:
      - tablist "simulate workflow" [ref=e62]:
        - tab "configuration" [selected] [ref=e67] [cursor=pointer]
        - tab "simulations" [disabled] [ref=e75]
        - navigation "Breadcrumb" [ref=e83]:
          - list [ref=e84]:
            - listitem [ref=e85]:
              - link "Simulate" [ref=e86] [cursor=pointer]:
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3ee220c7-95a0-4a5e-a7e6-ed540c28b523/workflows?activity=simulate
            - listitem [ref=e87]
            - listitem [ref=e90]:
              - link "Small microcircuit" [ref=e91] [cursor=pointer]:
                - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/3ee220c7-95a0-4a5e-a7e6-ed540c28b523/workflows?activity=simulate&type=small_microcircuit_simulation
            - listitem [ref=e92]
            - listitem [ref=e95]:
              - generic [ref=e97]:
                - generic [ref=e98]: rCA1-CYLINDER-REF-1P
                - generic [ref=e99]: C-8PV-01
      - tabpanel "configuration" [ref=e100]:
        - generic [ref=e104]:
          - form "Configuration" [ref=e105]:
            - generic [ref=e107]:
              - generic [ref=e108]:
                - generic [ref=e109]:
                  - generic [ref=e110]:
                    - heading "Setup" [level=4] [ref=e111]
                    - button "Ask AI" [ref=e112] [cursor=pointer]
                  - button "Info" [ref=e119] [cursor=pointer]
                  - button "Initialization" [ref=e124] [cursor=pointer]
                - generic [ref=e126]:
                  - heading "Targets" [level=4] [ref=e128]
                  - generic [ref=e130]:
                    - button "Neuron sets" [ref=e132] [cursor=pointer]
                    - button "Add neuron set" [ref=e136] [cursor=pointer]
                  - generic [ref=e140]:
                    - button "Morphology locations" [ref=e142] [cursor=pointer]
                    - button "Add morphology location" [ref=e146] [cursor=pointer]
                - generic [ref=e149]:
                  - heading "Stimuli & recordings" [level=4] [ref=e151]
                  - generic [ref=e153]:
                    - button "Stimuli" [ref=e155] [cursor=pointer]
                    - button "Add stimulus" [ref=e159] [cursor=pointer]
                  - generic [ref=e163]:
                    - button "Recordings" [ref=e165] [cursor=pointer]
                    - button "Add recording" [ref=e169] [cursor=pointer]
                - generic [ref=e172]:
                  - heading "Distributions" [level=4] [ref=e174]
                  - generic [ref=e176]:
                    - button "Distributions" [ref=e178] [cursor=pointer]
                    - button "Add distribution" [ref=e182] [cursor=pointer]
                - generic [ref=e185]:
                  - heading "Manipulations" [level=4] [ref=e187]
                  - generic [ref=e189]:
                    - button "Neuronal manipulations" [ref=e191] [cursor=pointer]
                    - button "Add neuronal manipulation" [ref=e195] [cursor=pointer]
                  - generic [ref=e199]:
                    - button "Synaptic manipulations" [ref=e201] [cursor=pointer]
                    - button "Add synaptic manipulation" [ref=e205] [cursor=pointer]
                - generic [ref=e208]:
                  - heading "Events" [level=4] [ref=e210]
                  - generic [ref=e212]:
                    - button "Timestamps" [active] [ref=e214] [cursor=pointer]
                    - button "Add timestamps" [ref=e218] [cursor=pointer]
              - button "Generate simulation(s)" [ref=e222] [cursor=pointer]
            - generic [ref=e227]:
              - generic [ref=e229]:
                - heading "Add new..." [level=3] [ref=e230]
                - button "Close" [ref=e231] [cursor=pointer]:
                  - img "close" [ref=e232]
              - button "Single timestamp A single timestamp at a specified time." [ref=e235] [cursor=pointer]:
                - generic [ref=e236]: Single timestamp
                - paragraph [ref=e238]: A single timestamp at a specified time.
              - button "Regular timestamps A series of timestamps at regular intervals." [ref=e239] [cursor=pointer]:
                - generic [ref=e240]: Regular timestamps
                - paragraph [ref=e242]: A series of timestamps at regular intervals.
          - generic [ref=e248]:
            - generic [ref=e253]:
              - generic:
                - status "Drawing morphologies… 0 of 9" [ref=e259]:
                  - generic [ref=e262]:
                    - img "loading" [ref=e263]
                    - generic [ref=e266]: Drawing morphologies… 0 of 9
                - generic:
                  - generic:
                    - generic [ref=e267]:
                      - generic [ref=e268]:
                        - button "3D visualization" [pressed] [ref=e269] [cursor=pointer]
                        - button "Circuit visualization" [ref=e272] [cursor=pointer]
                        - button "Simulation designer image" [ref=e275] [cursor=pointer]
                      - button "Full screen" [ref=e278] [cursor=pointer]
                      - generic [ref=e281]:
                        - button "Viewer settings" [ref=e282] [cursor=pointer]
                        - button "Populations 1 of 2" [ref=e285] [cursor=pointer]:
                          - generic [ref=e288]: Populations
                          - generic [ref=e289]: 1 of 2
                    - button "Re-centre view" [ref=e293] [cursor=pointer]
                  - button "Colour by All" [ref=e298] [cursor=pointer]:
                    - generic [ref=e299]: Colour by
                    - generic [ref=e300]: All
            - generic [ref=e305]:
              - generic [ref=e306]:
                - combobox [ref=e308] [cursor=pointer]:
                  - generic: Nodes
                - combobox [ref=e310] [cursor=pointer]:
                  - generic: hippocampus_neurons (biophysical)
                - generic [ref=e312]:
                  - generic [ref=e313]:
                    - generic [ref=e314]: 0/9 selected
                    - generic [ref=e315]: 9/9 showing
                  - button "Show or hide columns" [ref=e316] [cursor=pointer]
                  - button "Download the shown rows as CSV" [ref=e319] [cursor=pointer]
              - grid [ref=e327]:
                - rowgroup [ref=e328]:
                  - row [ref=e329]:
                    - columnheader [ref=e330]:
                      - button "Tick every row" [ref=e331] [cursor=pointer]
                - rowgroup [ref=e333]:
                  - row [ref=e334]:
                    - columnheader "Filter Column menu Node id" [ref=e335]:
                      - generic [ref=e337]:
                        - generic [ref=e338]:
                          - button "Filter" [ref=e339] [cursor=pointer]
                          - button "Column menu" [ref=e342] [cursor=pointer]
                        - button "Node id" [ref=e345] [cursor=pointer]
                    - columnheader "Filter Column menu Region" [ref=e347]:
                      - generic [ref=e349]:
                        - generic [ref=e350]:
                          - button "Filter" [ref=e351] [cursor=pointer]
                          - button "Column menu" [ref=e354] [cursor=pointer]
                        - button "Region" [ref=e357] [cursor=pointer]
                    - columnheader "Filter Column menu Layer" [ref=e359]:
                      - generic [ref=e361]:
                        - generic [ref=e362]:
                          - button "Filter" [ref=e363] [cursor=pointer]
                          - button "Column menu" [ref=e366] [cursor=pointer]
                        - button "Layer" [ref=e369] [cursor=pointer]
                    - columnheader "Filter Column menu Mtype" [ref=e371]:
                      - generic [ref=e373]:
                        - generic [ref=e374]:
                          - button "Filter" [ref=e375] [cursor=pointer]
                          - button "Column menu" [ref=e378] [cursor=pointer]
                        - button "Mtype" [ref=e381] [cursor=pointer]
                    - columnheader "Filter Column menu Etype" [ref=e383]:
                      - generic [ref=e385]:
                        - generic [ref=e386]:
                          - button "Filter" [ref=e387] [cursor=pointer]
                          - button "Column menu" [ref=e390] [cursor=pointer]
                        - button "Etype" [ref=e393] [cursor=pointer]
                    - columnheader "Filter Column menu Morph class" [ref=e395]:
                      - generic [ref=e397]:
                        - generic [ref=e398]:
                          - button "Filter" [ref=e399] [cursor=pointer]
                          - button "Column menu" [ref=e402] [cursor=pointer]
                        - button "Morph class" [ref=e405] [cursor=pointer]
                    - columnheader "Filter Column menu Synapse class" [ref=e407]:
                      - generic [ref=e409]:
                        - generic [ref=e410]:
                          - button "Filter" [ref=e411] [cursor=pointer]
                          - button "Column menu" [ref=e414] [cursor=pointer]
                        - button "Synapse class" [ref=e417] [cursor=pointer]
                    - columnheader "Filter Column menu Morphology" [ref=e419]:
                      - generic [ref=e421]:
                        - generic [ref=e422]:
                          - button "Filter" [ref=e423] [cursor=pointer]
                          - button "Column menu" [ref=e426] [cursor=pointer]
                        - button "Morphology" [ref=e429] [cursor=pointer]
                    - columnheader "Filter Column menu Me combo" [ref=e431]:
                      - generic [ref=e433]:
                        - generic [ref=e434]:
                          - button "Filter" [ref=e435] [cursor=pointer]
                          - button "Column menu" [ref=e438] [cursor=pointer]
                        - button "Me combo" [ref=e441] [cursor=pointer]
                    - columnheader "Filter Column menu X" [ref=e443]:
                      - generic [ref=e445]:
                        - generic [ref=e446]:
                          - button "Filter" [ref=e447] [cursor=pointer]
                          - button "Column menu" [ref=e450] [cursor=pointer]
                        - button "X" [ref=e453] [cursor=pointer]
                    - columnheader "Filter Column menu Y" [ref=e455]:
                      - generic [ref=e457]:
                        - generic [ref=e458]:
                          - button "Filter" [ref=e459] [cursor=pointer]
                          - button "Column menu" [ref=e462] [cursor=pointer]
                        - button "Y" [ref=e465] [cursor=pointer]
                    - columnheader "Filter Column menu Z" [ref=e467]:
                      - generic [ref=e469]:
                        - generic [ref=e470]:
                          - button "Filter" [ref=e471] [cursor=pointer]
                          - button "Column menu" [ref=e474] [cursor=pointer]
                        - button "Z" [ref=e477] [cursor=pointer]
                    - columnheader "Filter Column menu Model template" [ref=e479]:
                      - generic [ref=e481]:
                        - generic [ref=e482]:
                          - button "Filter" [ref=e483] [cursor=pointer]
                          - button "Column menu" [ref=e486] [cursor=pointer]
                        - button "Model template" [ref=e489] [cursor=pointer]
                    - columnheader "Filter Column menu Model type" [ref=e491]:
                      - generic [ref=e493]:
                        - generic [ref=e494]:
                          - button "Filter" [ref=e495] [cursor=pointer]
                          - button "Column menu" [ref=e498] [cursor=pointer]
                        - button "Model type" [ref=e501] [cursor=pointer]
                    - columnheader "Filter Column menu Orientation w" [ref=e503]:
                      - generic [ref=e505]:
                        - generic [ref=e506]:
                          - button "Filter" [ref=e507] [cursor=pointer]
                          - button "Column menu" [ref=e510] [cursor=pointer]
                        - button "Orientation w" [ref=e513] [cursor=pointer]
                    - columnheader "Filter Column menu Orientation x" [ref=e515]:
                      - generic [ref=e517]:
                        - generic [ref=e518]:
                          - button "Filter" [ref=e519] [cursor=pointer]
                          - button "Column menu" [ref=e522] [cursor=pointer]
                        - button "Orientation x" [ref=e525] [cursor=pointer]
                    - columnheader "Filter Column menu Orientation y" [ref=e527]:
                      - generic [ref=e529]:
                        - generic [ref=e530]:
                          - button "Filter" [ref=e531] [cursor=pointer]
                          - button "Column menu" [ref=e534] [cursor=pointer]
                        - button "Orientation y" [ref=e537] [cursor=pointer]
                    - columnheader "Filter Column menu Orientation z" [ref=e539]:
                      - generic [ref=e541]:
                        - generic [ref=e542]:
                          - button "Filter" [ref=e543] [cursor=pointer]
                          - button "Column menu" [ref=e546] [cursor=pointer]
                        - button "Orientation z" [ref=e549] [cursor=pointer]
                    - columnheader "Filter Column menu Holding current" [ref=e551]:
                      - generic [ref=e553]:
                        - generic [ref=e554]:
                          - button "Filter" [ref=e555] [cursor=pointer]
                          - button "Column menu" [ref=e558] [cursor=pointer]
                        - button "Holding current" [ref=e561] [cursor=pointer]
                    - columnheader "Filter Column menu Threshold current" [ref=e563]:
                      - generic [ref=e565]:
                        - generic [ref=e566]:
                          - button "Filter" [ref=e567] [cursor=pointer]
                          - button "Column menu" [ref=e570] [cursor=pointer]
                        - button "Threshold current" [ref=e573] [cursor=pointer]
                - rowgroup [ref=e575]:
                  - row [ref=e576] [cursor=pointer]:
                    - gridcell [ref=e577]
                  - row [ref=e580] [cursor=pointer]:
                    - gridcell [ref=e581]
                  - row [ref=e584] [cursor=pointer]:
                    - gridcell [ref=e585]
                  - row [ref=e588] [cursor=pointer]:
                    - gridcell [ref=e589]
                  - row [ref=e592] [cursor=pointer]:
                    - gridcell [ref=e593]
                  - row [ref=e596] [cursor=pointer]:
                    - gridcell [ref=e597]
                  - row [ref=e600] [cursor=pointer]:
                    - gridcell [ref=e601]
                  - row [ref=e604] [cursor=pointer]:
                    - gridcell [ref=e605]
                  - row [ref=e608] [cursor=pointer]:
                    - gridcell [ref=e609]
                - rowgroup [ref=e612]:
                  - row [ref=e613] [cursor=pointer]:
                    - gridcell "0" [ref=e614]
                    - gridcell "SP" [ref=e615]
                    - gridcell "SP" [ref=e616]
                    - gridcell "SP_PC" [ref=e617]
                    - gridcell "cACpyr" [ref=e618]
                    - gridcell "PYR" [ref=e619]
                    - gridcell "EXC" [ref=e620]
                    - gridcell "dend-mpg141209_A_idA_axon-mpg141017_a1-2_idC_-_Scale_x1.000_y0.900_z1.000_-_Clone_0" [ref=e621]
                    - gridcell "CA1_pyr_cACpyr_oh140807_A0_idF_2019030511545_SP_PC_SP_dend-mpg141209_A_idA_axon-mpg141017_a1-2_idC_-_Scale_x1.000_y0.900_z1.000_-_Clone_0" [ref=e622]
                    - gridcell "2614.9815" [ref=e623]
                    - gridcell "443.5260" [ref=e624]
                    - gridcell "4360.4010" [ref=e625]
                    - gridcell "hoc:CA1_pyr_cACpyr_oh140807_A0_idF_2019030511545" [ref=e626]
                    - gridcell "biophysical" [ref=e627]
                    - gridcell "0.9849" [ref=e628]
                    - gridcell "-0.0803" [ref=e629]
                    - gridcell "0" [ref=e630]
                    - gridcell "-0.1536" [ref=e631]
                    - gridcell "-0.5308" [ref=e632]
                    - gridcell "0.7484" [ref=e633]
                  - row [ref=e634] [cursor=pointer]:
                    - gridcell "1" [ref=e635]
                    - gridcell "SP" [ref=e636]
                    - gridcell "SP" [ref=e637]
                    - gridcell "SP_PVBC" [ref=e638]
                    - gridcell "cNAC" [ref=e639]
                    - gridcell "INT" [ref=e640]
                    - gridcell "INH" [ref=e641]
                    - gridcell "060314AM2_-_Scale_x1.000_y1.150_z1.000_-_Clone_2" [ref=e642]
                    - gridcell "CA1_int_cNAC_970911C_2019030512040_SP_PVBC_SP_060314AM2_-_Scale_x1.000_y1.150_z1.000_-_Clone_2" [ref=e643]
                    - gridcell "2448.8824" [ref=e644]
                    - gridcell "420.0702" [ref=e645]
                    - gridcell "4545.9371" [ref=e646]
                    - gridcell "hoc:CA1_int_cNAC_970911C_2019030512040" [ref=e647]
                    - gridcell "biophysical" [ref=e648]
                    - gridcell "-0.3211" [ref=e649]
                    - gridcell "0.1479" [ref=e650]
                    - gridcell "0.9335" [ref=e651]
                    - gridcell "-0.0594" [ref=e652]
                    - gridcell "-0.3768" [ref=e653]
                    - gridcell "0.6945" [ref=e654]
                  - row [ref=e655] [cursor=pointer]:
                    - gridcell "2" [ref=e656]
                    - gridcell "SP" [ref=e657]
                    - gridcell "SP" [ref=e658]
                    - gridcell "SP_PVBC" [ref=e659]
                    - gridcell "cNAC" [ref=e660]
                    - gridcell "INT" [ref=e661]
                    - gridcell "INH" [ref=e662]
                    - gridcell "970627BHP1_-_Scale_x1.000_y1.050_z1.000" [ref=e663]
                    - gridcell "CA1_int_cNAC_970627BHP1_2019030616283_SP_PVBC_SP_970627BHP1_-_Scale_x1.000_y1.050_z1.000" [ref=e664]
                    - gridcell "2383.2413" [ref=e665]
                    - gridcell "407.2069" [ref=e666]
                    - gridcell "4348.3344" [ref=e667]
                    - gridcell "hoc:CA1_int_cNAC_970627BHP1_2019030616283" [ref=e668]
                    - gridcell "biophysical" [ref=e669]
                    - gridcell "0.6777" [ref=e670]
                    - gridcell "0.0451" [ref=e671]
                    - gridcell "0.7167" [ref=e672]
                    - gridcell "-0.1585" [ref=e673]
                    - gridcell "-0.2603" [ref=e674]
                    - gridcell "0.4688" [ref=e675]
                  - row [ref=e676] [cursor=pointer]:
                    - gridcell "3" [ref=e677]
                    - gridcell "SP" [ref=e678]
                    - gridcell "SP" [ref=e679]
                    - gridcell "SP_PVBC" [ref=e680]
                    - gridcell "cNAC" [ref=e681]
                    - gridcell "INT" [ref=e682]
                    - gridcell "INH" [ref=e683]
                    - gridcell "970627BHP1_-_Scale_x1.000_y1.150_z1.000_-_Clone_2" [ref=e684]
                    - gridcell "CA1_int_cNAC_011023HP2_2019032816492_SP_PVBC_SP_970627BHP1_-_Scale_x1.000_y1.150_z1.000_-_Clone_2" [ref=e685]
                    - gridcell "2757.3792" [ref=e686]
                    - gridcell "528.8597" [ref=e687]
                    - gridcell "4458.2572" [ref=e688]
                    - gridcell "hoc:CA1_int_cNAC_011023HP2_2019032816492" [ref=e689]
                    - gridcell "biophysical" [ref=e690]
                    - gridcell "-0.0399" [ref=e691]
                    - gridcell "0.1284" [ref=e692]
                    - gridcell "0.9869" [ref=e693]
                    - gridcell "-0.0887" [ref=e694]
                    - gridcell "-0.3611" [ref=e695]
                    - gridcell "0.6805" [ref=e696]
                  - row [ref=e697] [cursor=pointer]:
                    - gridcell "4" [ref=e698]
                    - gridcell "SP" [ref=e699]
                    - gridcell "SP" [ref=e700]
                    - gridcell "SP_PVBC" [ref=e701]
                    - gridcell "cNAC" [ref=e702]
                    - gridcell "INT" [ref=e703]
                    - gridcell "INH" [ref=e704]
                    - gridcell "060314AM2_-_Scale_x1.000_y1.100_z1.000_-_Clone_2" [ref=e705]
                    - gridcell "CA1_int_cNAC_970509HP2_2019030511562_SP_PVBC_SP_060314AM2_-_Scale_x1.000_y1.100_z1.000_-_Clone_2" [ref=e706]
                    - gridcell "2504.8182" [ref=e707]
                    - gridcell "439.3658" [ref=e708]
                    - gridcell "4423.9368" [ref=e709]
                    - gridcell "hoc:CA1_int_cNAC_970509HP2_2019030511562" [ref=e710]
                    - gridcell "biophysical" [ref=e711]
                    - gridcell "0.9529" [ref=e712]
                    - gridcell "-0.0473" [ref=e713]
                    - gridcell "0.2517" [ref=e714]
                    - gridcell "-0.1626" [ref=e715]
                    - gridcell "-0.4769" [ref=e716]
                    - gridcell "0.8477" [ref=e717]
                  - row [ref=e718] [cursor=pointer]:
                    - gridcell "5" [ref=e719]
                    - gridcell "SP" [ref=e720]
                    - gridcell "SP" [ref=e721]
                    - gridcell "SP_BS" [ref=e722]
                    - gridcell "cNAC" [ref=e723]
                    - gridcell "INT" [ref=e724]
                    - gridcell "INH" [ref=e725]
                    - gridcell "980513B_-_Scale_x1.000_y0.900_z1.000_-_Clone_0" [ref=e726]
                    - gridcell "CA1_int_cNAC_060314AM2_2019032816533_SP_BS_SP_980513B_-_Scale_x1.000_y0.900_z1.000_-_Clone_0" [ref=e727]
                    - gridcell "2564.2751" [ref=e728]
                    - gridcell "409.2146" [ref=e729]
                    - gridcell "4284.1778" [ref=e730]
                    - gridcell "hoc:CA1_int_cNAC_060314AM2_2019032816533" [ref=e731]
                    - gridcell "biophysical" [ref=e732]
                    - gridcell "0.2423" [ref=e733]
                    - gridcell "0.1326" [ref=e734]
                    - gridcell "0.9548" [ref=e735]
                    - gridcell "-0.1099" [ref=e736]
                    - gridcell "-0.2803" [ref=e737]
                    - gridcell "0.4758" [ref=e738]
                  - row [ref=e739] [cursor=pointer]:
                    - gridcell "6" [ref=e740]
                    - gridcell "SP" [ref=e741]
                    - gridcell "SP" [ref=e742]
                    - gridcell "SP_BS" [ref=e743]
                    - gridcell "cNAC" [ref=e744]
                    - gridcell "INT" [ref=e745]
                    - gridcell "INH" [ref=e746]
                    - gridcell "980513B_-_Scale_x1.000_y0.900_z1.000" [ref=e747]
                    - gridcell "CA1_int_cNAC_980513B_2019032915552_SP_BS_SP_980513B_-_Scale_x1.000_y0.900_z1.000" [ref=e748]
                    - gridcell "2580.7962" [ref=e749]
                    - gridcell "454.1470" [ref=e750]
                    - gridcell "4515.4773" [ref=e751]
                    - gridcell "hoc:CA1_int_cNAC_980513B_2019032915552" [ref=e752]
                    - gridcell "biophysical" [ref=e753]
                    - gridcell "0.8540" [ref=e754]
                    - gridcell "-0.1497" [ref=e755]
                    - gridcell "-0.4941" [ref=e756]
                    - gridcell "-0.0640" [ref=e757]
                    - gridcell "-0.2103" [ref=e758]
                    - gridcell "0.5117" [ref=e759]
                  - row [ref=e760] [cursor=pointer]:
                    - gridcell "7" [ref=e761]
                    - gridcell "SP" [ref=e762]
                    - gridcell "SP" [ref=e763]
                    - gridcell "SP_BS" [ref=e764]
                    - gridcell "bAC" [ref=e765]
                    - gridcell "INT" [ref=e766]
                    - gridcell "INH" [ref=e767]
                    - gridcell "980513B_-_Scale_x1.000_y0.900_z1.000_-_Clone_1" [ref=e768]
                    - gridcell "CA1_int_bAC_011017HP2_2019032911530_SP_BS_SP_980513B_-_Scale_x1.000_y0.900_z1.000_-_Clone_1" [ref=e769]
                    - gridcell "2446.7378" [ref=e770]
                    - gridcell "413.0254" [ref=e771]
                    - gridcell "4490.7448" [ref=e772]
                    - gridcell "hoc:CA1_int_bAC_011017HP2_2019032911530" [ref=e773]
                    - gridcell "biophysical" [ref=e774]
                    - gridcell "0.8939" [ref=e775]
                    - gridcell "-0.0346" [ref=e776]
                    - gridcell "0.4181" [ref=e777]
                    - gridcell "-0.1581" [ref=e778]
                    - gridcell "-0.2768" [ref=e779]
                    - gridcell "0.4711" [ref=e780]
                  - row [ref=e781] [cursor=pointer]:
                    - gridcell "8" [ref=e782]
                    - gridcell "SP" [ref=e783]
                    - gridcell "SP" [ref=e784]
                    - gridcell "SP_BS" [ref=e785]
                    - gridcell "cNAC" [ref=e786]
                    - gridcell "INT" [ref=e787]
                    - gridcell "INH" [ref=e788]
                    - gridcell "980513B_-_Scale_x1.000_y1.100_z1.000" [ref=e789]
                    - gridcell "CA1_int_cNAC_970509HP2_2019030511562_SP_BS_SP_980513B_-_Scale_x1.000_y1.100_z1.000" [ref=e790]
                    - gridcell "2533.4982" [ref=e791]
                    - gridcell "437.8444" [ref=e792]
                    - gridcell "4435.4152" [ref=e793]
                    - gridcell "hoc:CA1_int_cNAC_970509HP2_2019030511562" [ref=e794]
                    - gridcell "biophysical" [ref=e795]
                    - gridcell "0.8437" [ref=e796]
                    - gridcell "-0.0071" [ref=e797]
                    - gridcell "0.5115" [ref=e798]
                    - gridcell "-0.1625" [ref=e799]
                    - gridcell "-0.6130" [ref=e800]
                    - gridcell "1.0867" [ref=e801]
                - rowgroup
                - rowgroup
                - rowgroup
                - rowgroup
    - button "expand AI assistant" [ref=e812] [cursor=pointer]:
      - generic [ref=e815]: OBI Assistant
  - alert [ref=e816]
```

# Test source

```ts
  24  | } from '@locators/scan-config';
  25  | import { morphologyLocations, morphologyViewer, sceneLoading } from '@locators/viewer';
  26  | import { expect, type Locator, type Page } from '@playwright/test';
  27  | 
  28  | import { clickUntil, NO_NAVIGATION } from '../interactions';
  29  | import type { ScanConfigCase } from './index';
  30  | import { ScanConfigUiElement } from './ui-elements';
  31  | 
  32  | /** Types one configuration into the editor, field by field. */
  33  | /** More than this many unasked-for values means the list is not behaving as a list. */
  34  | const MAX_EXTRA_SELECTIONS = 20;
  35  | 
  36  | /** A control that holds several values at once, rather than one. */
  37  | const MULTIPLE_VALUE_CONTROL = '[data-scan-config-block-element$="__multiple"]';
  38  | 
  39  | /**
  40  |  * How long one attempt at opening a list waits before it is tried again.
  41  |  *
  42  |  * Short on purpose: the whole point of retrying is not to spend the assertion
  43  |  * timeout staring at a list the click never opened.
  44  |  */
  45  | const OPENS_WITHIN = 5_000;
  46  | 
  47  | /**
  48  |  * How long the scene beside the form is given to finish drawing.
  49  |  *
  50  |  * Editing a block redraws the scene, so the wait belongs before each add
  51  |  * rather than once before the form is touched at all.
  52  |  */
  53  | const SCENE_DRAWS_WITHIN = 180_000;
  54  | 
  55  | /**
  56  |  * The type obi-one gives the e-model optimisation form's Mechanisms section.
  57  |  *
  58  |  * The one root element the editor does not generate from the schema, so the
  59  |  * seed's own type is what says it needs driving by hand.
  60  |  */
  61  | const E_MODEL_MECHANISMS = 'EModelOptimisationParameters';
  62  | 
  63  | export class ScanConfigDriver {
  64  |   private readonly editor: ReturnType<typeof scanConfigEditor>;
  65  | 
  66  |   constructor(private readonly page: Page) {
  67  |     this.editor = scanConfigEditor(page);
  68  |   }
  69  | 
  70  |   private readonly entryNames = new Map<string, string>();
  71  | 
  72  |   /** Fills every root element the configuration names. */
  73  |   async apply(configuration: ScanConfigCase): Promise<void> {
  74  |     for (const [rootElement, value] of Object.entries(configuration.config)) {
  75  |       if (rootElement === 'type') continue;
  76  |       if (!isRecord(value)) throw new Error(`Root element "${rootElement}" must be an object.`);
  77  | 
  78  |       if (value.type === E_MODEL_MECHANISMS) {
  79  |         await this.fillEModelMechanisms(rootElement, value);
  80  |         continue;
  81  |       }
  82  | 
  83  |       if (typeof value.type === 'string') {
  84  |         await this.openRootElement(rootElement, this.editor.block());
  85  |         await this.fillBlock(this.editor.block(), value, rootElement);
  86  |         continue;
  87  |       }
  88  | 
  89  |       await this.openRootElement(rootElement, this.editor.addEntry(rootElement));
  90  |       await this.fillDictionary(rootElement, value);
  91  |     }
  92  |   }
  93  | 
  94  |   /**
  95  |    * Opens one root element, and clicks again if the editor did not follow.
  96  |    *
  97  |    * A popper closing under the pointer swallows the click, and clicking once
  98  |    * and then staring spends the whole assertion timeout on a menu that never
  99  |    * changed. Escape dismisses what is showing; the retry is what gets there.
  100 |    */
  101 |   private async openRootElement(rootElement: string, shows: Locator): Promise<void> {
  102 |     await expect(async () => {
  103 |       await this.page.keyboard.press('Escape');
  104 |       await this.editor.rootElement(rootElement).click(NO_NAVIGATION);
  105 |       await expect(shows).toBeVisible();
  106 |     }, `The editor never opened "${rootElement}".`).toPass();
  107 |   }
  108 | 
  109 |   /**
  110 |    * Presses "add" on one root element.
  111 |    *
  112 |    * The editor scrolls its middle column to the element it just opened, and a
  113 |    * click arriving during that scroll can sit in "scrolling into view if
  114 |    * needed" until the action timeout runs out. Scrolling first and clicking on
  115 |    * a short clock retries while the column is still; pressing "add" twice only
  116 |    * reopens the chooser.
  117 |    */
  118 |   private async addAnEntry(rootElement: string): Promise<void> {
  119 |     const add = this.editor.addEntry(rootElement);
  120 | 
  121 |     await expect(
  122 |       sceneLoading(this.page),
  123 |       'The scene never finished drawing, so the page never answered again.'
> 124 |     ).toBeHidden({ timeout: SCENE_DRAWS_WITHIN });
      |      ^ Error: The scene never finished drawing, so the page never answered again.
  125 | 
  126 |     await expect(async () => {
  127 |       await add.scrollIntoViewIfNeeded({ timeout: 5_000 });
  128 |       await add.click({ ...NO_NAVIGATION, timeout: 5_000 });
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
```