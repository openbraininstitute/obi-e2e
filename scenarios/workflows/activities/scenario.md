# Workflow activities

The list of what a project has launched. One table holds the activities of every
category and type, and its columns filter it (core-web-app #2248).

If the project has launched nothing, the table is empty, and the cases that need
an entry skip.

User: authenticated

## The list can be searched and filtered

Precondition:

1. Inside my project, on the Workflows page

Steps:

1. Look at the list of activities

Expected:

- The "Category" column has a filter
- The "Type" column has a filter
- There is a box to search activities by name
- There is a way to filter the columns

## The category filter offers all five categories

Precondition:

1. On the Workflows page

Steps:

1. Open the filter of the "Category" column

Expected:

- "Build" is offered
- "Simulate" is offered
- "Extract" is offered
- "Process data" is offered
- "Optimize" is offered
- Nothing else is offered: "Validate" sits behind the `emodel-validation`
  feature flag, off by default (core-web-app #2034)

## The type filter offers the types that were launched

Precondition:

1. On the Workflows page, with an activity listed

Steps:

1. Open the filter of the "Type" column

Expected:

- The type of the first activity is offered, after its category, such as
  "Simulate · Single neuron"

## Choosing a category lists only its activities

Precondition:

1. On the Workflows page

Steps:

1. Open the filter of the "Category" column
2. Choose "Simulate"

Expected:

- Every activity listed has the category "Simulate"
- The filter shows that "Simulate" is chosen

## An activity offers what can be done with it

Precondition:

1. On the Workflows page, with an activity listed

Steps:

1. Select the first activity

Expected:

- Something can be done with it under "Actions"
