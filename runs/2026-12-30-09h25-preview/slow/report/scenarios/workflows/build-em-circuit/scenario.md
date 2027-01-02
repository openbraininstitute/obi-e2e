# Electron microscopy circuit build

The Electron microscopy circuit build workflow, under Build on the Workflows
page. obi-one describes the form, and the seed fills it in. The build starts
from a morphology derived from an electron microscopy dense reconstruction
dataset.

No deployment holds such a morphology, so the test makes one first. It runs the
EM mesh skeletonization workflow in the project, on the MICrONS mesh named in
`skeletonization.json`, and then starts the build. The browse step opens the
"Project" tab and picks the dataset, then the morphology under it. obi-one names
the morphology after the id of the mesh, and writes the id of the neuron in its
description. The seed searches for the id of the neuron.

The seed marks the case slow: the skeletonization alone costs about 900
credits and takes seven to nine minutes, more than a nightly project can spare.
So the case runs in the slow job, whose project needs at least 1 000 credits
(`E2E_SLOW_PROJECT_CREDITS`). The build itself takes under two minutes and costs
one credit.

Launching prices the build first: the estimate is shown and has to be confirmed
before anything starts.

User: credits
Seed: seed.json

## Generate a build campaign and launch it

For each: configuration in the seed

Precondition:

1. Inside my project, on the Workflows page
2. The EM mesh skeletonization in skeletonization.json has run to "done", so the project holds the morphology

Steps:

1. Start the "Build" workflow for "Electron microscopy circuit"
2. Look at the project's own entities, and choose the dataset and the morphology the seed names
3. Fill the form from the configuration in the seed

Expected:

- The button reads "Generate build(s)"
- The button is enabled

Steps:

1. Press "Generate build(s)", and confirm the campaign's name and description when asked

Expected:

- The results tab opens by itself
- There are as many coordinates as the seed says
- The first coordinate reads "created"
- The configuration it was generated from is among its inputs

Steps:

1. Go back to the configuration tab

Expected:

- The button now reads "New build campaign"

Steps:

1. Open the results tab again
2. Press "Launch builds"

Expected:

- An estimated cost breakdown is shown, with a "Confirm" to press

Steps:

1. Press "Confirm"

Expected:

- The coordinate leaves "created"
- The coordinate reaches "done" (5 minutes expected; a later one still passes)
- Its inputs are exactly: "Launch Config", "OBI-ONE Config", "Circuit directory"
- Its outputs are exactly: "Task Log", "Afferent-synaptome-864691135476581440"
