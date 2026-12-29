# OBI Assistant

The assistant panel of a project. It opens over the current page and takes a
question in plain English.

A question costs credits and needs the AI service to be up, so these tests only
check that the panel opens and is ready for a question.

User: authenticated

## Open the assistant panel

Precondition:

1. Inside my project

Steps:

1. Open the assistant

Expected:

- The panel is headed "OBI Assistant"
- There is a box to type a question into
- The box invites the user to say what they would like to do
- There is a way to send the question

## The panel suggests questions to start from

After: Open the assistant panel

Steps:

1. Look at what the panel offers

Expected:

- At least one question is suggested
- Every suggestion has text
- Past chats can be reached through "History"
- A new chat can be started through "New Chat"

## Close the assistant panel

After: Open the assistant panel

Steps:

1. Click "Close"

Expected:

- The panel closes at once, without a question: a reply that is still coming in keeps coming
  (core-web-app #2270)
- The box to type a question into is gone
- The page underneath is still showing
