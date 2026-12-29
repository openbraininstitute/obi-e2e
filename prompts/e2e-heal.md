# /e2e-heal — bring a test back in line with its scenario

Usage: `/e2e-heal scenarios/<section>/<name>`

## The rule

You may change **how** a test finds things. You may never change **what** it expects. Only an updated
`scenario.md` changes an expected result. If the app no longer does what the scenario says, that is a
product bug: report it and stop.

## 1. Find what changed

```bash
bun run casebook scenarios/<section>/<name>
bun run casebook skeleton scenarios/<section>/<name>
```

The second command prints, for each spec:

- `+ <title>`: a **new case** with no test. It is now a `test.fixme` with its English text as
  comments. Write it by following `prompts/e2e-generate.md`.
- `? test with no case: <title>`: a test whose title matches no case. Find what happened to the case.
  If it was renamed, rename the test to match exactly. If it was removed, delete the test. Say which
  one you did.

Only the title links a test to its case. Keep both equal.

## 2. Compare every test with its case

Read the `Steps` and `Expected` of each case against the test, from top to bottom.

| Difference                           | Action                                                        |
| ------------------------------------ | ------------------------------------------------------------- |
| an `Expected` line with no assertion | add the assertion                                             |
| a changed `Expected` line            | change the assertion to match                                 |
| an assertion with no `Expected` line | delete it, or add the line to the scenario if it was intended |
| a changed step                       | change the action                                             |

Change only the parts that differ.

## 3. Run the test and read the failure

```bash
bun run casebook run scenarios/<section>/<name>
```

Read the error and its `Call log`, then the trace (`bun run report`, or
`playwright show-trace <trace.zip>`). The CI trace is light: network, console and the page as text,
without pictures. `error-context.md` shows the page at the moment of the failure.

Then open the real application with the Playwright CLI (`CLAUDE.md` → _Browsing the app_) and find
the element as it is now:

```bash
bun run auth && source .env.staging
playwright-cli -s=obi open
playwright-cli -s=obi state-load .e2e-runs/live/auth/primary.json
playwright-cli -s=obi goto "$E2E_BASE_URL/<the page the test was on>"
playwright-cli -s=obi find "<what the locator was looking for>"
playwright-cli -s=obi console   # also `requests`, before you blame the locator
```

Classify the failure:

- **Locator drift.** The element was renamed or moved. Update the locator. If the element has no test
  id, add one to `core-web-app` instead of following the new label.
- **Timing.** The element appears late, or the test acted before the page was hydrated. Wait for the
  element itself and never add a sleep. A sign of missing hydration: the click passes, but what it
  opens never appears. Fix it with `clickUntil(target, shows)` from `@fixtures/interactions`. If the
  test cannot recover from a state, make it fail on the event that causes that state, such as a
  refused request or a reload, and not on a timeout.
- **Deploy during the run.** `page-problems.txt` shows `ChunkLoadError` and "the bundle changed under
  the page". The app was redeployed during the test. There is nothing to fix. Run it again.
- **Flow change.** The app has a new step or dialog. Update the test, and say that `scenario.md` needs
  the same change.
- **Not in this deployment.** The feature is behind a flag, or newer than the deployed build. Skip the
  test and give the reason.
- **Wrong result.** Stop. Report a bug with the evidence.

## 4. Finish

1. Close the browser: `playwright-cli -s=obi close`.
2. Run the test three times. It must pass every time.
3. Run `bun run check`.

Report what you changed and why, how you classified each failure, and which scenario line or test id
needs an update.
