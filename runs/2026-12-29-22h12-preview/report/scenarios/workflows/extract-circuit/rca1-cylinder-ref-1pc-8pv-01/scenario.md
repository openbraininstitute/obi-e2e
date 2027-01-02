# Circuit extraction from rCA1-CYLINDER-REF-1PC-8PV-01

The "Circuit" workflow, under "Extract" on the Workflows page. It cuts a
sub-circuit out of the public circuit "rCA1-CYLINDER-REF-1PC-8PV-01". obi-one
describes the form, and the seed fills it in. Each configuration in the seed
defines one neuron set, picked by neuron property, and chooses it as the target
of the extraction. Without a chosen target, the form extracts all biophysical
neurons.

The seed names the circuit, the target, the estimated launch cost, and what the
finished extraction registers. The parent holds nine neurons, one excitatory
pyramidal cell and eight inhibitory interneurons, and the extraction keeps those
eight. The scale of the new circuit is "small", which the app shows as "Small
Microcircuit".

The seed scans the sample percentage of the neuron set, at 50% and at 100%, so
the campaign has two coordinates, in that order. Each coordinate registers its
own circuit, the first with four inhibitory neurons and the second with all
eight. obi-one ends the name of each circuit with the index of its coordinate,
"-0" and "-1". The cost dialog prices both together. obi-one makes a
connectivity matrix for every circuit of more than one neuron.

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
2. Add a "By neuron property (biophysical)" neuron set filtering on the property values the seed names, sampled at each percentage it names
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

- The first coordinate leaves "created"
- Each coordinate reaches "done"
- Each one's inputs are exactly the ones the seed names for it
- Each one's outputs are exactly the ones the seed names for it
- The task log reads "Task execution completed."
- The card of the circuit each one registered reads as the seed says

Steps:

1. For each coordinate in turn, select it
2. Select its circuit
3. Press the download button on the circuit's card

Expected:

- The download panel offers "Download full circuit", with the compressed circuit's size
- It lists "connectivity_matrix.h5" under the connectivity matrices

Steps:

1. Close the download panel
2. Open "View details" on the circuit's card in a new tab
3. Press "Show nodes table" there

Expected:

- The table holds as many neurons as the card counts, and each one holds a value the seed's filter names, in that property's column
- Its Overview names the root circuit the seed says

Steps:

1. Open "Related artifacts"
2. Choose "Parent circuit"
3. Choose "Root circuit"

Expected:

- "Root circuit" lists the root circuit the seed names, and no other
- "Parent circuit" lists the parent circuit the seed names, and no other
