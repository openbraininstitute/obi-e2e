# Circuit extraction from Allen-V1

The "Circuit" workflow, under "Extract" on the Workflows page. It cuts a
sub-circuit out of the public circuit "Allen-V1". obi-one describes the form,
and the seed fills it in. Each configuration in the seed defines one neuron set
and chooses it as the target of the extraction. Without a chosen target, the
form extracts all biophysical neurons.

The seed names the circuit, the target, the estimated launch cost, and what the
finished extraction registers. "Allen-V1" is a hybrid circuit, with biophysical
neurons, point neurons, and virtual populations that feed them. One
configuration picks twenty point neurons, with 10 connections of one synapse
each between them. Its scale is "small", which the app shows as "Small
Microcircuit". The other configuration combines a 1% sample of the biophysical
neurons (520) with a 1% sample of the point neurons (1,789). The app shows it as
a "Microcircuit".

The card counts only the default population of the circuit, which is the
biophysical one, or the point one when there is no biophysical one. So it shows
twenty neurons for the first circuit, and 520 for the combined one. The nodes
table counts each population. obi-one makes a connectivity matrix only for a
circuit whose neurons connect, and both circuits have such connections.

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
2. Add the neuron sets the seed names
3. Choose the one it targets as the "Neuron set" to extract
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
3. Press "Show nodes table"
4. Open the populations menu

Expected:

- Each population type the seed names is there once
- A biophysical or point population the seed does not name is not there

Steps:

1. Choose each population the seed names in turn

Expected:

- The table holds as many nodes as the seed says for it
- Its Overview names the root circuit the seed says

Steps:

1. Open "Related artifacts"
2. Choose "Parent circuit"
3. Choose "Root circuit"

Expected:

- "Root circuit" lists the root circuit the seed names, and no other
- "Parent circuit" lists the parent circuit the seed names, and no other
