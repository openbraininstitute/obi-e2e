# Paired neurons simulation

The Paired neurons simulation workflow, under Simulate on the Workflows page.
obi-one describes the form, and the seed fills it in, following obi-one's own
circuit simulation example: a neuron set, a clamp on it, and a recording of it.

Two neurons are clamped, so the recording holds a trace for each of them.

The seed also says which deployments the workflow runs on, so no line here does.

Launching prices the simulation first: the estimate is shown and has to be
confirmed before anything starts.

User: credits
Seed: seed.json

## The form will not launch until it is complete

Precondition:

1. Inside my project, on the Workflows page

Steps:

1. Start the "Simulate" workflow for "Paired neurons"
2. Choose the circuit the seed names

Expected:

- "Generate simulation(s)" is disabled, or asks for the campaign's name and description and waits for both

## Generate a simulation campaign and launch it

For each: configuration in the seed

Precondition:

1. The Paired neurons simulation form is open, with the circuit the seed names chosen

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
2. Press "Launch simulations"

Expected:

- An estimated cost breakdown is shown, with a "Confirm" to press

Steps:

1. Press "Confirm"

Expected:

- The coordinate leaves "created"
- The coordinate reaches "done" (15 minutes expected; a later one still passes)
- Its inputs have gained "Launch Config"
- Its outputs are exactly: "Task Log", "Recording 0" and "S1nonbarrel_neurons", the spikes of the one population

Steps:

1. Open "Recording 0"

Expected:

- The traces of "2 cells recorded" are drawn against "Time (ms)" and
  "Voltage (mV)"

Steps:

1. Open "S1nonbarrel_neurons"

Expected:

- The spikes of "PopulationS1nonbarrel_neurons" are shown
