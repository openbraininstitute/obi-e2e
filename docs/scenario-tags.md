# Users, tags and deployments

Every test must declare who is signed in. You declare it at the top of the scenario:

```text
User: authenticated
```

The spec carries the matching constant, and Playwright uses it to select the test:

```ts
import { AUTHENTICATED } from '@fixtures/tags';

test('See the Morphology table', { tag: AUTHENTICATED }, async ({ page }) => {
```

`bun run casebook skeleton` writes the constant for you from the `User:` line.

## Users

| `User:`         | Constant        | Signed in as                                                      |
| --------------- | --------------- | ----------------------------------------------------------------- |
| `visitor`       | `VISITOR`       | nobody                                                            |
| `authenticated` | `AUTHENTICATED` | the primary user, inside the project created for this run         |
| `credits`       | `CREDITS`       | the same user, in a test that launches something the project pays |
| `onboarding`    | `ONBOARDING`    | the second user, who owns nothing yet                             |

**A test with no user never runs.** No Playwright project selects it, and nothing warns you. This is
why the checker treats a missing `User:` line as an error.

## Choose a user

Take the first line that applies:

1. A signed-out visitor can see the page: **visitor**.
2. The test covers sign-up, or the pages a new user meets: **onboarding**.
3. The test launches something the project pays for: **credits**.
4. Anything else: **authenticated**.

## Tags

Each constant is a list of tags. `CREDITS` is `['@private', '@credits']`.

| Tag           | Meaning                                                   |
| ------------- | --------------------------------------------------------- |
| `@public`     | run signed out                                            |
| `@private`    | run as the primary user                                   |
| `@onboarding` | run as the onboarding user                                |
| `@credits`    | the test spends credits, so it waits for a funded project |
| `@slow`       | the test is too long for the regular suite                |
| `@staging`    | run on staging **only**                                   |
| `@production` | run on production **only**                                |

[playwright.config.ts](../playwright.config.ts) turns these tags into Playwright projects. The
`private` project leaves out `@credits` tests and the `credits` project runs them. If the lab has no
credits, only those tests are skipped.

Specs do not write `@slow` by hand. It comes from `"slow": true` in a seed. See
[workflow-tests.md](workflow-tests.md).

## Deployments

**Every test runs on staging and production by default.** Add `@staging` or `@production` only when a
test cannot run on the other one.

A workflow test does not use these tags. Its seed lists the deployments that offer the workflow:

```jsonc
{ "activity": "build", "env": ["staging", "production"] }
```

An empty `env` means that the workflow runs nowhere yet.

## Run a subset

```bash
bun run test --grep @credits           # only the tests that spend credits
bun run test --grep-invert @credits    # everything else
bun run test scenarios/site            # one folder
E2E_ENV=production bun run test        # another deployment
```

## Common mistakes

| Mistake                                       | Result                                        |
| --------------------------------------------- | --------------------------------------------- |
| No `User:` line                               | the checker reports an error                  |
| A tag written without `@`                     | Playwright refuses to start                   |
| `@staging` added as a precaution              | the test no longer protects production        |
| `User: authenticated` on a test that launches | it runs before the credit check, and it fails |
