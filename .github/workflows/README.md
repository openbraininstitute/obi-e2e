# Workflows

How the tests run on GitHub Actions: what starts a run, which tests it uses, and where the results
go.

| File           | What it does                                                                     |
| -------------- | -------------------------------------------------------------------------------- |
| `e2e.yml`      | runs the regular suite, starts the slow suite, publishes the report              |
| `e2e-slow.yml` | runs the long campaigns. `e2e.yml` starts it                                     |
| `perf.yml`     | runs Lighthouse on the marketing pages                                           |
| `check.yml`    | format, lint, types and unit tests, on pull requests and pushes to both branches |

Templates for other repositories are in `../examples/`. Do not put them here: GitHub runs every YAML
file in this folder.

## What starts a run

| Trigger                         | Target      | Suites                      |
| ------------------------------- | ----------- | --------------------------- |
| Schedule, 08:00 Zurich time     | staging     | regular and slow            |
| Push to `main` (merged PR)      | preview     | regular and slow            |
| Push to `release` (merged PR)   | staging     | regular and slow            |
| `core-web-app-release` dispatch | staging     | regular and slow            |
| `core-web-app-main` dispatch    | preview     | regular                     |
| Manual run                      | your choice | regular, and slow if ticked |

Every run posts a card in Teams.

- **Schedule.** GitHub cron uses UTC only, so the workflow lists both 06:00 and 07:00 UTC. The run
  that is not at 08:00 in Zurich that day stops in seconds. GitHub can start a scheduled run late
  when it is busy.
- **Skip a merge.** Add the label `skip` to a PR before you merge it to `main`, and the merge does
  not run the tests. A push with no PR, or a failed label lookup, still runs them. A skipped push
  still cancels a push run in progress, because both are in the same concurrency group.
- **Production.** Only a manual run can reach it, because CI has no production credentials yet. To
  add it to the schedule, see the comment in the `matrix` job of `e2e.yml`. A production run is not
  read-only: it creates a project in the production lab, moves credits into it, and deletes it at
  the end, as on staging.
- **Preview.** It is the web app's `main` branch on the staging backend. It uses the staging secrets
  and skips `@production` tests.
- **Pull requests.** Not tested today. See [The `e2e` label bridge](#the-e2e-label-bridge).

A scheduled run includes every test, except those limited to another deployment: by a `@production`
tag, or by the `env` list of a workflow fixture. See
[docs/scenario-tags.md](../../docs/scenario-tags.md).

## Two branches

The preview serves the web app's `main`. Staging and production serve a release, which can be days
older. So this repository also has two branches, and each target runs the tests written for its app:

| Target                 | App it serves     | Tests it runs |
| ---------------------- | ----------------- | ------------- |
| preview                | web app `main`    | `main`        |
| staging and production | a web app release | `release`     |

**Every pull request goes to `main`**, including the fix for a test that fails only on staging or
production. Never open one against `release`: the branches would drift apart. Before you write a fix
for staging or production, check that `main` does not already have it.

**`release` changes only through the pull request `main` → `release`**, and a person always merges
it:

- At each web-app release, the `release-branch` job of `e2e.yml` opens it, named after the release.
  Read it, resolve any conflict, and merge it. Staging then runs the tests written for the new app.
- If staging or production needs a fix earlier, open the same pull request by hand and merge it.

Until that merge, a fix on `main` does not reach staging or production. This includes changes to the
reporting scripts in `scripts/ci/`, because they run from the checked-out branch.

If `release` does not exist, the job creates it from `main`.

## Test a web-app release

The E2E gate of `azure-terraform-deployment` waits until staging serves the new tag, then sends
`core-web-app-release` with the tag in `client_payload.release`. If it did not, or to test a release
again, send the same event by hand:

```bash
bun run release --tag 2026.10.28.2 --dry-run   # checks the release and staging, sends nothing
bun run release --tag 2026.10.28.2             # sends it, finds the run, opens the release PR
bun run release --tag latest                   # core-web-app's newest release
```

The command refuses a tag that staging does not serve, unless you add `--force`. After it sends the
event, it waits for the `release-branch` job, and opens the pull request itself if the job could
not. It opens none when `main` and `release` hold the same files. It compares files, not commits,
because after a squash merge `main` still has commits that `release` does not have.

## Test a web-app merge

After a merge to its `main`, `core-web-app` sends `core-web-app-main` with the merge commit in
`client_payload.commit`. The template is `../examples/core-web-app-main.example.yml`.

Amplify builds `main` by itself, so that workflow first waits until the preview's `/app/version`
shows the merged commit. If the build never goes live, no run starts. A newer merge cancels the wait
for an older one. Only the regular suite runs, because the slow campaigns would take hours on every
merge.

## Which runs replace each other

Each run has its own concurrency group, so runs do not wait for or cancel one another. The
exceptions:

| New run                          | Cancels the previous…                     |
| -------------------------------- | ----------------------------------------- |
| Manual run                       | manual run at the same target             |
| Automatic restart on a new build | automatic restart at the same target      |
| `core-web-app-main` dispatch     | `core-web-app-main` run                   |
| Push                             | push run of the same branch               |
| Push that runs the slow suite    | slow suite of the last push to the branch |

A merge to `core-web-app` never cancels a schedule, a release or a push. When a newer push replaces
a run, the old run says so in its thread ("Stopped: replaced by a newer push to obi-e2e main"),
links the new run, and publishes nothing.

## A build that changes under a run

If the target gets a new build during a run, open pages ask for files that no longer exist, and
tests fail even though nothing is broken. So each suite notes the build at its start (`/app/version`:
the version and the build time) and checks it once a minute (`scripts/ci/app-version.ts`). When the
build changes, the run cancels itself. It then:

- gives its project back and publishes nothing;
- posts in its thread the build it started on and the build that replaced it;
- links the run that tests the new build, when there is one.

Who starts that new run depends on the target:

- **Preview**: the `core-web-app-main` dispatch.
- **Staging**: the cancelled run, if it started automatically. The new run has both suites and is
  named `E2E · staging · <version>`. Both suites see the change; the second finds the new run by
  this name and does not start another.
- **Production, or a staging run started by hand**: nobody. Start it again by hand.

A run cancelled for any other reason posts its usual card.

## `e2e-slow.yml`

Runs the campaigns that take much longer than the regular suite's hour, such as a microcircuit
simulation or a two-hour extraction. The regular results do not wait for them.

- **Which cases.** A case is slow when its seed has `"slow": true`. It gets the tag `@slow`, and only
  `--project=slow` runs it. A plain `bun run test` never does.
- **How it starts.** It has no automatic trigger. The `slow` job of `e2e.yml` starts it with
  `gh workflow run` and passes the thread key, start time, target and event. It runs beside the
  regular suite and reports as part of the same run. Started by hand without a key, it is a separate
  run.
- **Time limit.** Both suites follow a campaign until it ends, up to five hours after the run
  started. A late success passes and is listed as slow. Both jobs therefore have GitHub's maximum of
  six hours. See [docs/workflow-tests.md](../../docs/workflow-tests.md).

## One Teams thread per run

Both suites post under one parent message, although they are separate workflow runs that end hours
apart. They share a **thread key**, which the first job of `e2e.yml` computes once and passes to the
slow suite:

```
<UTC date>-<event>-<seed>-<environment>
```

The seed is the release tag, the run id of a manual run, or the short commit of `core-web-app` or of
this repository. The environment is in the key, so two targets never share a thread.

`e2e.yml` announces the run when it starts, and this creates the thread. `e2e-slow.yml` only posts
its result. Started by hand, it finds no thread and creates one.

For what the card shows, and how the Power Automate flow works, see
[docs/teams-reporting.md](../../docs/teams-reporting.md).

## `perf.yml`

Runs Lighthouse on the marketing pages at 08:00 Zurich time, on staging and production. A manual run
audits the deployment you choose. It:

- uploads the reports as an artifact;
- publishes their HTML to `gh-pages` under `perf/<date>-<environment>/`, and keeps the five newest
  days of each deployment;
- posts its own Teams thread, with the key `perf-<run id>-<environment>`.

See [perf/README.md](../../perf/README.md).

## `gh-pages`

Every run that is not cancelled publishes its results to the `gh-pages` branch:

| Path                         | Content                                                 | Kept for                  |
| ---------------------------- | ------------------------------------------------------- | ------------------------- |
| `runs/<folder>/summary.json` | the regular suite's numbers                             | five newest days          |
| `runs/<folder>/report/`      | the regular suite's Playwright report                   | five newest days          |
| `runs/<folder>/slow/`        | the same two, for the slow suite                        | five newest days          |
| `runs/<folder>/thread-key`   | the run's thread key                                    | five newest days          |
| `runs.json`                  | the folder names, newest first                          | rewritten at each publish |
| `history.json`               | one small row per day and environment                   | 400 rows                  |
| the other files              | the dashboard, from [`gh-web/`](../../gh-web/README.md) | until the next build      |

- **Folder name**: `<date>-<HHhMM>-<environment>`, in UTC. A second run in the same minute gets `-1`,
  then `-2`. The dashboard reads the environment, day and time from the name.
- **Two suites, one folder.** The suite that publishes first creates the folder. The other finds it
  by `thread-key`.
- **History.** Only the regular suite writes `history.json`. The dashboard does not read it today; it
  is kept because it cannot be rebuilt later.
- **Size.** The branch is force-pushed as one commit, so it does not grow. Workflow artifacts are
  also kept for five days.

**Two runs can publish at the same time.** Each job clones the branch, adds its folder, and pushes
with `--force-with-lease`. If another run pushed after the clone, the push is refused and the job
starts again from a new clone, up to eight times. Do not replace this with a concurrency group:
GitHub keeps one waiting job per group and cancels it when a third arrives, so a report could be
lost.

**The dashboard has its own job, `site`.** If its build fails, `publish` still publishes the results,
keeps the dashboard that is already on the branch, and shows a warning.

Pages must be set to deploy from the root folder of the `gh-pages` branch. The site is public: this
GitHub plan needs a public repository for Pages, and only Enterprise Cloud can restrict access.

## Configuration

Repository **variables**:

| Variable                                                   | Meaning                                                                                                           |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `PREVIEW_APP_URI`, `STAGING_APP_URI`, `PRODUCTION_APP_URI` | the app URL of each target, without a trailing slash. A run fails if its own is missing                           |
| `E2E_PROJECT_CREDITS`                                      | optional. Credits for the regular suite's project, 2,000 by default                                               |
| `E2E_SLOW_PROJECT_CREDITS`                                 | optional. Credits for the slow suite's project, 500 by default                                                    |
| `TEAMS_ALERT_MENTIONS`                                     | optional. People to mention when the lab cannot pay. See [docs/teams-reporting.md](../../docs/teams-reporting.md) |

Repository **secrets**. Names with `<ENV>` exist twice, ending in `STAGING` and `PRODUCTION`:

| Secret                                                           | Meaning                                                                                     |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `OBI_USERNAME_<ENV>`, `OBI_PASSWORD_<ENV>`                       | the primary user                                                                            |
| `LAB_ID_<ENV>`                                                   | the virtual lab the tests run in                                                            |
| `OBI_ONBOARDING_USERNAME_<ENV>`, `OBI_ONBOARDING_PASSWORD_<ENV>` | optional. The second user, who tests creating a virtual lab. Without them, those tests skip |
| `MS_TEAMS_WEBHOOK_URI`                                           | the Teams webhook. Without it, no card is posted                                            |

There is no secret for a project. Each run creates a project in the lab, moves credits into it, and
deletes it at the end. A step after the tests does this even when the job is cancelled.

## The `e2e` label bridge

Not in use today: `e2e.yml` does not listen for the event it sends. The idea is to test a
`core-web-app` pull request when it gets the `e2e` label. `core-web-app` deploys every PR to a
preview URL, so a small workflow there can wait for the preview and send `e2e-preview` to this
repository. The template is `../examples/pr-label-bridge.example.yml`.

Before you copy it to `core-web-app`, change `e2e.yml`:

1. Add the type `e2e-preview` to the `repository_dispatch` trigger.
2. Restore the `report-to-pr` job from the git history. It needs a token that can comment on
   `core-web-app` PRs, such as `CORE_WEB_APP_PR_TOKEN`.
