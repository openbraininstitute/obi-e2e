# Circuit extraction from nbS1

The "Circuit" workflow, under "Extract" on the Workflows page. It cuts a
sub-circuit out of the public circuit "nbS1". obi-one describes the form, and
the seed fills it in. Each configuration in the seed defines one neuron set and
chooses it as the target of the extraction.

"nbS1" is too large to extract from. The launch is priced, then refused when
obi-one estimates what the task needs. Nothing starts and nothing is charged,
because the app reserves credits only for a launch that the service accepts. The
notice ends with "Extract fewer neurons", whichever limit the extraction
exceeds.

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

## Generate an extraction campaign, and have its launch refused

For each: configuration in the seed

Precondition:

1. Inside my project, on the Workflows page

Steps:

1. Start the "Extract" workflow for "Circuit", from the public circuit the seed names
2. Add a "Single population (biophysical)" neuron set sampling the percentage the seed names
3. Choose that neuron set as the "Neuron set" to extract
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

- The service refuses the launch
- A notice says why, in the words the seed names
- The coordinate still reads "created"
