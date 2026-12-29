# Working in this repository

End-to-end tests for the OBI web app. Bun 1.5, Playwright 1.66, oxlint and oxfmt.

The tests run under Bun, so test code can use Bun APIs. Always run them through the package
scripts. The scripts call `bun --bun playwright`; `--bun` is required, because the Playwright
command otherwise starts its workers under Node, where the `Bun` global does not exist. For the
same reason, never use `bunx playwright`.

## Before you finish

```bash
bun run check   # oxfmt --check, oxlint, tsc --noEmit, unit tests
bun run test    # or a single spec while you work on it
```

## Conventions

### Imports

- Import `test` and `expect` from `@fixtures/test`, never from `@playwright/test`.
- Import by alias (`@/`, `@fixtures/`, `@locators/`, `@api/`), never `../../..`.
- Import tags from `@fixtures/tags` and entity types from `@fixtures/entity-types`. Derive listing
  slugs from entity types with `kebabCase`.

### Locators

- Use `getByTestId` first. If the test id is missing, add it to core-web-app. If a component cannot
  carry a test id, use a data attribute.
- Until the new test id is deployed, add a fallback with `.or()`: `getByRole`, `getByLabel` or
  `getByText`. Staging runs an older build than the preview, so a locator with only the new test id
  fails there.
- Both halves of an `.or()` must match the same element. If the fallback matches an ancestor of the
  marked element, both match and Playwright reports a strict mode violation.
- Never use CSS classes. `first()` and `nth()` need a comment that explains why.
- Put locators in the scenario's own `locators.ts`. Move one to the root `locators/` folder only
  when a second scenario needs it.
- Put assertions in the spec, never in a locator module.

### Tests

- Never use `waitForTimeout`. Web-first assertions already retry.
- For the first click after a page load, use `clickUntil(target, shows)` from
  `@fixtures/interactions`. A click before React hydrates the page does nothing and raises no error.
  This happens on every staging run.
- Each test is independent and leaves no data behind outside the QA lab.

### Tags

Each test declares who runs it with a tag from `@fixtures/tags`:

| Constant        | Tags                | Runs as                                                                 |
| --------------- | ------------------- | ----------------------------------------------------------------------- |
| `VISITOR`       | `@public`           | nobody, signed out                                                      |
| `AUTHENTICATED` | `@private`          | the primary user, inside the project created for this run               |
| `CREDITS`       | `@private @credits` | the same user, in a test that launches something the project pays for   |
| `ONBOARDING`    | `@onboarding`       | the second user: signs up, creates labs and projects, then deletes them |

Every test runs against staging and production. Add `@staging` or `@production` only when a test
cannot run on the other one. A scan-config workflow lists its deployments in the `env` list of its
seed, never with a tag.

### Films

- A film is `video-recording.ts`. `/e2e-film` (`prompts/e2e-film.md`) writes it from the storyboard,
  `video-recording.md`. `/e2e-from-video` (`prompts/e2e-from-video.md`) writes both files from a
  screen recording.
- A film has one test, with one `test.step` per scene. The top of the file sets how it is recorded:
  `test.use(film({ pace }))`.
- Films run only in the `video` project: `bun run test:video <scenario folder>`.
- Import a step that the spec also uses from `fixtures/steps`. Put a step that only films use in
  `fixtures/recording`. Specs cannot import from there; oxlint refuses it.
- A spec and a film never share a file.

### Branches

- `main` runs on the preview. `release` runs on staging and production.
- Open every PR against `main`, never against `release`. This includes a fix for a test that fails
  only on staging or production.
- `release` changes only through the `main` → `release` PR. CI opens it at each web-app release, and
  a person merges it. See "Two branches" in `.github/workflows/README.md`.
- Before you fix a staging or production failure, check that `main` does not already have the fix.

## Browsing the app

Use the **Playwright CLI**, never the Playwright MCP server, which this repository no longer has.
The CLI is headless, keeps one browser open across commands, and returns only the snapshot you ask
for.

The `playwright-cli` skill is the reference. `make install` writes it to `.claude/skills/` and to
`.agents/skills/` for other agents. If the global `playwright-cli` command is missing, use
`bunx --bun playwright cli <command>`. Never leave out `--bun`: the command then runs under Node.

Sign in, and use a named session so that you do not affect another agent's browser:

```bash
bun run auth                     # writes .e2e-runs/live/auth/{primary,onboarding}.json
source .env.staging              # or .env.production, for E2E_BASE_URL
playwright-cli -s=obi open
playwright-cli -s=obi state-load .e2e-runs/live/auth/primary.json
playwright-cli -s=obi goto "$E2E_BASE_URL/app/virtual-lab"
```

An access token lasts 60 minutes. If the app redirects to `/app/log-in`, the saved session has
expired: run `bun run auth` again. Do not sign in through the browser. When you finish, run
`playwright-cli -s=obi close`.

On the page:

```bash
playwright-cli -s=obi find "Add to library"       # search the snapshot instead of printing it all
playwright-cli -s=obi --raw eval "JSON.stringify([...document.querySelectorAll('[data-testid]')].map(e=>e.getAttribute('data-testid')))"
playwright-cli -s=obi --raw eval "el => el.getAttribute('data-testid')" e41
playwright-cli -s=obi --raw generate-locator e41  # the locator, as a spec would write it
playwright-cli -s=obi click e41
playwright-cli -s=obi console                     # errors behind a blank page
playwright-cli -s=obi requests                    # failed requests behind a tab that does not load
```

The snapshot does not show test ids. Use the `eval` commands above to check that a test id exists
before you write `getByTestId`.

## Generating and healing tests

Follow `prompts/e2e-generate.md` and `prompts/e2e-heal.md`. Always open the real application with
the Playwright CLI before you write a locator.

**Never change an expected result to make a run pass.** A wrong result is a product bug. Report it.
