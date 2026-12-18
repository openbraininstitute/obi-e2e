# Circuit extraction from nbS1-O1-sSub-post-dim2-nCN-HEX0-L6-01

The "Circuit" workflow, under "Extract" on the Workflows page. It cuts a
sub-circuit out of the public circuit "nbS1-O1-sSub-post-dim2-nCN-HEX0-L6-01".
obi-one describes the form, and the seed fills it in: one configuration per
extraction target, each an ID-based neuron set that the extraction then targets.
The target has to be chosen: left alone, the form extracts all biophysical
neurons.

The seed names the circuit, the target, the cost the launch is estimated at, and
what the finished extraction registers. A circuit of two neurons is of scale
"pair", and the app reads that as "Pair neuron". obi-one makes a connectivity
matrix for every circuit of more than one neuron.

The seed extracts the pair four times, with "Include virtual populations" and
"Create external population" each on or off; both are on by default. The parent
holds the biophysical population "S1nonbarrel_neurons", the virtual populations
"VPM" and "POm" that feed it, and "external_S1nonbarrel_neurons". That last one
is virtual too, but it holds neurons that were biophysical in the circuit it was
extracted from. "Include virtual populations" keeps "VPM" and "POm" and never
the external one; "Create external population" turns the neurons outside the
pair that target it into a new "external_S1nonbarrel_neurons". All three are of
type virtual, so the seed names the populations each extraction keeps. With
neither option, the pair keeps its own population alone, and the viewer draws no
populations menu for a circuit of one.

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
2. Add a "By ID (biophysical)" neuron set holding the IDs the seed names
3. Choose it as the "Neuron set" to extract
4. Set "Include virtual populations" as the seed says
5. Set "Create external population" as the seed says
6. Fill in the campaign name and description from the seed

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
- It lists one node file per population the seed names, each named after it, and no other

Steps:

1. Close the download panel
2. Press "View details" on the circuit's card
3. Open the populations menu where there is one: the nodes table is open in its pane under the 3D view

Expected:

- The menu lists exactly the populations the seed names
- Where the seed names one population, there is no menu, and the table holds as many nodes as the card counts neurons
- Its Overview names the root circuit the seed says

Steps:

1. Open "Related artifacts"
2. Choose "Parent circuit"
3. Choose "Root circuit"

Expected:

- "Root circuit" lists the root circuit the seed names, and no other
- "Parent circuit" lists the parent circuit the seed names, and no other
