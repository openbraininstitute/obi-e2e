# E-model optimization

The E-model optimization workflow, under Optimize on the Workflows page. It fits
an e-model to the e-features extracted from a recording. The user names the
e-model, and picks its e-type, the extracted features and a morphology. Then the
user chooses the ion channels, places each one on its sections, and says which
conductances the optimizer may change, and between which bounds. obi-one
describes the form, and the seed fills it in. Only the Mechanisms section is
built by hand in the app, as four tabs.

Nothing is browsed for first: every input is picked inside the form. The
features must exist before the form can be filled, and a new project has none.
So the test first extracts them with the "Intracellular E-features" workflow,
from recording "C060109A1-SR-C1", a cADpyr cell. `targets.json` beside this file
holds that extraction.

The e-model is a cADpyr one too, on a layer 5 pyramidal morphology. It follows a
campaign that a scientist ran by hand, with sodium and two potassium channels on
the soma, and the same three plus a persistent sodium channel on the axon. Each
conductance is free between bounds. The morphology needs every section list
named in the default passive parameters of the form, apical dendrites included.
An interneuron has no apical dendrites, so its run is refused after two seconds.

The seed keeps the run as short as the optimizer allows: two individuals, one
generation. The campaign run by hand used thirty. The run is still too long for
the nightly suite, so the seed marks it slow. The `env` list in the seed says
which deployments run this workflow.

User: credits
Seed: seed.json

Both tests skip for now, because obi-one rejects the `gNaTgbar` conductance in
the seed ("the model offers no parameter"). Remove the skip when the seed and
the model agree again.

## The form will not launch until it is complete

Precondition:

1. Inside my project, on the Workflows page

Steps:

1. Open "Optimize"
2. Start "E-model"

Expected:

- The form opens, with nothing to browse for first
- "Generate optimization(s)" is disabled, or asks for the campaign's name and description and waits for both

## Optimize an e-model against extracted e-features and launch it

For each: configuration in the seed

Precondition:

1. My project holds the e-features `targets.json` describes: the extraction was run in it, and reached "done"
2. The "E-model" form is open

Steps:

1. Fill in the campaign, then name the e-model and choose its e-type, the
   e-features the extraction produced (from my project) and the morphology the
   seed names
2. Under "Mechanism Selection", add the ion channel models the seed names, and
   under "Region Assignment" give each section list the ones the seed puts there
3. Under "Parameters Selection", let the optimizer move each parameter the seed
   names, between its bounds
4. Fill in the optimization settings from the seed

Expected:

- The button reads "Generate optimization(s)"
- The button is enabled

Steps:

1. Press "Generate optimization(s)", and confirm the campaign's name and description when asked

Expected:

- The optimizations tab opens by itself
- There are as many coordinates as the seed says
- The first coordinate reads "created"
- Its inputs are exactly: "OBI-ONE Config"
- It has produced no outputs yet
- The launch button reads "Launch optimizations"

Steps:

1. Go back to the configuration tab

Expected:

- The button now reads "New optimization campaign"

Steps:

1. Open the optimizations tab again
2. Press "Launch optimizations"

Expected:

- An estimated cost breakdown is shown, with a "Confirm" to press

Steps:

1. Press "Confirm"

Expected:

- The coordinate leaves "created"
- The coordinate reaches "done" (30 minutes expected; a later one still passes)
- Its inputs are exactly: "Launch Config" and "OBI-ONE Config"
- Its outputs are exactly: "Task Log", the e-model "E2E_cADpyr", the ME-model
  built from it, "E2E_cADpyr MEModel", and the optimization's "final.json" and
  "analysis_figures"

Steps:

1. Open "Task Log"

Expected:

- The log reads "Task execution completed."
