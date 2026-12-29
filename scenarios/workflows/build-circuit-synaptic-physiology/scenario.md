# Circuit synaptic physiology build

The Circuit synaptic physiology workflow, under Build on the Workflows page. It
sets the physiology of the synapses in a circuit. Each assignment picks an edge
population and the Tsodyks-Markram model for its synapses, and the build
registers a copy of the circuit with those parameters. obi-one calls this
synapse parameterization. It describes the form, and the seed fills it in.

The circuit is a pair of neurons, one excitatory neuron and the PV cell it
targets, so the build is short enough for the test to wait. The seed holds two
configurations, and each one becomes its own test. The first gives the synapses
between the two neurons their own model. The second keeps the default model of
the form and draws it with two random seeds, so the campaign has two
coordinates. The `env` list in the seed says which deployments run this
workflow.

User: credits
Seed: seed.json

## The form will not launch until it is complete

Precondition:

1. Inside my project, on the Workflows page

Steps:

1. Start the "Build" workflow for "Circuit synaptic physiology"
2. Choose the circuit the seed names

Expected:

- "Generate build(s)" is disabled, or asks for the campaign's name and description and waits for both

## Generate a build campaign and launch it

For each: configuration in the seed

Precondition:

1. The Circuit synaptic physiology form is open, with the circuit the seed names chosen

Steps:

1. Fill the form from the configuration in the seed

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
- The launch button reads "Launch builds"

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
- The coordinate reaches "done" (15 minutes expected; a later one still passes)
- Its inputs are exactly: "Launch Config", "OBI-ONE Config" and
  "Circuit directory"
- Its outputs are exactly: "Task Log" and the circuit the build registered,
  "nbS1-O1-E2PV-maxNsyn-HEX0-L2 (synapse-parameterized)"

Steps:

1. Open "Task Log"

Expected:

- The log reads "Task execution completed."
- No entity card sits beside the log

Steps:

1. Open the circuit the build registered

Expected:

- It offers a download and a way to view its details
- Its properties read as the seed says: still a "Pair neuron" of "2" neurons

## Simulate the circuit the build registered

After: Generate a build campaign and launch it

The circuit comes from the first configuration in the seed. The Paired neurons
workflow simulates it in the same way as the original pair, with the
configuration in `simulation.json` beside this file. Every build of this pair
registers its copy under the same name, so the test finds the circuit by the id
its card links to.

Seed: simulation.json

Precondition:

1. The build of the first configuration has reached "done"
2. I opened the circuit it registered, and noted which one it is

Steps:

1. Go to the Workflows page, and start the "Simulate" workflow for "Paired neurons"
2. Choose, from my project, the circuit noted
3. Fill the form from the configuration in `simulation.json`, and press
   "Generate simulation(s)"

Expected:

- The simulations tab opens by itself
- There is one coordinate, and it reads "created"
- Its inputs are exactly: "Circuit directory", "Node sets",
  "OBI-ONE Config" and "SONATA Simulation Config"

Steps:

1. Press "Launch simulations", then "Confirm" under the estimated cost

Expected:

- The coordinate reaches "done" (15 minutes expected; a later one still passes)
- Its inputs have gained "Launch Config"
- Its outputs are exactly: "Task Log", "Recording 0" and "S1nonbarrel_neurons", the spikes of the one population
- "Recording 0" holds the traces of "2 cells recorded", against "Time (ms)" and
  "Voltage (mV)"
- "S1nonbarrel_neurons" shows the spikes of "PopulationS1nonbarrel_neurons"
