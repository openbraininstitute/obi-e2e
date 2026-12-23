# Circuit extraction from nbS1-O1

The "Circuit" workflow, under "Extract" on the Workflows page. It cuts a
sub-circuit out of the public circuit "nbS1-O1". obi-one describes the form, and
the seed fills it in: one configuration per extraction target, each a neuron set
that the extraction then targets. The target has to be chosen: left alone, the
form extracts all biophysical neurons.

The seed names the circuit, the target, the cost the launch is estimated at, and
what the finished extraction registers. The circuit's node set "hex0" holds
30,190 neurons: a circuit of scale "microcircuit", which the app reads as
"Microcircuit", and whose card writes the count as "30'190". obi-one makes a
connectivity matrix for every circuit of more than one neuron.

The extraction takes about two hours, so the seed marks the case slow: it runs
in the slow job, not the nightly one. Two runs of 18 Dec 2026 took 2.0 hours, so
the seed expects 150 minutes; a longer one that ends well passes and is reported
as slow.

Each circuit an extraction registers keeps its provenance: its parent is the
circuit it was cut from, and its root is the parent's root, or the parent itself
where that has none. The seed names both.

User: credits
Seed: seed.json

## The form will not launch until it is complete

The campaign name and description are what it waits for: once both are filled
in, it generates whichever neuron set is targeted, the default too.

Precondition:

1. Inside my project, on the Workflows page

Steps:

1. Start the "Extract" workflow for "Circuit", from the public circuit the seed names

Expected:

- "Generate extraction(s)" is disabled, or asks for the campaign's name and description and waits for both

## Generate an extraction campaign and launch it

For each: configuration in the seed

Precondition:

1. Inside my project, on the Workflows page

Steps:

1. Start the "Extract" workflow for "Circuit", from the public circuit the seed names
2. Add a "Predefined (biophysical)" neuron set with the node set the seed names
3. Choose it as the "Neuron set" to extract
4. Fill in the campaign name and description from the seed

Expected:

- "Generate extraction(s)" is enabled

Steps:

1. Press "Generate extraction(s)", and confirm the campaign's name and description when asked

Expected:

- The extractions tab opens by itself
- There are as many coordinates as the seed says
- The first coordinate reads "created"

Steps:

1. Go back to the configuration tab

Expected:

- The button now reads "New extraction campaign"

Steps:

1. Open the extractions tab again

Expected:

- The launch button reads "Launch extractions"

Steps:

1. Press "Launch extractions"

Expected:

- The estimated cost totals as many credits as the seed says

Steps:

1. Press "Confirm"

Expected:

- The coordinate leaves "created"
- It reaches "done"
- Its inputs are exactly the ones the seed names
- Its outputs are exactly the ones the seed names
- The task log reads "Task execution completed."
- The card of the circuit it registered reads as the seed says

Steps:

1. Press the download button on the circuit's card

Expected:

- The download panel offers "Download full circuit", with the compressed circuit's size
- It lists "connectivity_matrix.h5" under the connectivity matrices

Steps:

1. Close the download panel
2. Press "View details" on the circuit's card

Expected:

- Its Overview names the root circuit the seed says

Steps:

1. Open "Related artifacts"
2. Choose "Parent circuit"
3. Choose "Root circuit"

Expected:

- "Root circuit" lists the root circuit the seed names, and no other
- "Parent circuit" lists the parent circuit the seed names, and no other
