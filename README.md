# obi-e2e

End-to-end tests for the OBI web app.

Scientists and product owners describe what should happen, in plain English, in a `scenario.md`
file. An AI agent turns each file into a Playwright test. A developer reviews the test like any
other code.

The tests run on Bun 1.5 and Playwright 1.66.

## Setup

You need git. On a Mac, you also need the Xcode command line tools, which provide git and make.

1. Clone the repository and install everything:

   ```bash
   git clone git@github.com:openbraininstitute/obi-e2e && cd obi-e2e
   make setup
   ```

2. Fill in the QA user and `LAB_ID` in `.env.staging.local`. Ask the team for the values.

3. Sign in and run your first tests:

   ```bash
   make auth
   make test scenarios/site
   ```

`make setup` installs Bun, the packages, Chromium, ffmpeg and the `playwright-cli` agent skill. It
also creates `.env.staging.local` from the example. It only adds what is missing, so you can run it
again safely.

Every common command exists twice: as `make …` and as `bun run …`. Never run the tests with
`bunx playwright`: that starts them under Node, and they need Bun.

### Environment files

| File                                          | Holds                         | Committed |
| --------------------------------------------- | ----------------------------- | --------- |
| `.env`                                        | settings for both deployments | yes       |
| `.env.staging`, `.env.production`             | URLs                          | yes       |
| `.env.staging.local`, `.env.production.local` | users, passwords and lab      | never     |

A variable set in your shell wins over every file.

## Write a scenario

1. Create a starter file from a title:

   ```bash
   bun run scenario "synaptome build"
   # created scenarios/synaptome-build/scenario.md
   ```

   The command never overwrites an existing scenario.

2. Move the new folder under the product section it belongs to, for example `scenarios/workflows/`.

3. Write the cases. A scenario is a title, one `User:` line, and one `##` heading per test:

   ```markdown
   # Morphology listing

   User: authenticated

   ## The close button keeps my search

   Steps:

   1. Search for "Sst-IRES"
   2. Note the result count
   3. Open the first result
   4. Click "Close"

   Expected:

   - The search box still contains "Sst-IRES"
   - The result count is the same as noted
   ```

4. Check the file before you commit it. An error names the line and the fix:

   ```bash
   bun run casebook scenarios/data/cell-morphology/browse
   ```

Three rules make a scenario easy to test:

- Put quotes around the exact words on the screen.
- Check one thing per `Expected` line.
- Say what you compare with. "The same as noted" works. "The same as before" does not.

`User:` says who is signed in:

| `User:`         | Who                                                     |
| --------------- | ------------------------------------------------------- |
| `visitor`       | nobody, signed out                                      |
| `authenticated` | the QA user, inside the project created for this run    |
| `credits`       | the same user, in a test that launches a build or a run |
| `onboarding`    | a user who owns nothing yet, for sign-up and first use  |

Read more:

- [scenarios/README.md](scenarios/README.md): folders, and how a scenario maps to its test
- [tools/casebook/README.md](tools/casebook/README.md): the full scenario format
- [docs/scenario-tags.md](docs/scenario-tags.md): users, tags and deployments
- [docs/workflow-tests.md](docs/workflow-tests.md): workflow scenarios and their seeds

## Make the test

In Claude Code, Cursor or Kiro, run:

```text
/e2e-generate scenarios/data/cell-morphology/browse
```

The agent checks the scenario, opens the real app in a headless browser, and writes one test per
case. It runs each test and corrects it until it passes. Then you:

1. Read each test title and its checks. They must match your scenario.
2. Run `bun run test scenarios/data/cell-morphology/browse`, then `bun run check`.
3. Open a pull request. A developer reviews it.

A case and its test are linked **by title only**. If you rename one, rename the other.

## Fix a red test

Ask one question: **did the product change on purpose?**

- **Yes.** Update the scenario, then run `/e2e-heal scenarios/<section>/<name>`. It updates the
  tests whose case changed, and repairs outdated locators.
- **No.** The product is broken. Report a bug and leave the test alone.

Never change an expected result to make a run pass.

## Film a scenario

A film is one continuous recording of a workflow, with the pointer visible.

1. Write the storyboard, `video-recording.md`, beside the scenario.
2. Generate the film from it:

   ```text
   /e2e-film scenarios/workflows/simulate-paired-neurons
   ```

3. Record it:

   ```bash
   bun run test:video scenarios/workflows/simulate-paired-neurons
   ```

The result is a 1920x1080 `.mov` file under `test-results/videos/`. Use `--format=mp4` or
`--format=webm` for another format, and `E2E_VIDEO_SIZE=2560x1440` for another size.

If you already have a screen recording of the demo, the agent can write both files from it:

```text
/e2e-from-video ~/Downloads/demo.mp4 scenarios/workflows/simulate-whole-brain-male-cns
```

See [docs/recording-a-video.md](docs/recording-a-video.md).

## Run the tests

By default, tests run against the main preview of the web app, which uses the staging backend.

```bash
bun run test                        # everything, with the settings in .env.staging
bun run test scenarios/data         # one section, or one scenario folder
bun run test --grep @credits        # one tag
E2E_ENV=production bun run test     # production, with its own users and lab
bun run test:local                  # the app on localhost:3001, with the staging backend
```

To watch and debug:

```bash
bun run test:headed                 # show the browser
bun run test:ui                     # Playwright UI mode
bun run report                      # open the last HTML report
bun run test scenarios/data --shuffle                      # random order, to find tests that depend on each other
bun run test scenarios/data/atlas --add-reporter=perfetto  # timeline in test-results/perfetto.json, for ui.perfetto.dev
bun run test:video --project=credits scenarios/x/y.spec.ts # one clip per test, joined per spec
```

Before you commit:

```bash
bun run check                       # format, lint, types and unit tests
```

With `make`, put `--` before Playwright flags: `make test -- --grep @credits`.

## What a run does

1. Checks that the backend services are healthy. If one is down, the run fails and names it.
2. Signs in each user once and saves the session.
3. Creates a project in the lab, named after the run, and moves credits into it. If the lab cannot
   pay, only the tests that spend credits are skipped.
4. Runs the tests.
5. Returns the credits and deletes the project. This also happens after Ctrl+C, a killed run or a
   cancelled CI job.

The summary at the end says what the run spent and whether the project was returned. If a project
was left behind, run `bun run auth`, then `bun run reclaim`.

Read more:

- [.github/workflows/README.md](.github/workflows/README.md): when CI runs the tests
- [docs/teams-reporting.md](docs/teams-reporting.md): the result card in Teams

## Rules for test code

- Import `test` and `expect` from `@fixtures/test`, never from `@playwright/test`.
- Import by alias (`@/`, `@fixtures/`, `@locators/`, `@api/`), never `../../..`.
- Find elements by test id first, then by role, label or text. Never by CSS class.
- Never use `waitForTimeout`. Playwright assertions already wait.
- Each test is independent and leaves nothing behind outside the QA lab.
- A flaky test is a bug. Fix it or delete it. Do not add retries to hide it.
- Each bug fix gets one scenario that would have caught the bug.

[CLAUDE.md](CLAUDE.md) has the complete list. `AGENTS.md` is a link to the same file.

## Layout

| Path              | Contents                                                       |
| ----------------- | -------------------------------------------------------------- |
| `scenarios/`      | one folder per scenario: text, seed, locators and test         |
| `locators/`       | locators used by more than one scenario                        |
| `fixtures/`       | what tests are built from: tags, steps, checks and run setup   |
| `setup/`          | health check, sign-in, project creation and teardown           |
| `api/`            | HTTP helpers for the backend                                   |
| `tools/casebook/` | the scenario checker and test skeleton writer                  |
| `prompts/`        | the procedures behind the `/e2e-…` commands                    |
| `scripts/ci/`     | preflight, teardown, reclaim, result summary and Teams card    |
| `gh-web/`         | the dashboard that shows past runs                             |
| `perf/`           | daily Lighthouse checks of the public pages, with a Teams card |
| `stress/`         | load tests that copy a seminar                                 |
| `docs/`           | tags, workflow tests, films and Teams reporting                |

## Environment variables

| Variable                                              | Meaning                                               |
| ----------------------------------------------------- | ----------------------------------------------------- |
| `E2E_TEST_USERNAME` / `E2E_TEST_PASSWORD`             | the QA user                                           |
| `LAB_ID`                                              | that user's lab                                       |
| `E2E_ONBOARDING_USERNAME` / `E2E_ONBOARDING_PASSWORD` | the user who owns nothing. Leave blank to skip tests  |
| `E2E_ENV`                                             | `staging` (default) or `production`                   |
| `E2E_BASE_URL`                                        | the app under test. Default: the `.env.<E2E_ENV>` one |
| `E2E_PROJECT_CREDITS`                                 | credits moved into the run's project. Default: 2000   |
| `E2E_SLOW_PROJECT_CREDITS`                            | the same, for `--project=slow`. Default: 500          |
| `MS_TEAMS_WEBHOOK_URI`                                | where the result card is sent                         |
| `PLAYWRIGHT_BROWSER`                                  | `chromium` (default), `firefox` or `webkit`           |
| `PLAYWRIGHT_WORKERS`                                  | number of parallel workers. Set it in `.env.local`    |
| `E2E_LOG_FORMAT`                                      | `text` (default) or `json` (default in CI)            |
| `E2E_LOG_LEVEL`                                       | log level. Default: `info`                            |

---

Copyright (c) 2026 Open Brain Institute.
