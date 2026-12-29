# Circuit details

Opening one Circuit from its listing, under the models section.

Clicking a row opens a small panel beside the listing. The panel links to the
full page, which shows the whole record.

User: authenticated

## Open one Circuit beside the listing

Precondition:

1. On the Circuit listing

Steps:

1. Click a result

Expected:

- Its name is showing
- These properties are showing:
  "species", "brain_region", "scale"
  "number_neurons", "number_synapses"
  "number_connections", "build_category", "creation_date"
  "license", "lifecycle_status"
- It offers a download
- It offers a way through to its full details

## Open the full Circuit page

Precondition:

1. One Circuit is open beside the listing

Steps:

1. Choose to see its details

Expected:

- The Circuit's own page is showing
- The circuit is drawn in the interactive viewer, at any scale
- These parts of the page are showing:
  "metadata-grid", "subject-details"
- The action menu offers Copy ID and Download. The "Start workflow" box above it
  offers Simulate circuit, Recording array and Extract circuit. Nothing else.
