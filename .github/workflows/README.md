# Workflows

The `*.example.yml` templates for other repositories live in `../examples/`, not
here: GitHub runs every YAML file in this folder, whatever its name.

`e2e.yml` runs the tests. It decides what to run from the trigger:

| Trigger                         | Target      | What runs                   | Result     |
| ------------------------------- | ----------- | --------------------------- | ---------- |
| Schedule, 08:00 Zurich time     | staging     | regular and slow            | Teams card |
| Push to `main` (merged PR)      | preview     | regular and slow            | Teams card |
| Push to `release` (merged PR)   | staging     | regular and slow            | Teams card |
| `core-web-app-release` dispatch | staging     | regular and slow            | Teams card |
| `core-web-app-main` dispatch    | preview     | regular                     | Teams card |
| Manual run                      | your choice | regular, and slow if ticked | Teams card |

A PR labelled `skip` does not start the run when it merges to `main`: the
`matrix` job reads the labels of the PR behind the pushed commit and plans
nothing, as it does for the off-hour schedule. Add the label before merging. A
push with no PR, or a label lookup that fails, still runs the tests. A skipped
push still cancels the push run still in flight, because they share a
concurrency group.

## Two branches

The preview serves the web app's `main`; staging and production serve a
release, which is days behind it. So the tests have two branches too, and each
target runs the branch written for the app it has:

| Target                 | App it serves     | Tests it runs |
| ---------------------- | ----------------- | ------------- |
| preview                | web app `main`    | `main`        |
| staging and production | a web app release | `release`     |

Where a change goes: every pull request goes to `main`. That holds for a new
test and for a fix to a test that fails only on staging or production. Nobody
opens a pull request against `release`, so the two branches never drift and a
fix is never written twice. Check that `main` does not already hold the fix
before writing one: production runs `release`, which can be days behind.

`release` moves only by the pull request `main` → `release`, always merged by a
person:

- At each web-app release, the `release-branch` job of `e2e.yml` opens it,
  named after the release, so it cannot be forgotten. Someone reads it and
  merges it; staging then runs the tests written for the new app. Conflicts
  show in that PR, like in any PR.
- When staging or production needs a fix before the next web-app release,
  open the same pull request `main` → `release` by hand and merge it.

On that pull request the `release-gate` job of `check.yml` reads every
`core-web-app #1234` its commits name, and fails when the build staging serves
does not have one of them (`scripts/ci/release-gate.ts`): the tests that follow
it would fail every night until it is deployed. Wait for that release, then
re-run the job. So a commit that follows a web-app change has to name it that
way; the gate cannot see one that does not.

The first run after the job lands creates `release` from `main`. The reporting
scripts under `scripts/ci/` run from the branch that was checked out, so a
change to them reaches staging runs with the next release PR too.

One thing to accept: a test fix merged to `main` does not reach staging or
production until `main` → `release` is merged, at the next web-app release or
by hand.

What starts the release run is not core-web-app but the Azure deploy:
`azure-terraform-deployment`'s E2E gate waits until staging serves the new tag,
then sends `core-web-app-release`. When it did not, or a release needs testing
again, send the same event by hand:

```bash
bun run release --tag 2026.10.28.2 --dry-run   # checks the release and staging, sends nothing
bun run release --tag 2026.10.28.2             # sends it, finds the run, opens the release PR
bun run release --tag latest                   # core-web-app's newest release
```

It refuses a tag staging does not serve yet, unless `--force`. After sending,
it waits for the run's `release-branch` job and opens the `main` → `release`
pull request itself when the job could not. It decides by content, not by
commits: after a squash merge main still counts commits ahead of `release`
while both hold the same files.

GitHub reads cron in UTC and has no time zones, so the schedule lists both
06:00 and 07:00 UTC, and the run that is not 08:00 in Zurich that day plans
nothing and stops in seconds. GitHub may still start a scheduled run late under
load; the cron sets when it is queued, not when a runner picks it up.

Every run is one identity, decided once by the first job of `e2e.yml`: its
targets, whether the slow suite runs, and the key that names its Teams thread and
its report folder. Runs never wait on or cancel one another — each has a
concurrency group of its own — except that a manual re-dispatch at the same
target supersedes the manual run before it, a `core-web-app-main` dispatch
supersedes the merge run before it, and a push to `main` supersedes the push
run before it, slow suite included: one run of main at a time. A run replaced by
a newer push says so in its thread ("Stopped: replaced by a newer push to
obi-e2e main"), links the new run, and publishes nothing.

`core-web-app` fires the dispatch when it releases, with the tag in
`client_payload.release`. It runs both suites, and the tag seeds the thread
key so the release gets a thread of its own.

`core-web-app` fires `core-web-app-main` after a merge to its main, with the
merge commit in `client_payload.commit` — see `../examples/core-web-app-main.example.yml`.
Amplify builds main on its own, so that workflow polls the preview's
`/app/version` until its `git describe` ends in the merged commit, and only then
dispatches: a build that never goes live starts no run. A newer merge cancels
the wait for an older one. It runs the regular suite only: the slow campaigns
would take hours on every merge.

Once a newer merge is dispatched, the run for the older one is cancelled: the
preview already serves the newer build, so the older run's pages would fail on
chunks that 404. Schedules, releases and pushes are never cancelled by a merge.

## A build that changes under a run

Every run, regular and slow, notes the build its target serves (`/app/version`:
the version and when it was built) and checks it once a minute while the tests
run (`scripts/ci/app-version.ts`). When it changes, the run cancels itself.
Nothing tells this repository when a release reaches staging, so this is how a
run notices it. On 16 Oct a release landed partway through the nightly and
failed two campaigns that were not broken.

A run cancelled this way, or by a newer merge:

- gives its project back and publishes nothing;
- posts in its own thread which build it started on and which replaced it
  ("Stopped: replaced by a newer main" on the preview);
- links the run that tests the new build. On the preview that is the merge
  run. On staging, a run that started on its own (schedule, release, restart)
  starts one, with both suites, named `E2E · staging · <version>`; both suites
  see the move, and the second finds that run by its name instead of starting
  another. A run started by hand is not restarted.

A run cancelled for any other reason posts its usual card.

The preview is the main branch on the staging backend: it signs in with the
staging secrets, and `@production` tests skip there as they do on staging.

Pull requests are not tested for the time being: the suite runs against staging
and production only. The `pull_request` trigger and the `e2e-preview` dispatch
type the label bridge fires are both gone from `e2e.yml`; git history has them
when per-PR runs come back.

The scheduled run runs everything. A test only stays out of it by carrying
`@staging` or `@production`, and a workflow only by leaving that deployment out
of its fixture's `env` list. See
[docs/scenario-tags.md](../../docs/scenario-tags.md).

Production is not scheduled: it has no credentials yet. The tags, the `env`
lists and the `production` project all stay as they are, and a manual run can
still target it — see the note in `e2e.yml` to put it back on the schedule. It
is the only way to reach production: a manual run is the one trigger that
carries an input, and every other event falls through to staging.

Production runs are not read-only: they create a project in the production
lab, move credits into it, and delete it at the end, the same as staging.

## `e2e-slow.yml`

The campaigns that take much longer than the regular suite's hour — a
microcircuit simulation, a two-hour extraction. They carry `@slow`, and only
`--project=slow` defines the project that runs them, so a plain `bun run test` —
the regular job, a local run — never launches one. The regular results do not
wait for them.

It has no trigger of its own. The `slow` job of `e2e.yml` starts it with
`gh workflow run`, handing over the run's thread key, start time, target and
event, so it starts beside the regular suite and reports as part of the same
run. Dispatched by hand with no key, it is a run of its own.

A case opts in with one word in its seed — `"slow": true`. In both suites a
campaign is followed until it ends, up to five hours after the run started: a
late success passes and is listed as slow. That is why both jobs have GitHub's
maximum of six hours. See
[docs/workflow-tests.md](../../docs/workflow-tests.md).

It publishes too, into `slow/` inside the same run folder as the regular suite,
and posts into the same Teams thread hours later.

## One Teams thread per run

The two suites are separate workflow runs that finish hours apart, and both
land under one parent message. The webhook never returns a message id, so
neither run can reply to anything; instead both send the same **thread key** —
`<UTC date>-<event>-<seed>-<environment>`, the seed being the release tag, the
run id of a manual dispatch, or the short sha of the merged `core-web-app`
commit or of this repository — and the Power Automate flow keeps the
key-to-message-id map. The key is computed once, by the first job of `e2e.yml`,
and handed to the slow suite: when each workflow worked it out for itself, a
merge landing between two delayed schedules, or a run starting at midnight, gave
the two halves of one run two keys. The environment is in it, so two targets of
one run never share a thread.

`e2e.yml` announces the run as soon as it starts, which is what creates the
thread; `e2e-slow.yml` never announces and only posts its result. A slow run
dispatched on its own finds no thread and opens one.

The flow keeps the parent card it was sent first and re-renders that same copy
on every later call, changing nothing but the row of **Finished** badges — one
per suite, green or red. So the parent says what the run was according to
whoever opened the thread, and no suite that finishes later can rewrite it. The
flow that does this,
and the SharePoint list behind it, are set up in
[docs/teams-reporting.md](../../docs/teams-reporting.md).

## `perf.yml`

Lighthouse on the marketing pages, at 08:00 Zurich time on both deployments, or on the
deployment chosen for a manual run. It uploads the reports as an artifact,
publishes their HTML to `gh-pages` under `perf/<date>-<environment>/` (the five
newest days of each deployment stay), and posts its own Teams thread through the
same webhook, announced at the start and answered with the card, under the key
`perf-<run id>-<environment>`. See [perf/README.md](../../perf/README.md).

## `gh-pages`

Every scheduled, manual and `main` run folds its results into the `gh-pages`
branch: `runs/<date>-<HHhMM>-<environment>/summary.json` and that run's full
Playwright report, with the slow suite's beside it in the folder's `slow/`. The
stamp is UTC and a second run inside the same minute gets `-1`, `-2`. Every run
of the five newest days stays — a folder's day is its first ten characters — and
older days are deleted, runs and all. The branch is force-pushed as a single
commit, so five days of reports never grow the repository.

A folder per run rather than per day is what stops a push at 10:00 overwriting
the night's report. `runs.json` lists the full folder names, newest first, and
the page reads all three parts out of each name: the environment filters, the
date picks the day, and the time picks the version within it.

Publishing takes no lock. Each publish job clones the branch, adds its own
folder, and force-pushes with a lease on the commit it cloned; when another run
pushed in between, the lease refuses the push and the job folds again from a
fresh clone, up to eight times. A concurrency group could not promise this:
GitHub keeps one waiting job per group and cancels it when a third arrives, so a
busy morning could drop a report. Each target of a run publishes on its own, into
the folder its own key names. Both suites look the folder up by the thread key,
written into it as `thread-key`: whichever publishes first opens the folder and
the other folds into it. Only one of them did that at first, and
since the slow suite usually gets there first — a campaign can fail in two
minutes while the regular suite is still half an hour from finishing — the two
halves of one run kept landing in two folders, leaving the day's newest run with
no Slow switch on it.

`history.json` is the exception the sweep leaves alone — a few hundred bytes per
run, 400 runs deep, so the dashboard's trend charts can look back further than
the reports do. It stays keyed by day, and only the regular suite writes it.

The page itself is [`gh-web/`](../../gh-web/README.md): a Vite and React bundle
with TanStack Charts, built by the `site` job and copied onto the branch by
`publish`. It has a day and version picker, an overview with four charts, and
tabs for endpoint status, features, failures and the embedded Playwright report.

`site` is a separate job on purpose. `publish` runs `if: always()`, so it is what
still reports a night the suite failed, which is the night people open the page.
A bundler error costs the new dashboard and nothing else: `publish` keeps serving
the bundle already on the branch and says so in a warning annotation.

Artifacts are kept for five days too, so the two agree.

Pages must be set to deploy from the `gh-pages` branch, root folder. The site is
public — the repository has to be public for Pages on this plan, and Pages
access control is Enterprise Cloud only.

## Configuration

Repository **variables**: `PREVIEW_APP_URI`, `STAGING_APP_URI` and
`PRODUCTION_APP_URI` (each target's app URL, no trailing slash; a run fails at
its configuration check when its own is missing),
`E2E_PROJECT_CREDITS` (optional; defaults to 2,000 in the test code),
`E2E_SLOW_PROJECT_CREDITS` (optional; 500, and read by the slow workflow).

Repository **secrets** (same names as the Selenium repo, plus one):
`OBI_USERNAME`, `OBI_PASSWORD`, `LAB_ID_STAGING`, `LAB_ID_PRODUCTION`,
`MS_TEAMS_WEBHOOK_URI`, and `CORE_WEB_APP_PR_TOKEN` (a token that may
comment on `core-web-app` PRs).

There is no project secret: every run creates a project inside the lab, moves a
budget into it, and deletes it at the end. A step after the tests gives the
project back even when the job is cancelled.

Optional: `OBI_ONBOARDING_USERNAME` and `OBI_ONBOARDING_PASSWORD` for the second
user that tests virtual lab creation. Leave them unset and those tests skip.

## The `e2e` label bridge

Not wired up at the moment — `e2e.yml` listens for `core-web-app-release` and
for nothing else. `../examples/pr-label-bridge.example.yml` stays as the template:
`core-web-app` deploys every PR to a preview URL, and a small workflow there can
wait for the preview and dispatch to this repo when the `e2e` label is added.
Add the `e2e-preview` type to the `repository_dispatch` trigger, and restore the
`report-to-pr` job, before copying it over.
