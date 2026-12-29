# What the listing remembers

The data table remembers how the user left it. Filters, sorting, the page number
and the search text are kept for the tab. The column layout is kept permanently.

The two ways back from a details page differ by design. The close button
restores the listing as it was, and the breadcrumb opens it fresh.

User: authenticated

## The close button brings the listing back as it was

Precondition:

1. On the "Morphology" listing

Steps:

1. Search for "Sst-IRES", and note how many results it leaves
2. Open one result, and go through to its details page
3. Close the details page

Expected:

- The search box still reads "Sst-IRES"
- The number of results is the same as noted

## The breadcrumb starts the listing fresh

Precondition:

1. On the "Morphology" listing

Steps:

1. Search for "Sst-IRES"
2. Open one result, and go through to its details page
3. Go back through the breadcrumb

Expected:

- The search box is empty
- Every result is showing again

## Leaving the section keeps the listing as it was

Precondition:

1. On the "Morphology" listing

Steps:

1. Search for "Sst-IRES", and note how many results it leaves
2. Go to Workflows and come back

Expected:

- The search box still reads "Sst-IRES"
- The number of results is the same as noted

## The column layout outlives a fresh start

Precondition:

1. On the "Morphology" listing

Steps:

1. Turn off the "Contributors" column
2. Open one result, and go through to its details page
3. Go back through the breadcrumb

Expected:

- The search box is empty
- The "Contributors" column is still off
