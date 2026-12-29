# /e2e-generate — write the tests for a scenario

Usage: `/e2e-generate scenarios/<section>/<name> ["<case title>"]`

The scenario is the contract. The test must check exactly what the scenario says.

## 1. Check the scenario and create the skeleton

```bash
bun run casebook scenarios/<section>/<name>
bun run casebook skeleton scenarios/<section>/<name>
```

If the first command reports an error, stop. The author must fix the scenario. Do not guess what they
meant.

The second command creates `<name>.spec.ts` beside the scenario, or adds the missing tests to it:

- one `test.describe` with the title of the file
- one test per case, **with exactly the title of the case**
- a `test.fixme` for each case that has no test yet, with its English text as comments, including
  `After:`
- for a case with `For each:`, a loop over `loadSeed(import.meta.dir).cases`, with one test per
  configuration

It does not change existing tests.

If you received a case title, work on that test only. Otherwise, work on every `test.fixme` in the
file.

**Never rename a test.** Only the title links a test to its case.

## 2. Read before you write

Read the scenario:

- `User:` selects the tag. The skeleton already contains it.
- `Seed:` names the `seed.json` that `loadSeed` reads and `ScanConfigDriver` types into the form.
- `After:` names the case whose steps run first.
- `For each:` means one test per entry in the seed's `cases[]`. Each case selects its own entity, so
  pass `configuration.selection` to `chooseEntities`, not `fixture.selection`.
- `Page:` says where to start looking. It is not a check.

Read what already exists, so that you do not write it again:

- `fixtures/` root: `test.ts` (the `test` object, with `workspace`), `tags.ts`, `viewport.ts`,
  `routes.ts`, `entity-types.ts`, `data-types.ts`, `interactions.ts`.
- `fixtures/steps/`: actions on a page (`choose-species.ts`, `listing-columns.ts`, `workflows.ts`,
  `campaign.ts`, `credits.ts`, `feature-flags.ts`).
- `fixtures/checks/`: shared assertions (`filter.ts`, `pagination.ts`, `campaign-output.ts`).
- `fixtures/scan-config/`: the workflow form editor.
- `fixtures/run/`: used by the test harness. Specs do not call it.
- `locators/`: shared locators (`listing.ts`, `data.ts`, `data-view.ts`, `scan-config.ts`,
  `viewer.ts`, `workflows.ts`, `atlas.ts`, `column-filter.ts`), built on `helpers.ts`. A locator that
  only this scenario needs goes in its own `locators.ts`. Move it to `locators/` when a second
  scenario needs it.
- The other specs in the same section. Follow their structure.
- `CLAUDE.md`: the rules for every spec.

## 3. Open the real application

Do every step of the case in the real app with the Playwright CLI. `CLAUDE.md` → _Browsing the app_
explains how to sign in, and the `playwright-cli` skill lists the commands.

**Never write a locator from the English text alone.** Quoted words are what the screen shows. Find
them there first.

```bash
bun run auth && source .env.staging
playwright-cli -s=obi open
playwright-cli -s=obi state-load .e2e-runs/live/auth/primary.json
playwright-cli -s=obi goto "$E2E_BASE_URL/app/virtual-lab"
```

For each step:

1. Run `find "<the quoted words>"` to get the element.
2. Run `click`, `fill` or `select` on its ref.
3. Run `find` again for what the `Expected` line names.

Take a full `snapshot` only when `find` is not enough. If an element is missing, `console` and
`requests` show whether the locator or the backend is the problem. Report a product bug. Do not work
around it.

Use test ids first. The snapshot does not show them, so read them from the page:

```bash
playwright-cli -s=obi --raw eval "JSON.stringify([...document.querySelectorAll('[data-testid]')].map(e=>e.getAttribute('data-testid')))"
playwright-cli -s=obi --raw eval "el => el.getAttribute('data-testid')" e41
```

If a test id is missing, add it to `core-web-app` on the branch under test, protect it with a unit
test there, and mention it in your report. Use `getByRole`, `getByLabel` or `getByText` only when
nothing else identifies the element, and explain why in a comment. `--raw generate-locator <ref>`
writes that fallback for you. Never use CSS classes. `first()` and `nth()` need a comment.

When the spec is written, close the session: `playwright-cli -s=obi close`.

## 4. Write the test

Replace each comment in the skeleton with code, in order.

- **Precondition**: the state in which the test starts. If all cases in the file share it, put it in
  `beforeEach`. Otherwise put it at the top of the test. For `After: X`, run the steps of X first: put
  them in a helper that both tests call (see `openEditor` in `build-synaptome.spec.ts`), and do not
  repeat the assertions of X.
- **Steps**: one action per line, in one or two lines of code.
- **Expected**: at least one assertion per line, in the same order. Assert exactly: check the number
  of items as well as their contents, so that an added or removed item fails the test. Assert quoted
  words exactly as written. "Note the X" becomes a `const`, and "as noted" compares with it.
- **For each**: `for (const configuration of fixture.cases)` around a test titled
  `` `${case title}: ${configuration.name}` ``.

Then change `test.fixme` to `test`. If you must leave a `fixme`, give the reason in your report.

Rules for every spec:

- Import `test` and `expect` from `@fixtures/test`, and tags from `@fixtures/tags`.
- Import by alias, never with `../`.
- Never use `waitForTimeout`. Web-first assertions already retry.
- Each test is independent and leaves nothing behind outside the QA lab.
- If a deployment does not have a feature, use `test.skip` with the reason. Wait for the page to
  finish rendering before you decide that an element is missing.

If a step cannot be done as written, say so. Do not invent a step, and do not weaken an expectation to
make the test pass.

## 5. Finish

```bash
bun run casebook run scenarios/<section>/<name>   # until it passes twice
bun run check
```

Report:

- each case and its test
- each `Expected` line and its assertion
- each test id you added to `core-web-app`
- each test left as `fixme`, with the reason
