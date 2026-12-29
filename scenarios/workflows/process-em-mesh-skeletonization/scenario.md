# EM mesh skeletonization

The EM mesh skeletonization workflow, under Process data on the Workflows page.
obi-one describes the form, and the seed fills it in. The mesh is picked in the
browse table, so it is already chosen when the form opens. The seed sets only
the campaign details, the voxel size and the spine option.

The mesh is public, so the browse step opens the "Public" tab and ticks its row.

The voxel size is in micrometres. The seed sets it instead of using the default
of obi-one. The spines are removed from the skeleton, so the morphology holds
only the neuron.

One mesh at this resolution takes about 18 minutes on staging with Ultraliser
3.0.6. The test follows the run to the end and reads the morphology it
registered. It expects the run within 30 minutes. The case stays in the regular
job, because obi-one prices it by the surface area of the mesh, about 1,400
credits, and the shared budget of the slow job cannot cover that.

The `env` list in the seed says which deployments run this workflow.

Launching prices the reconstruction first: the estimate is shown and has to be
confirmed before anything starts.

User: credits
Seed: seed.json

## The form will not launch until it is complete

Precondition:

1. Inside my project, on the Workflows page

Steps:

1. Start the "Process data" workflow for "EM mesh skeletonization"
2. Choose the mesh the seed names

Expected:

- "Generate skeletonization(s)" is disabled, or asks for the campaign's name and description and waits for both

## Generate a skeletonization campaign and launch it

For each: configuration in the seed

Precondition:

1. The EM mesh skeletonization form is open, with the mesh the seed names chosen

Steps:

1. Fill the form from the configuration in the seed

Expected:

- The button reads "Generate skeletonization(s)"
- The button is enabled

Steps:

1. Press "Generate skeletonization(s)", and confirm the campaign's name and description when asked

Expected:

- The skeletonizations tab opens by itself
- There are as many coordinates as the seed says
- The first coordinate reads "created"
- Its inputs are exactly: "OBI-ONE Config"
- It has produced no outputs yet
- The launch button reads "Launch skeletonizations"

Steps:

1. Go back to the configuration tab

Expected:

- The button now reads "New skeletonization campaign"

Steps:

1. Open the skeletonizations tab again
2. Press "Launch skeletonizations"

Expected:

- An estimated cost breakdown is shown, with a "Confirm" to press

Steps:

1. Press "Confirm"

Expected:

- The coordinate leaves "created"
- The coordinate reaches "done"
- Its inputs are exactly: "Launch Config" and "OBI-ONE Config"
- Its outputs are exactly: "Task Log" and "Skeletonized morphology"

Steps:

1. Open "Task Log"

Expected:

- The log reads "Task execution completed."
- No entity card sits beside the log

Steps:

1. Open the skeletonized morphology the run produced

Expected:

- It is drawn in 3D, with "Spines" and "EM mesh" in the key (core-web-app #2203)
- A table measures its arbors, with a row for "All arbors"
