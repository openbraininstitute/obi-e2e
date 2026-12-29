# Whole brain simulation

The Whole brain simulation workflow, under Simulate on the Workflows page.
obi-one describes the form, and the seed fills it in: a neuron set, and a
Poisson drive on it.

The circuit is a FlyWire fly connectome of point neurons, run on the Brian2
simulator. The seed sets only the campaign details, the neuron sets, the drive
and the initialisation. It adds no timestamps and no recordings.

The drive follows the obi-one reference notebook for this circuit,
`projects/drosophila/brian2_simulation_from_sonata.ipynb`. It targets the
`sugar` node set of the circuit, which holds twenty-one sugar-sensing neurons.
Direct Poisson Input is limited to 100 neurons, so obi-one refuses to generate a
campaign that drives every point neuron.

A whole brain takes hours to simulate, too long for a browser test, and costs
more than the nightly suite can spend on one workflow. The obi-one generation
path for this circuit is also still being improved. So this scenario only fills
the form. It says nothing about the outputs of a run, because nothing is
generated or started.

The spec skips this scenario while the workflow is on hold. The seed marks its
case `slow`, so it belongs to the slow job, not the nightly suite. Remove the
skip when the workflow is needed again. The steps below are still correct.

The `env` list in the seed says which deployments run this workflow.

User: credits
Seed: seed.json

## The form will not launch until it is complete

Precondition:

1. Inside my project, on the Workflows page

Steps:

1. Start the "Simulate" workflow for "Whole brain"
2. Choose the circuit the seed names

Expected:

- "Generate simulation(s)" is disabled, or asks for the campaign's name and description and waits for both

## Configure a whole brain simulation without generating it

For each: configuration in the seed

Precondition:

1. The Whole brain simulation form is open, with the circuit the seed names chosen

Steps:

1. Fill the form from the configuration in the seed

Expected:

- The button reads "Generate simulation(s)"
- The button is enabled
- No generation request is sent
