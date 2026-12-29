# Brain region simulation

The Brain region simulation workflow, under Simulate on the Workflows page.
obi-one describes the form, and the seed fills it in, following obi-one's own
circuit simulation example: a neuron set, a clamp on it, and a recording of it.

The spec skips this scenario while the workflow is on hold. The seed marks its
case `slow`, so it belongs to the slow job, not the nightly suite. Remove the
skip when the workflow is needed again. The steps below are still correct.

The workflow is behind a feature flag, named in the seed. The test sets the flag
before the page loads, because the hub disables the card without it.

One run of a whole region costs more than 200,000 credits, several times what
the virtual lab holds. So this scenario fills the form, generates the campaign,
and stops at the launch button without pressing it. It says nothing about the
outputs of a run, because no run starts.

The seed sets `launch: false` on the configuration for this reason. The `env`
list in the seed says which deployments run this workflow.

User: credits
Seed: seed.json

## The form will not launch until it is complete

Precondition:

1. The feature the seed names is turned on
2. Inside my project, on the Workflows page

Steps:

1. Start the "Simulate" workflow for "Brain region"
2. Choose the circuit the seed names

Expected:

- "Generate simulation(s)" is disabled, or asks for the campaign's name and description and waits for both

## Generate a simulation campaign without launching it

For each: configuration in the seed

Precondition:

1. The feature the seed names is turned on
2. The Brain region simulation form is open, with the circuit the seed names
   chosen

Steps:

1. Fill the form from the configuration in the seed

Expected:

- The button reads "Generate simulation(s)"
- The button is enabled

Steps:

1. Press "Generate simulation(s)", and confirm the campaign's name and description when asked

Expected:

- The simulations tab opens by itself
- There are as many coordinates as the seed says
- The first coordinate reads "created"
- Its inputs are exactly: "circuit_config.json", "Node sets",
  "OBI-ONE Config" and "SONATA Simulation Config"
- It has produced no outputs yet
- The launch button reads "Launch simulations"

Steps:

1. Go back to the configuration tab

Expected:

- The button now reads "New simulation campaign"

Steps:

1. Open the simulations tab again

Expected:

- The launch button still reads "Launch simulations", and is left unpressed
