# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: scenarios/workflows/extract-circuit/nbs1-o1-ssub-post-dim2-ncn-hex0-l6-01/nbs1-o1-ssub-post-dim2-ncn-hex0-l6-01.spec.ts >> Circuit extraction from nbS1-O1-sSub-post-dim2-nCN-HEX0-L6-01 >> Generate an extraction campaign and launch it: the pair of neurons with IDs 0 and 1, without the external population
- Location: scenarios/workflows/extract-circuit/nbs1-o1-ssub-post-dim2-ncn-hex0-l6-01/nbs1-o1-ssub-post-dim2-ncn-hex0-l6-01.spec.ts:49:5

# Error details

```
Error: The click never took: the page did not answer it.

click: Timeout 5000ms exceeded.
Call log:
  - waiting for getByTestId('visibility-toggle-public').visible()


Call Log:
- Timeout 45000ms exceeded while waiting on the predicate
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e7]:
    - generic [ref=e9]:
      - generic [ref=e10]:
        - menubar "t1/e2e-51087764521-1" [ref=e13]:
          - button "CI Test User" [ref=e14] [cursor=pointer]:
            - img "UserFilled" [ref=e15]
          - button [ref=e19] [cursor=pointer]:
            - heading "t1" [level=3] [ref=e20]
          - button "e2e-51087764521-1" [ref=e23] [cursor=pointer]
          - button "toggle-workspace-panel" [ref=e24] [cursor=pointer]
        - link "Coins 1995.50" [ref=e27] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/credits
          - img "Coins"
          - generic [ref=e28]: "1995.50"
      - generic [ref=e29]:
        - link "Home" [ref=e32] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad
          - img "Home"
        - link "Learn Learn" [ref=e35] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/learn
          - generic [ref=e36]: Learn
          - img "Learn"
        - link "Data Explore" [ref=e39] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/data
          - generic [ref=e40]: Data
          - img "Explore"
        - link "Workflows Workflow" [ref=e43] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/workflows
          - generic [ref=e44]: Workflows
          - img "Workflow"
        - link "Notebooks Notebook" [ref=e47] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/notebooks
          - generic [ref=e48]: Notebooks
          - img "Notebook"
        - link "Reports" [ref=e51] [cursor=pointer]:
          - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/reports
        - generic [ref=e54]:
          - generic [ref=e55] [cursor=pointer]:
            - img "Feedback star"
          - generic [ref=e56]: Feedback
    - generic [ref=e58]:
      - navigation "Breadcrumb" [ref=e62]:
        - list [ref=e63]:
          - listitem [ref=e64]:
            - link "Circuit extraction" [ref=e65] [cursor=pointer]:
              - /url: /app/virtual-lab/0f1a91f7-e871-4780-8f94-79ae61d32d51/e3b464cb-0685-4d95-8d26-ad3ef06838ad/workflows?activity=extract&type=circuit_extraction_campaign
          - listitem [aria-hidden] [ref=e66]
          - listitem [ref=e69]:
            - generic [ref=e70]: Select circuit
      - generic [ref=e74]:
        - generic [ref=e75]:
          - tablist [ref=e78]:
            - tab "Public" [selected] [ref=e79] [cursor=pointer]
            - tab "Project" [ref=e81] [cursor=pointer]
          - generic [ref=e83]:
            - generic [ref=e84]:
              - button "Close search" [ref=e85] [cursor=pointer]
              - textbox "Search" [active] [ref=e90]:
                - /placeholder: Search for entities…
            - button "Filters" [ref=e91] [cursor=pointer]
            - button "Columns" [ref=e96] [cursor=pointer]
        - grid [ref=e105]:
          - rowgroup [ref=e106]:
            - row [ref=e107]:
              - columnheader "Name Filter Name" [ref=e108]:
                - generic [ref=e110]:
                  - button "Name" [ref=e111] [cursor=pointer]
                  - button "Filter Name" [ref=e116] [cursor=pointer]
              - columnheader "Description" [ref=e119]:
                - button "Description" [ref=e122]
              - columnheader "Brain region Filter Brain region" [ref=e124]:
                - generic [ref=e126]:
                  - button "Brain region" [ref=e127] [cursor=pointer]
                  - button "Filter Brain region" [ref=e132] [cursor=pointer]
              - columnheader "Species Filter Species" [ref=e135]:
                - generic [ref=e137]:
                  - button "Species" [ref=e138] [cursor=pointer]
                  - button "Filter Species" [ref=e143] [cursor=pointer]
              - columnheader "Scale Filter Scale" [ref=e146]:
                - generic [ref=e148]:
                  - button "Scale" [ref=e149] [cursor=pointer]
                  - button "Filter Scale" [ref=e154] [cursor=pointer]
              - columnheader "Number of neurons Filter Number of neurons" [ref=e157]:
                - generic [ref=e159]:
                  - button "Number of neurons" [ref=e160] [cursor=pointer]
                  - button "Filter Number of neurons" [ref=e165] [cursor=pointer]
              - columnheader "Number of synapses Filter Number of synapses" [ref=e168]:
                - generic [ref=e170]:
                  - button "Number of synapses" [ref=e171] [cursor=pointer]
                  - button "Filter Number of synapses" [ref=e176] [cursor=pointer]
              - columnheader "Number of connections Filter Number of connections" [ref=e179]:
                - generic [ref=e181]:
                  - button "Number of connections" [ref=e182] [cursor=pointer]
                  - button "Filter Number of connections" [ref=e187] [cursor=pointer]
          - rowgroup [ref=e190]:
            - row [ref=e191] [cursor=pointer]:
              - gridcell "BoutonNet-1876-traced-neurons-v1" [ref=e192]
              - gridcell [ref=e193]:
                - generic [ref=e194]:
                  - paragraph [ref=e195]: "Whole-brain, multi-compartment model of 1,876 individually reconstructed mouse neurons with brain-wide axons, connected by 12,452 inferred synapses in 4,812 connections. The neurons come from 39 different brains and are a sparse sample from across the brain, mostly cortex, thalamus and striatum, not a complete brain. They were registered by their authors to the Allen CCFv3 (positions in um: x front to back, y top to bottom, z left to right). Built from the data of the BICCN Neuroanatomy and Morphology collection (Nature, December 2026). The connections are potential, not observed. The data are light microscopy, so no synapse was seen. Following Xiong, Liu & Peng (Nat Methods 2025), a predicted axonal bouton within 5 um of another neuron's dendrite counts as a synapse on it. This build gives 4,812 connected pairs; the paper reports 4,909. In 86% of connections the two neurons come from different animals, and pairs with many contacts are probably overestimated. The network is very sparse: 1,242 neurons receive any input, 1,373 send any, and 1,539 form the largest connected group (node set Connected). Nearly all of each neuron's real input is missing, so activity needs external stimulation. Cortical interneurons are not represented as such. Morphologies: Liu et al. (Nat Commun 2024) full reconstructions in CCFv3. Dendrite radii are blurred in light microscopy, so each neuron's were scaled to the median of traced OBI cells (0.37 um for thalamic relay cells, 0.30 um for the rest). Soma radii are set by class. Apical dendrites are not labelled in the source; in cortical IT and ET cells the dendrite with the clearly farthest tip was labelled apical. Simulations replace the axon with a short stub; its real path sets the delays. Electrical models are borrowed from existing OBI e-models, not fitted to these neurons: 765 cortical, hippocampal and other excitatory cells use rat somatosensory pyramidal models by layer; 716 thalamic relay and 34 reticular cells use mouse thalamus models; striatal cells projecting to GPe use a mouse D2 model (180) and the others, including those projecting to SNr, a D1 model (181). Attribute emodel_match says how close the match is: cell type (1429), region (255) or proxy (192, a stand-in with no suitable model, such as cortical layer 5 models in hippocampal cells). Every cell was built in NEURON; input_resistance (median 133 MOhm) and threshold_current (200 ms somatic step) were measured on each, and median resting potentials are -87 to -73 mV by model. holding_current is 0. In 12 cells the axon fires but the spike stays below -30 mV at the soma at normal currents, so their threshold was measured in the axon and somatic spike detection will miss most of their spikes, so they will rarely trigger their 62 outgoing synapses (node ids 6, 13, 17, 40, 41, 42, 44, 143, 1709, 1726, 1740, 1748). Synapses use median parameters of OBI's rat somatosensory circuits and are uncalibrated: thalamic (4,733; 1.9 nS), other excitatory (6,313; 0.59 nS) and inhibitory (1,406; 2.2 nS), where striatal, pallidal and reticular thalamus neurons are inhibitory. Delays assume 1 m/s along the axon (median 4.05 ms, maximum 26.38 ms). Data: Xiong et al., doi:10.1038/s41592-025-02784-2; Liu et al., doi:10.1038/s41467-024-54745-6; Jiang et al., doi:10.1038/s41597-025-04379-0 (dataset doi:10.5281/zenodo.13944322, CC BY 4.0)."
                  - button "Show the full description" [ref=e196]
              - gridcell "root" [ref=e199]
              - gridcell "Mus musculus" [ref=e200]
              - gridcell "Whole brain" [ref=e201]
              - gridcell "1,876" [ref=e202]
              - gridcell "12,452" [ref=e203]
              - gridcell "4,812" [ref=e204]
            - row [ref=e205] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__5750__cAC__SP_CCKBC__5745__cAC__SP_CCKBC" [ref=e206]
              - gridcell [ref=e207]:
                - generic [ref=e208]:
                  - paragraph [ref=e209]: A pair of connected neurons (SP_CCKBC to SP_CCKBC) from rCA1-CYLINDER-REF circuit. The presynaptic neuron (me-model) has an e-type cAC, m-type SP_CCKBC, morphology class INT, is located in Layer SP and has a SONATA circuit node id of 5750 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_cAC_031031AM1_2019032815001 and morphology 031031AM1_-_Scale_x1.000_y1.050_z1.000_-_Clone_4. The postsynaptic neuron (me-model) has an e-type cAC, m-type SP_CCKBC, morphology class INT, is located in Layer SP and has a SONATA circuit node id of 5745 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_cAC_031031AM1_2019032815001 and morphology 031031AM1_-_Scale_x1.000_y1.050_z1.000_-_Clone_4. The presynaptic neuron contacts the postsynaptic neuron with 5 synapses, with no connection back. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets pre and post select the two neurons.
                  - button "Show the full description" [ref=e210]
              - gridcell "Cornu ammonis 1" [ref=e213]
              - gridcell "Rattus norvegicus" [ref=e214]
              - gridcell "Pair neuron" [ref=e215]
              - gridcell "2" [ref=e216]
              - gridcell "5" [ref=e217]
              - gridcell "1" [ref=e218]
            - row [ref=e219] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__5662__cNAC__SP_PVBC__5688__bAC__SP_PVBC" [ref=e220]
              - gridcell [ref=e221]:
                - generic [ref=e222]:
                  - paragraph [ref=e223]: A pair of connected neurons (SP_PVBC to SP_PVBC) from rCA1-CYLINDER-REF circuit. The presynaptic neuron (me-model) has an e-type cNAC, m-type SP_PVBC, morphology class INT, is located in Layer SP and has a SONATA circuit node id of 5662 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_cNAC_060314AM2_2019032816533 and morphology 970627BHP1_-_Scale_x1.000_y1.050_z1.000_-_Clone_1. The postsynaptic neuron (me-model) has an e-type bAC, m-type SP_PVBC, morphology class INT, is located in Layer SP and has a SONATA circuit node id of 5688 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_bAC_971114B_2019032912011 and morphology 970627BHP1_-_Scale_x1.000_y1.100_z1.000. The presynaptic neuron contacts the postsynaptic neuron with 10 synapses, with no connection back. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets pre and post select the two neurons.
                  - button "Show the full description" [ref=e224]
              - gridcell "Cornu ammonis 1" [ref=e227]
              - gridcell "Rattus norvegicus" [ref=e228]
              - gridcell "Pair neuron" [ref=e229]
              - gridcell "2" [ref=e230]
              - gridcell "10" [ref=e231]
              - gridcell "1" [ref=e232]
            - row [ref=e233] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__6188__bAC__SO_BS__4546__cACpyr__SP_PC" [ref=e234]
              - gridcell [ref=e235]:
                - generic [ref=e236]:
                  - paragraph [ref=e237]: A pair of connected neurons (SO_BS to SP_PC) from rCA1-CYLINDER-REF circuit. The presynaptic neuron (me-model) has an e-type bAC, m-type SO_BS, morphology class INT, is located in Layer SO and has a SONATA circuit node id of 6188 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_bAC_011023HP2_2019032911555 and morphology 011023HP2_-_Scale_x1.000_y1.050_z1.000_-_Clone_0. The postsynaptic neuron (me-model) has an e-type cACpyr, m-type SP_PC, morphology class PYR, is located in Layer SP and has a SONATA circuit node id of 4546 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_pyr_cACpyr_oh140807_A0_idF_2019030511545 and morphology mpg141017_a1-2_idC_-_Scale_x1.000_y0.950_z1.000_-_Clone_8. The presynaptic neuron contacts the postsynaptic neuron with 30 synapses, with no connection back. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets pre and post select the two neurons.
                  - button "Show the full description" [ref=e238]
              - gridcell "Cornu ammonis 1" [ref=e241]
              - gridcell "Rattus norvegicus" [ref=e242]
              - gridcell "Pair neuron" [ref=e243]
              - gridcell "2" [ref=e244]
              - gridcell "30" [ref=e245]
              - gridcell "1" [ref=e246]
            - row [ref=e247] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__6211__cNAC__SO_BP__2280__cACpyr__SP_PC" [ref=e248]
              - gridcell [ref=e249]:
                - generic [ref=e250]:
                  - paragraph [ref=e251]: A pair of connected neurons (SO_BP to SP_PC) from rCA1-CYLINDER-REF circuit. The presynaptic neuron (me-model) has an e-type cNAC, m-type SO_BP, morphology class INT, is located in Layer SO and has a SONATA circuit node id of 6211 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_cNAC_970911C_2019030512040 and morphology 980120A_-_Scale_x1.000_y1.150_z1.000_-_Clone_0. The postsynaptic neuron (me-model) has an e-type cACpyr, m-type SP_PC, morphology class PYR, is located in Layer SP and has a SONATA circuit node id of 2280 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_pyr_cACpyr_oh140807_A0_idB_2019030510521 and morphology dend-oh140807_A0_idE_axon-mpg141017_a1-2_idC_-_Scale_x1.000_y0.850_z1.000_-_Clone_12. The presynaptic neuron contacts the postsynaptic neuron with 43 synapses, with no connection back. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets pre and post select the two neurons.
                  - button "Show the full description" [ref=e252]
              - gridcell "Cornu ammonis 1" [ref=e255]
              - gridcell "Rattus norvegicus" [ref=e256]
              - gridcell "Pair neuron" [ref=e257]
              - gridcell "2" [ref=e258]
              - gridcell "43" [ref=e259]
              - gridcell "1" [ref=e260]
            - row [ref=e261] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__6205__cAC__SO_Tri__3472__cACpyr__SP_PC" [ref=e262]
              - gridcell [ref=e263]:
                - generic [ref=e264]:
                  - paragraph [ref=e265]: A pair of connected neurons (SO_Tri to SP_PC) from rCA1-CYLINDER-REF circuit. The presynaptic neuron (me-model) has an e-type cAC, m-type SO_Tri, morphology class INT, is located in Layer SO and has a SONATA circuit node id of 6205 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_cAC_011017HP2_2019032814552 and morphology 971114B_-_Scale_x1.000_y0.850_z1.000. The postsynaptic neuron (me-model) has an e-type cACpyr, m-type SP_PC, morphology class PYR, is located in Layer SP and has a SONATA circuit node id of 3472 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_pyr_cACpyr_mpg141208_B_idA_2019032814400 and morphology dend-mpg141209_A_idA_axon-mpg141017_a1-2_idC_-_Scale_x1.000_y0.900_z1.000_-_Clone_0. The presynaptic neuron contacts the postsynaptic neuron with 28 synapses, with no connection back. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets pre and post select the two neurons.
                  - button "Show the full description" [ref=e266]
              - gridcell "Cornu ammonis 1" [ref=e269]
              - gridcell "Rattus norvegicus" [ref=e270]
              - gridcell "Pair neuron" [ref=e271]
              - gridcell "2" [ref=e272]
              - gridcell "28" [ref=e273]
              - gridcell "1" [ref=e274]
            - row [ref=e275] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__2511__cACpyr__SP_PC__6044__cNAC__SP_Ivy" [ref=e276]
              - gridcell [ref=e277]:
                - generic [ref=e278]:
                  - paragraph [ref=e279]: A pair of connected neurons (SP_PC to SP_Ivy) from rCA1-CYLINDER-REF circuit. The presynaptic neuron (me-model) has an e-type cACpyr, m-type SP_PC, morphology class PYR, is located in Layer SP and has a SONATA circuit node id of 2511 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_pyr_cACpyr_mpg141017_a1_2_idC_2019032814340 and morphology dend-mpg141217_A_idB_axon-mpg141017_a1-2_idC_-_Scale_x1.000_y0.900_z1.000_-_Clone_13. The postsynaptic neuron (me-model) has an e-type cNAC, m-type SP_Ivy, morphology class INT, is located in Layer SP and has a SONATA circuit node id of 6044 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_cNAC_011017HP2_2019032816461 and morphology 010710HP2_-_Scale_x1.000_y0.900_z1.000_-_Clone_0. The presynaptic neuron contacts the postsynaptic neuron with 20 synapses, with no connection back. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets pre and post select the two neurons.
                  - button "Show the full description" [ref=e280]
              - gridcell "Cornu ammonis 1" [ref=e283]
              - gridcell "Rattus norvegicus" [ref=e284]
              - gridcell "Pair neuron" [ref=e285]
              - gridcell "2" [ref=e286]
              - gridcell "20" [ref=e287]
              - gridcell "1" [ref=e288]
            - row [ref=e289] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__1957__cACpyr__SP_PC__5688__bAC__SP_PVBC" [ref=e290]
              - gridcell [ref=e291]:
                - generic [ref=e292]:
                  - paragraph [ref=e293]: A reciprocally connected pair of neurons (SP_PC-SP_PVBC) from rCA1-CYLINDER-REF circuit. The first neuron (me-model) has an e-type cACpyr, m-type SP_PC, morphology class PYR, is located in Layer SP and has a SONATA circuit node id of 1957 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_pyr_cACpyr_mpg141209_A_idA_2019032814464 and morphology dend-oh140807_A0_idG_axon-mpg141017_a1-2_idC. The second neuron (me-model) has an e-type bAC, m-type SP_PVBC, morphology class INT, is located in Layer SP and has a SONATA circuit node id of 5688 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_bAC_971114B_2019032912011 and morphology 970627BHP1_-_Scale_x1.000_y1.100_z1.000. The SP_PC neuron contacts the SP_PVBC neuron with 6 synapses and the SP_PVBC neuron contacts the SP_PC neuron with 37 synapses. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets SP_PC and SP_PVBC select the two neurons.
                  - button "Show the full description" [ref=e294]
              - gridcell "Cornu ammonis 1" [ref=e297]
              - gridcell "Rattus norvegicus" [ref=e298]
              - gridcell "Pair neuron" [ref=e299]
              - gridcell "2" [ref=e300]
              - gridcell "43" [ref=e301]
              - gridcell "2" [ref=e302]
            - row [ref=e303] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__3833__cACpyr__SP_PC__5688__bAC__SP_PVBC" [ref=e304]
              - gridcell [ref=e305]:
                - generic [ref=e306]:
                  - paragraph [ref=e307]: A pair of connected neurons (SP_PC to SP_PVBC) from rCA1-CYLINDER-REF circuit. The presynaptic neuron (me-model) has an e-type cACpyr, m-type SP_PC, morphology class PYR, is located in Layer SP and has a SONATA circuit node id of 3833 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_pyr_cACpyr_mpg141217_A_idB_2019030511280 and morphology dend-mpg141017_a1-2_idA_axon-mpg141017_a1-2_idC_-_Scale_x1.000_y0.900_z1.000_-_Clone_6. The postsynaptic neuron (me-model) has an e-type bAC, m-type SP_PVBC, morphology class INT, is located in Layer SP and has a SONATA circuit node id of 5688 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_bAC_971114B_2019032912011 and morphology 970627BHP1_-_Scale_x1.000_y1.100_z1.000. The presynaptic neuron contacts the postsynaptic neuron with 33 synapses, with no connection back. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets pre and post select the two neurons.
                  - button "Show the full description" [ref=e308]
              - gridcell "Cornu ammonis 1" [ref=e311]
              - gridcell "Rattus norvegicus" [ref=e312]
              - gridcell "Pair neuron" [ref=e313]
              - gridcell "2" [ref=e314]
              - gridcell "33" [ref=e315]
              - gridcell "1" [ref=e316]
            - row [ref=e317] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__5834__cNAC__SP_BS__182__cACpyr__SP_PC" [ref=e318]
              - gridcell [ref=e319]:
                - generic [ref=e320]:
                  - paragraph [ref=e321]: A pair of connected neurons (SP_BS to SP_PC) from rCA1-CYLINDER-REF circuit. The presynaptic neuron (me-model) has an e-type cNAC, m-type SP_BS, morphology class INT, is located in Layer SP and has a SONATA circuit node id of 5834 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_cNAC_011023HP2_2019032816492 and morphology 980513B_-_Scale_x1.000_y0.900_z1.000_-_Clone_2. The postsynaptic neuron (me-model) has an e-type cACpyr, m-type SP_PC, morphology class PYR, is located in Layer SP and has a SONATA circuit node id of 182 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_pyr_cACpyr_mpg141209_A_idA_2019032814464 and morphology dend-060919AM2_axon-mpg141017_a1-2_idC_-_Scale_x1.000_y0.850_z1.000_-_Clone_9. The presynaptic neuron contacts the postsynaptic neuron with 22 synapses, with no connection back. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets pre and post select the two neurons.
                  - button "Show the full description" [ref=e322]
              - gridcell "Cornu ammonis 1" [ref=e325]
              - gridcell "Rattus norvegicus" [ref=e326]
              - gridcell "Pair neuron" [ref=e327]
              - gridcell "2" [ref=e328]
              - gridcell "22" [ref=e329]
              - gridcell "1" [ref=e330]
            - row [ref=e331] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__5880__bAC__SP_AA__2148__cACpyr__SP_PC" [ref=e332]
              - gridcell [ref=e333]:
                - generic [ref=e334]:
                  - paragraph [ref=e335]: A pair of connected neurons (SP_AA to SP_PC) from rCA1-CYLINDER-REF circuit. The presynaptic neuron (me-model) has an e-type bAC, m-type SP_AA, morphology class INT, is located in Layer SP and has a SONATA circuit node id of 5880 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_bAC_971114B_2019032912011 and morphology 970911C_-_Scale_x1.000_y1.150_z1.000. The postsynaptic neuron (me-model) has an e-type cACpyr, m-type SP_PC, morphology class PYR, is located in Layer SP and has a SONATA circuit node id of 2148 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_pyr_cACpyr_mpg141216_A_idA_2019030513333 and morphology dend-oh140521_B0_Rat_idC_axon-mpg141017_a1-2_idC_-_Scale_x1.000_y1.100_z1.000_-_Clone_9. The presynaptic neuron contacts the postsynaptic neuron with 8 synapses, with no connection back. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets pre and post select the two neurons.
                  - button "Show the full description" [ref=e336]
              - gridcell "Cornu ammonis 1" [ref=e339]
              - gridcell "Rattus norvegicus" [ref=e340]
              - gridcell "Pair neuron" [ref=e341]
              - gridcell "2" [ref=e342]
              - gridcell "8" [ref=e343]
              - gridcell "1" [ref=e344]
            - row [ref=e345] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__5750__cAC__SP_CCKBC__135__cACpyr__SP_PC" [ref=e346]
              - gridcell [ref=e347]:
                - generic [ref=e348]:
                  - paragraph [ref=e349]: A pair of connected neurons (SP_CCKBC to SP_PC) from rCA1-CYLINDER-REF circuit. The presynaptic neuron (me-model) has an e-type cAC, m-type SP_CCKBC, morphology class INT, is located in Layer SP and has a SONATA circuit node id of 5750 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_cAC_031031AM1_2019032815001 and morphology 031031AM1_-_Scale_x1.000_y1.050_z1.000_-_Clone_4. The postsynaptic neuron (me-model) has an e-type cACpyr, m-type SP_PC, morphology class PYR, is located in Layer SP and has a SONATA circuit node id of 135 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_pyr_cACpyr_mpg141209_A_idA_2019032814464 and morphology dend-mpg141017_a1-2_idA_axon-mpg141017_a1-2_idC_-_Clone_10. The presynaptic neuron contacts the postsynaptic neuron with 41 synapses, with no connection back. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets pre and post select the two neurons.
                  - button "Show the full description" [ref=e350]
              - gridcell "Cornu ammonis 1" [ref=e353]
              - gridcell "Rattus norvegicus" [ref=e354]
              - gridcell "Pair neuron" [ref=e355]
              - gridcell "2" [ref=e356]
              - gridcell "41" [ref=e357]
              - gridcell "1" [ref=e358]
            - row [ref=e359] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__5688__bAC__SP_PVBC__362__cACpyr__SP_PC" [ref=e360]
              - gridcell [ref=e361]:
                - generic [ref=e362]:
                  - paragraph [ref=e363]: A pair of connected neurons (SP_PVBC to SP_PC) from rCA1-CYLINDER-REF circuit. The presynaptic neuron (me-model) has an e-type bAC, m-type SP_PVBC, morphology class INT, is located in Layer SP and has a SONATA circuit node id of 5688 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_bAC_971114B_2019032912011 and morphology 970627BHP1_-_Scale_x1.000_y1.100_z1.000. The postsynaptic neuron (me-model) has an e-type cACpyr, m-type SP_PC, morphology class PYR, is located in Layer SP and has a SONATA circuit node id of 362 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_pyr_cACpyr_mpg141209_A_idA_2019032814464 and morphology dend-oh140521_B0_Rat_idC_axon-mpg141017_a1-2_idC_-_Scale_x1.000_y0.950_z1.000_-_Clone_8. The presynaptic neuron contacts the postsynaptic neuron with 36 synapses, with no connection back. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets pre and post select the two neurons.
                  - button "Show the full description" [ref=e364]
              - gridcell "Cornu ammonis 1" [ref=e367]
              - gridcell "Rattus norvegicus" [ref=e368]
              - gridcell "Pair neuron" [ref=e369]
              - gridcell "2" [ref=e370]
              - gridcell "36" [ref=e371]
              - gridcell "1" [ref=e372]
            - row [ref=e373] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__6127__bAC__SP_Ivy__3472__cACpyr__SP_PC" [ref=e374]
              - gridcell [ref=e375]:
                - generic [ref=e376]:
                  - paragraph [ref=e377]: A pair of connected neurons (SP_Ivy to SP_PC) from rCA1-CYLINDER-REF circuit. The presynaptic neuron (me-model) has an e-type bAC, m-type SP_Ivy, morphology class INT, is located in Layer SP and has a SONATA circuit node id of 6127 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_bAC_011023HP2_2019032911555 and morphology 970717D_-_Scale_x1.000_y1.150_z1.000_-_Clone_4. The postsynaptic neuron (me-model) has an e-type cACpyr, m-type SP_PC, morphology class PYR, is located in Layer SP and has a SONATA circuit node id of 3472 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_pyr_cACpyr_mpg141208_B_idA_2019032814400 and morphology dend-mpg141209_A_idA_axon-mpg141017_a1-2_idC_-_Scale_x1.000_y0.900_z1.000_-_Clone_0. The presynaptic neuron contacts the postsynaptic neuron with 48 synapses, with no connection back. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets pre and post select the two neurons.
                  - button "Show the full description" [ref=e378]
              - gridcell "Cornu ammonis 1" [ref=e381]
              - gridcell "Rattus norvegicus" [ref=e382]
              - gridcell "Pair neuron" [ref=e383]
              - gridcell "2" [ref=e384]
              - gridcell "48" [ref=e385]
              - gridcell "1" [ref=e386]
            - row [ref=e387] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__22__cAC__SR_SCA__5048__cACpyr__SP_PC" [ref=e388]
              - gridcell [ref=e389]:
                - generic [ref=e390]:
                  - paragraph [ref=e391]: A pair of connected neurons (SR_SCA to SP_PC) from rCA1-CYLINDER-REF circuit. The presynaptic neuron (me-model) has an e-type cAC, m-type SR_SCA, morphology class INT, is located in Layer SR and has a SONATA circuit node id of 22 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_cAC_990611HP2_2019032816214 and morphology 990611HP2_-_Scale_x1.000_y0.900_z1.000_-_Clone_0. The postsynaptic neuron (me-model) has an e-type cACpyr, m-type SP_PC, morphology class PYR, is located in Layer SP and has a SONATA circuit node id of 5048 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_pyr_cACpyr_mpg141208_B_idA_2019032814400 and morphology dend-oh140807_A0_idC_axon-mpg141017_a1-2_idC_-_Scale_x1.000_y0.950_z1.000_-_Clone_0. The presynaptic neuron contacts the postsynaptic neuron with 13 synapses, with no connection back. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets pre and post select the two neurons.
                  - button "Show the full description" [ref=e392]
              - gridcell "Cornu ammonis 1" [ref=e395]
              - gridcell "Rattus norvegicus" [ref=e396]
              - gridcell "Pair neuron" [ref=e397]
              - gridcell "2" [ref=e398]
              - gridcell "13" [ref=e399]
              - gridcell "1" [ref=e400]
            - row [ref=e401] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__6175__cAC__SO_OLM__1__bAC__SLM_PPA" [ref=e402]
              - gridcell [ref=e403]:
                - generic [ref=e404]:
                  - paragraph [ref=e405]: A pair of connected neurons (SO_OLM to SLM_PPA) from rCA1-CYLINDER-REF circuit. The presynaptic neuron (me-model) has an e-type cAC, m-type SO_OLM, morphology class INT, is located in Layer SO and has a SONATA circuit node id of 6175 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_cAC_011017HP2_2019032814552 and morphology 011017HP2_height_150. The postsynaptic neuron (me-model) has an e-type bAC, m-type SLM_PPA, morphology class INT, is located in Layer SLM and has a SONATA circuit node id of 1 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_bAC_011127HP1_2019032911561 and morphology 011127HP1_-_Scale_x1.000_y0.850_z1.000. The presynaptic neuron contacts the postsynaptic neuron with 8 synapses, with no connection back. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets pre and post select the two neurons.
                  - button "Show the full description" [ref=e406]
              - gridcell "Cornu ammonis 1" [ref=e409]
              - gridcell "Rattus norvegicus" [ref=e410]
              - gridcell "Pair neuron" [ref=e411]
              - gridcell "2" [ref=e412]
              - gridcell "8" [ref=e413]
              - gridcell "1" [ref=e414]
            - row [ref=e415] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__18__bAC__SLM_PPA__2865__cACpyr__SP_PC" [ref=e416]
              - gridcell [ref=e417]:
                - generic [ref=e418]:
                  - paragraph [ref=e419]: A pair of connected neurons (SLM_PPA to SP_PC) from rCA1-CYLINDER-REF circuit. The presynaptic neuron (me-model) has an e-type bAC, m-type SLM_PPA, morphology class INT, is located in Layer SLM and has a SONATA circuit node id of 18 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_bAC_011127HP1_2019032911561 and morphology 011127HP1. The postsynaptic neuron (me-model) has an e-type cACpyr, m-type SP_PC, morphology class PYR, is located in Layer SP and has a SONATA circuit node id of 2865 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_pyr_cACpyr_mpg141208_B_idA_2019032814400 and morphology dend-mpg141209_A_idA_axon-mpg141017_a1-2_idC_-_Scale_x1.000_y1.100_z1.000. The presynaptic neuron contacts the postsynaptic neuron with 29 synapses, with no connection back. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets pre and post select the two neurons.
                  - button "Show the full description" [ref=e420]
              - gridcell "Cornu ammonis 1" [ref=e423]
              - gridcell "Rattus norvegicus" [ref=e424]
              - gridcell "Pair neuron" [ref=e425]
              - gridcell "2" [ref=e426]
              - gridcell "29" [ref=e427]
              - gridcell "1" [ref=e428]
            - row [ref=e429] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__4795__cACpyr__SP_PC__6175__cAC__SO_OLM" [ref=e430]
              - gridcell [ref=e431]:
                - generic [ref=e432]:
                  - paragraph [ref=e433]: A reciprocally connected pair of neurons (SP_PC-SO_OLM) from rCA1-CYLINDER-REF circuit. The first neuron (me-model) has an e-type cACpyr, m-type SP_PC, morphology class PYR, is located in Layer SP and has a SONATA circuit node id of 4795 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_pyr_cACpyr_oh140807_A0_idH_2019032814315 and morphology dend-oh140807_A0_idF_axon-mpg141017_a1-2_idC_-_Scale_x1.000_y0.950_z1.000_-_Clone_7. The second neuron (me-model) has an e-type cAC, m-type SO_OLM, morphology class INT, is located in Layer SO and has a SONATA circuit node id of 6175 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_cAC_011017HP2_2019032814552 and morphology 011017HP2_height_150. The SP_PC neuron contacts the SO_OLM neuron with 2 synapses and the SO_OLM neuron contacts the SP_PC neuron with 34 synapses. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets SP_PC and SO_OLM select the two neurons.
                  - button "Show the full description" [ref=e434]
              - gridcell "Cornu ammonis 1" [ref=e437]
              - gridcell "Rattus norvegicus" [ref=e438]
              - gridcell "Pair neuron" [ref=e439]
              - gridcell "2" [ref=e440]
              - gridcell "36" [ref=e441]
              - gridcell "2" [ref=e442]
            - row [ref=e443] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__2860__cACpyr__SP_PC__6175__cAC__SO_OLM" [ref=e444]
              - gridcell [ref=e445]:
                - generic [ref=e446]:
                  - paragraph [ref=e447]: A pair of connected neurons (SP_PC to SO_OLM) from rCA1-CYLINDER-REF circuit. The presynaptic neuron (me-model) has an e-type cACpyr, m-type SP_PC, morphology class PYR, is located in Layer SP and has a SONATA circuit node id of 2860 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_pyr_cACpyr_oh140807_A0_idB_2019030510521 and morphology dend-oh140521_B0_Rat_idC_axon-mpg141017_a1-2_idC_-_Scale_x1.000_y1.100_z1.000_-_Clone_0. The postsynaptic neuron (me-model) has an e-type cAC, m-type SO_OLM, morphology class INT, is located in Layer SO and has a SONATA circuit node id of 6175 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_cAC_011017HP2_2019032814552 and morphology 011017HP2_height_150. The presynaptic neuron contacts the postsynaptic neuron with 13 synapses, with no connection back. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets pre and post select the two neurons.
                  - button "Show the full description" [ref=e448]
              - gridcell "Cornu ammonis 1" [ref=e451]
              - gridcell "Rattus norvegicus" [ref=e452]
              - gridcell "Pair neuron" [ref=e453]
              - gridcell "2" [ref=e454]
              - gridcell "13" [ref=e455]
              - gridcell "1" [ref=e456]
            - row [ref=e457] [cursor=pointer]:
              - gridcell "rCA1-CYLINDER-REF__6175__cAC__SO_OLM__2161__cACpyr__SP_PC" [ref=e458]
              - gridcell [ref=e459]:
                - generic [ref=e460]:
                  - paragraph [ref=e461]: A pair of connected neurons (SO_OLM to SP_PC) from rCA1-CYLINDER-REF circuit. The presynaptic neuron (me-model) has an e-type cAC, m-type SO_OLM, morphology class INT, is located in Layer SO and has a SONATA circuit node id of 6175 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_int_cAC_011017HP2_2019032814552 and morphology 011017HP2_height_150. The postsynaptic neuron (me-model) has an e-type cACpyr, m-type SP_PC, morphology class PYR, is located in Layer SP and has a SONATA circuit node id of 2161 in the parent circuit rCA1-CYLINDER-REF. It uses an e-model CA1_pyr_cACpyr_mpg141208_B_idA_2019032814400 and morphology mpg141017_a1-2_idC_-_Scale_x1.000_y0.850_z1.000_-_Clone_10. The presynaptic neuron contacts the postsynaptic neuron with 35 synapses, with no connection back. Inputs onto both neurons from CA3 (Schaffer collaterals) and from the rest of rCA1-CYLINDER-REF are included as virtual populations. Node sets pre and post select the two neurons.
                  - button "Show the full description" [ref=e462]
              - gridcell "Cornu ammonis 1" [ref=e465]
              - gridcell "Rattus norvegicus" [ref=e466]
              - gridcell "Pair neuron" [ref=e467]
              - gridcell "2" [ref=e468]
              - gridcell "35" [ref=e469]
              - gridcell "1" [ref=e470]
          - rowgroup
          - rowgroup
          - rowgroup
        - generic [ref=e477]:
          - generic [ref=e478]:
            - list [ref=e479]:
              - listitem "Previous Page" [ref=e480]:
                - button [disabled] [ref=e481]:
                  - img "left" [ref=e482]
              - listitem "1" [ref=e485] [cursor=pointer]
              - listitem "2" [ref=e487] [cursor=pointer]
              - listitem "3" [ref=e489] [cursor=pointer]
              - listitem "4" [ref=e491] [cursor=pointer]
              - listitem "5" [ref=e493] [cursor=pointer]
              - listitem "6" [ref=e495] [cursor=pointer]
              - listitem "7" [ref=e497] [cursor=pointer]
              - listitem "Next Page" [ref=e499] [cursor=pointer]:
                - button [ref=e500]:
                  - img "right" [ref=e501]
            - combobox [ref=e504] [cursor=pointer]:
              - generic: 30 / page
          - generic [ref=e505]: 203 results
    - button "expand AI assistant" [ref=e508] [cursor=pointer]:
      - generic [ref=e511]: OBI Assistant
  - alert [ref=e512]: Category
```

# Test source

```ts
  1   | /** Options we pass to clicks, a click that survives hydration, and a wait for a page that answers. */
  2   | 
  3   | import { expect, type Locator, type Page } from '@playwright/test';
  4   | 
  5   | /**
  6   |  * Add this to a click that stays on the same page.
  7   |  *
  8   |  * After a click, Playwright pauses to see whether a new page starts loading.
  9   |  * Our app is always loading something in the background, so that pause can last
  10  |  * the full 30 seconds and the click fails — even though the click worked.
  11  |  *
  12  |  * This option removes the pause.
  13  |  *
  14  |  * Yes: menus, tabs, dropdown options, checkboxes, a button that swaps a panel.
  15  |  *
  16  |  * No: anything that opens a new page — a workflow card, "Use model", a link to
  17  |  * a details page. There the pause is useful.
  18  |  *
  19  |  * Passing other options too: `click({ ...NO_NAVIGATION, force: true })`
  20  |  */
  21  | export const NO_NAVIGATION = { noWaitAfter: true } as const;
  22  | 
  23  | /**
  24  |  * Clicks `target` until `shows` is visible. Use it for the first click after a
  25  |  * page load.
  26  |  *
  27  |  * The server sends a button before React listens to it. A click in that window
  28  |  * does nothing and raises no error. Staging hydrates slowly enough to lose that
  29  |  * click on every run; main.preview mostly does not.
  30  |  *
  31  |  * Clicks again only while `shows` is hidden, so a toggle (picker, panel, menu)
  32  |  * never gets clicked shut. Each click waits 5s at most and each check 2s, and
  33  |  * the whole attempt gives up after 45s with "The click never took".
  34  |  *
  35  |  * `shows` must be what this click alone brings up: an open picker's first
  36  |  * option, the panel's input, the menu the category opens. An element already on
  37  |  * the page makes the helper return without clicking.
  38  |  *
  39  |  * Yes: pickers, panels, menus, a category that swaps the page's content.
  40  |  *
  41  |  * No: a click that opens a tab (wait for the `popup` inside `toPass`, as the
  42  |  * credits spec does), or one that leaves the page, which a retry would fire
  43  |  * again mid-navigation.
  44  |  *
  45  |  * `await clickUntil(filters.category, filters.options.first())`
  46  |  */
  47  | export async function clickUntil(target: Locator, shows: Locator): Promise<void> {
  48  |   await expect(async () => {
  49  |     if (!(await shows.isVisible())) await target.click({ ...NO_NAVIGATION, timeout: 5_000 });
  50  |     await expect(shows).toBeVisible({ timeout: 2_000 });
> 51  |   }, 'The click never took: the page did not answer it.').toPass({
      |                                                           ^ Error: The click never took: the page did not answer it.
  52  |     timeout: 45_000,
  53  |   });
  54  | }
  55  | 
  56  | /**
  57  |  * The test lock of the pages that paint a whole brain in WebGL. On a runner
  58  |  * with no GPU the painting is all CPU, and four of them at once (four workers,
  59  |  * four atlas tests) held a page's thread past every clock: a click was sent
  60  |  * and never handled, then passed on retry once its neighbours were done. One
  61  |  * at a time, and the other workers keep running everything else.
  62  |  *
  63  |  * `test.describe.configure({ lock: WHOLE_BRAIN_SCENE })`
  64  |  */
  65  | export const WHOLE_BRAIN_SCENE = 'whole-brain-scene';
  66  | 
  67  | /**
  68  |  * A frame this soon after the last is one from a thread that answers.
  69  |  *
  70  |  * Not one from a smooth page: the atlas alone draws 120 frames a second once
  71  |  * its spinner has gone, but four of them on one machine, or one on a runner
  72  |  * with no GPU, take longer than a smooth frame for every frame, and a click
  73  |  * still lands on such a page. What a click cannot survive is the thread held
  74  |  * outright — the runner's atlas answered nothing for over thirty seconds — and
  75  |  * half a second between frames tells the two apart.
  76  |  */
  77  | const IDLE_FRAME_GAP_MS = 500;
  78  | 
  79  | /**
  80  |  * Frames in a row that must come this soon: a page that paints in bursts
  81  |  * yields a frame or two between them, so one quick pair proves nothing.
  82  |  */
  83  | const IDLE_FRAMES = 5;
  84  | 
  85  | /**
  86  |  * Waits until the page draws five frames in succession: a main thread that
  87  |  * has finished whatever held it.
  88  |  *
  89  |  * A viewer that builds and paints meshes in WebGL does so on the main thread,
  90  |  * and on a runner with no GPU that holds the thread for tens of seconds after
  91  |  * its spinner has gone. While it is held, nothing answers: a locator does not
  92  |  * resolve, a click never finds its element "stable", and the action clock runs
  93  |  * out as if the element were missing. No wait on an element sees this coming,
  94  |  * since the element is there; only the thread itself says when it is free.
  95  |  *
  96  |  * Measured in the page, from `requestAnimationFrame`: a frame fires only once
  97  |  * the thread yields, so the gap between two is the time the thread was busy.
  98  |  * Resolves on the first `IDLE_FRAMES` in a row within `IDLE_FRAME_GAP_MS` of
  99  |  * each other, and fails with a plain reason when they never come within
  100 |  * `within` — never a timeout on the action that happened to run next.
  101 |  *
  102 |  * Use it right before an interaction with a page that paints heavily: a 3D
  103 |  * atlas, a circuit scene. A page that is already idle costs five frames.
  104 |  */
  105 | export async function untilResponsive(page: Page, within: number): Promise<void> {
  106 |   const idle = await page.evaluate(
  107 |     ({ gap, frames, deadline }) =>
  108 |       new Promise<boolean>((resolve) => {
  109 |         const end = performance.now() + deadline;
  110 |         let last = performance.now();
  111 |         let quick = 0;
  112 |         // The clock, not the frame's own timestamp: a frame the thread was late
  113 |         // for carries the time it was due, not the time it ran.
  114 |         const tick = () => {
  115 |           const now = performance.now();
  116 |           quick = now - last <= gap ? quick + 1 : 0;
  117 |           last = now;
  118 |           if (quick >= frames) resolve(true);
  119 |           else if (now > end) resolve(false);
  120 |           else requestAnimationFrame(tick);
  121 |         };
  122 |         requestAnimationFrame(tick);
  123 |       }),
  124 |     { gap: IDLE_FRAME_GAP_MS, frames: IDLE_FRAMES, deadline: within }
  125 |   );
  126 | 
  127 |   if (!idle) {
  128 |     throw new Error(
  129 |       `The page never came back: no ${IDLE_FRAMES} frames in a row within ` +
  130 |         `${IDLE_FRAME_GAP_MS} ms of each other in ${within} ms.`
  131 |     );
  132 |   }
  133 | }
  134 | 
```