# Casebook: how to write a test

A test starts as a short text file called `scenario.md`. You write in plain English what the user
does and what should happen. An AI agent turns it into an automatic test. You do not need to know
programming, or how the page is built.

## An example

```markdown
# Morphology listing

User: authenticated

## The close button keeps my search

Precondition:

1. On the "Morphology" listing

Steps:

1. Search for "Sst-IRES"
2. Note the result count
3. Open the first result
4. Click "Close"

Expected:

- The search box still contains "Sst-IRES"
- The result count is the same as noted
```

- `# ` starts the title. There is one per file, on the first line. It says what the file covers.
- `## ` starts a case. Each case is one test. Name it with a sentence that says what it checks: "The
  close button keeps my search", not "Test close button".

## The sections of a case

A case has up to three kinds of section. Write the heading of a section alone on its line, with the
colon.

| Section         | What to write                        | How to write it |
| --------------- | ------------------------------------ | --------------- |
| `Precondition:` | What is already true before we start | Numbered lines  |
| `Steps:`        | What the user does, in order         | Numbered lines  |
| `Expected:`     | What must be true after the steps    | Dashed lines    |

- Every case needs `Expected:`, because a test must check something. The others are optional.
- You can repeat `Steps:` and `Expected:` in one case: do something, check it, do more, check again.
- The heading decides what a line means. Under `Steps:`, a line with a dash is still a step. The
  checker only suggests the better mark.
- To continue a long line on the next line, start the next line with two spaces.
- You can add plain text under the title or under the name of a case, before the first section.

## Who runs it: `User:`

Every file needs one `User:` line under the title. A case can have its own `User:` line, which
replaces the one of the file.

| Write           | Who it is                                          |
| --------------- | -------------------------------------------------- |
| `visitor`       | Not signed in                                      |
| `authenticated` | Signed in, inside the project made for the tests   |
| `credits`       | Signed in, and launches a build or a simulation    |
| `onboarding`    | A new user who owns nothing yet, or just signed up |

Use only these four words. A test with a wrong `User:` never runs, so the checker reports an error.

## Three good habits

**Put exact words from the screen in quotes.** `Click "Close"` means: click the thing that says
Close. `Open the first result` has no quotes, because there are no exact words to find.

**Say what you compare with.** "The same as before" is not clear: before what? Write a step
`Note the result count`. Then write `The result count is the same as noted` under `Expected:`.

**Write one thing per line.** Each line under `Expected:` becomes a check in the test. Write two
unrelated things on two lines.

## Optional lines

Most files need none of these. Put them under the title or under the name of a case.

| Line                                  | What it does                                                          | Where        |
| ------------------------------------- | --------------------------------------------------------------------- | ------------ |
| `Seed: seed.json`                     | Names the file with the values for a form (see below)                 | File or case |
| `Page: /some/path`                    | Says where to start looking. It is a hint, not a check. A URL is fine | File or case |
| `Only on: staging`                    | Runs only on `staging`, or only on `production`. Without it: both     | File or case |
| `After: <case name>`                  | This case continues from that case                                    | Case only    |
| `For each: configuration in the seed` | Runs the case once for each configuration in the seed                 | Case only    |

`After:` must name a case that is **above** it in the same file. Copy the name exactly.

### The seed file

A seed is a JSON file with the values that fill in a form. Keep it beside the scenario, with the
name `seed.json`, and write `Seed: seed.json`.

If two scenarios really share one file, write its path from the top folder of the repository, with a
`/` in it: `Seed: shared/big.json`.

## Folders

One folder with a `scenario.md` is one scenario:

```text
scenarios/workflows/build-synaptome/
  scenario.md              the cases
  seed.json                the values for the form
  build-synaptome.spec.ts  the tests, named after the folder
```

When a scenario gets long, split it into several folders, one per group of cases. Each folder has
its own `scenario.md`, seed and tests:

```text
scenarios/workflows/build-synaptome/
  campaign/
    scenario.md
    seed.json
    campaign.spec.ts
  viewer/
    scenario.md
    seed.json
    viewer.spec.ts
```

## Check your file

Run the checker before you commit:

```bash
bun run casebook                                          # every scenario
bun run casebook scenarios/workflows                      # one group of scenarios
bun run casebook scenarios/workflows/simulate-ion-channel # one scenario
bun run casebook scenarios/site/home/scenario.md          # one file
```

It finds every `scenario.md` in a folder, at any depth. A path that does not exist is an error.

**Errors** must be fixed. Without the fix, the test would not run or would not check the right
thing:

- `User:` is missing or is not in the table.
- A case has no `Expected:`.
- A line is in the wrong place: a step outside a section, plain text or a code block inside a
  section, or a heading that starts with `###`.
- `After:` names a case that does not exist, is below, or is the same case.
- `Seed:` names a file that does not exist.
- `Page:` contains an id from your own lab. Each test run uses its own lab and project, so a copied
  id is always wrong.

**Warnings** are advice and never block you. Examples: a dash where a number is better, `xxxxx` left
in the text, "before" with nothing noted, a launch step without `User: credits`, an id in quotes, or
more than ten steps.

One warning matters more: a line with a misspelled name, such as `Seeds:` under the title, is
ignored.

## Old files

The checker skips a file that still has a `gherkin` block. Convert the file when you next change it.

## For engineers

The code is in `validator/`. It runs on Bun and reads specs with `oxc-parser`, a dev dependency.

```bash
bun run casebook --json                                            # output for tools
bun run casebook --github                                          # annotations on the pull request
bun run casebook --no-seeds                                        # do not check that seed files exist
bun run casebook skeleton scenarios/workflows/build-synaptome      # create or extend the spec
bun run casebook run scenarios/workflows/build-synaptome           # run its spec with Playwright
bun run casebook run scenarios/workflows/build-synaptome --headed  # other flags go to Playwright
```

### From a scenario to a spec

`skeleton` writes the structure of the spec, with the text of each case as comments:

```ts
import { CREDITS } from '@fixtures/tags';
import { test } from '@fixtures/test';

test.describe('Synaptome build', () => {
  test.fixme('The form will not launch until it is complete', { tag: CREDITS }, async () => {
    // Precondition: Inside my project, on the Workflows page
    // Step: Start the "Build" workflow for "Synaptome"
    // Step: Choose the ME-model the seed names
    // Expect: "Generate build(s)" is disabled
  });
});
```

- The spec has the name of its folder: `build-synaptome/` gets `build-synaptome.spec.ts`.
- There is one `test.describe` per file, with the title of the file.
- There is one test per case, **with exactly the same title**. The title is the only link between a
  test and its case, so keep them equal.
- `After:` becomes a comment.
- `For each:` becomes a loop over the `seed.json` beside the spec:

```ts
  for (const configuration of loadSeed(import.meta.dir).cases) {
    test.fixme(`Generate a build campaign: ${configuration.name}`, { tag: CREDITS }, async () => {
```

Run `skeleton` again after you change the scenario. It adds a `test.fixme` for each new case, and
reports `? test with no case` for a test whose title matches no case, because one of them was
renamed or removed. It does not change existing tests.

A `test.fixme` does not run and does not fail. The checker therefore warns `stubs-unfilled` while a
spec still has one.

`/e2e-generate` turns these stubs into tests. `/e2e-heal` uses the same command to find what
changed. Both prompts are in `prompts/`.
