# Scenarios

A scenario is one folder. It holds the description in English and the test that implements it.

```text
scenarios/
  site/                       public pages, outside a lab
    home/
      scenario.md             the scenario in English
      locators.ts             locators that only this scenario uses
      home.spec.ts            the test
  data/                       the Data section
    cell-morphology/
      browse/                 the listing
      view/                   the page of one entity
  virtual-labs/               labs, credits, notebooks and the assistant
  workflows/                  the Workflows section
    build-synaptome/
      scenario.md
      seed.json               the form values the test fills in
      build-synaptome.spec.ts
```

Folders share nothing, so you can read, move or delete one on its own. Move a locator to the
top-level `locators/` folder only when a second scenario needs it.

A workflow scenario also has a `seed.json` beside it. See
[docs/workflow-tests.md](../docs/workflow-tests.md).

## Write the scenario

Describe what a **user** does and sees, never how the code works.

A file has a title, a `User:` line, and one `##` heading per test:

```markdown
# What the listing remembers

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
```

| Part           | Holds                         | Required |
| -------------- | ----------------------------- | -------- |
| `Precondition` | where the user starts         | no       |
| `Steps`        | what the user does, in order  | no       |
| `Expected`     | what the user sees afterwards | yes      |

Rules:

- Quote the exact words on screen: `Click "Close"`.
- Each case checks one thing, in ten steps or fewer.
- Change an `Expected` line only when the product changes, never to make a failing run pass.
- The test title must match the `##` heading **exactly**. Nothing else links a case to its test.

You can add these lines under the title. `After:` and `For each:` go under a case only.

| Line        | Meaning                                                          |
| ----------- | ---------------------------------------------------------------- |
| `Page:`     | where to start looking, for example `/`                          |
| `Seed:`     | the file that fills the form, for example `seed.json`            |
| `Only on:`  | `staging` or `production`, when the test cannot run on the other |
| `After:`    | the case that this one continues from                            |
| `For each:` | one test per configuration in the seed                           |

Check your file before you commit it:

```bash
bun run casebook scenarios
```

The full format is in [tools/casebook/README.md](../tools/casebook/README.md).

## Choose the user

The `User:` line in the scenario and the tag in the spec both say who is signed in. They must agree:

```ts
import { AUTHENTICATED } from '@fixtures/tags';

test('opens the Simulate workflows', { tag: AUTHENTICATED }, async ({ page }) => {
  // ...
});
```

**A test with no tag never runs, and nothing warns you.** This is why the checker treats a missing
`User:` line as an error. The users, their tags, and how to choose one are in
[docs/scenario-tags.md](../docs/scenario-tags.md).

## Skip what a deployment does not have

Every test runs on staging **and** production. A workflow can still be missing from one of them: it
is behind a feature flag, or newer than the deployed build. The test then skips and gives the
reason, which appears in the report.

A workflow scenario can skip in two places:

```ts
// the whole file, when the seed says this deployment does not offer the workflow
test.skip(!runsOnThisDeployment(fixture), notDeployedHere(fixture));

// one test, when the project has no entity to start from
const missing = await chooseEntities(page, configuration.selection);
test.skip(missing !== null, missing ?? '');
```

Never skip a test to hide a real failure.

## Species in listings

The species picker filters every listing. The app saves the choice per **user**, and all signed-in
tests share one user. Without care, a species chosen by one test would give another test
"0 results".

`routes.dataEntity` prevents this: it asks for all species in the URL, which overrides the saved
choice. A scenario that opens a listing needs to do nothing. A scenario that tests the species
picker must say so and choose a species, as `species-and-regions` does.
