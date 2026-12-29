# Microcircuit simulation

The "Microcircuit" workflow, under Simulate on the Workflows page. obi-one
describes the form, and the seed fills it in. The circuit is picked in the
browse step, and everything else is chosen inside the form.

The seed drives 5,963 neurons with two somatic current clamps and records
nothing, so the run reports only spikes. Neuron sets, timestamps and recordings
are all empty, because this scenario tests the defaults of the circuit.

A run takes about 13 minutes and costs about 300 credits, so the seed marks the
case `slow`, and it runs in the slow job, not the nightly suite. The seed
expects it within 40 minutes. A longer run that ends well still passes, and is
reported as slow. The `env` list in the seed says which deployments run this
workflow.

User: credits
Seed: seed.json

## The form will not launch until it is complete

Precondition:

1. Inside my project, on the Workflows page

Steps:

1. Open "Simulate"
2. Start "Microcircuit"
3. Choose the circuit the seed names

Expected:

- "Generate simulation(s)" is disabled, or asks for the campaign's name and description and waits for both

## Generate a simulation campaign and launch it

For each: configuration in the seed

Precondition:

1. The "Microcircuit" form is open, with the circuit the seed names chosen

Steps:

1. Fill in the campaign name and description from the seed
2. Fill in the run's length, initial voltage, seed and calcium from the seed
3. Add each stimulus the seed names, with its own settings

Expected:

- "Generate simulation(s)" is enabled

Steps:

1. Press "Generate simulation(s)", and confirm the campaign's name and description when asked

Expected:

- The simulations tab opens by itself
- There are as many coordinates as the seed says
- The first coordinate reads "created"
- Its inputs are exactly: "Circuit directory", "Node sets",
  "OBI-ONE Config" and "SONATA Simulation Config"
- It has produced no outputs yet

Steps:

1. Go back to the configuration tab

Expected:

- The button now reads "New simulation campaign"

Steps:

1. Open the simulations tab again

Expected:

- The launch button reads "Launch simulations"

Steps:

1. Press "Launch simulations"

Expected:

- An estimated cost is shown, with a "Confirm" to press

Steps:

1. Press "Confirm"

Expected:

- The coordinate leaves "created"
- It reaches "done"
- Its inputs have gained "Launch Config"
- Its outputs are exactly: "Task Log" and "S1nonbarrel_neurons", the spikes of the one population
- The task log reads "Task execution completed."
