# Extracellular recording array build

The Extracellular recording array build workflow, under Build on the Workflows
page. obi-one describes the form, and the seed fills it in. The build places one
probe over a circuit.

The workflow is behind a feature flag, named in the seed. The test sets the flag
before the page loads, because the hub disables the card without it.

The seed lists what a coordinate holds when it is generated, and what it holds
when it is finished: the weights of the probe, its electrode locations, a
picture of the array, and the array that obi-one registers. obi-one names the
array after the id of the circuit. That id differs on every deployment, so the
seed gives only the start of the name.

The `env` list in the seed says which deployments run this workflow.

Launching prices the build first: the estimate is shown and has to be confirmed
before anything starts.

User: credits
Seed: seed.json

## Generate a build campaign and launch it

For each: configuration in the seed

Precondition:

1. The feature the seed names is turned on
2. Inside my project, on the Workflows page

Steps:

1. Start the "Build" workflow for "Extracellular recording array"
2. Choose the circuit the seed names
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
- Its inputs are exactly: "OBI-ONE Config"
- It has produced no outputs yet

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
- The coordinate reaches "done" (6 minutes expected; a later one still passes)
- Its inputs are exactly: "Launch Config", "OBI-ONE Config"
- Its outputs are exactly: "Task Log", the recording array, "weights.h5", "electrode_locations.json", "electrode_array.png"
