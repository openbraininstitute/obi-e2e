# Website performance

Lighthouse CI checks the speed of the marketing site every morning at 08:00 Zurich time, on staging
and on production. The result is posted to the Teams channel as its own card, separate from the test
run.

Use it to notice when a page gets slower between deployments. It measures in a lab, with
Lighthouse's default mobile emulation and simulated throttling. It does not show what real users
experience; that needs measurements in the app itself.

## Run it

Run from the repository root. You need Node and Chrome, because Lighthouse runs through `npx` on
Node, not on Bun.

```bash
bun run perf                                  # staging, every page, three runs each
E2E_ENV=production bun run perf               # production
bun run perf --collect.numberOfRuns=1         # quick check, one run per page
bun run notify --perf                         # post the card; prints it when MS_TEAMS_WEBHOOK_URI is unset
```

The HTML and JSON reports are in `perf/report/`, and the missed budgets in
`.lighthouseci/assertion-results.json`. Git ignores both.

All flags go to `lhci autorun`, so you can try any option of [its
configuration](https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/configuration.md)
without editing a file. A base URL, if you give one, comes before the flags. The Lighthouse CI
version is pinned in `run.ts`.

## Pages

`run.ts` reads the links on the home page at run time, so a new marketing page is included in the
next run. It audits the home page and every page it links to on the same host. It leaves out files,
and paths under `/app`, `/api` and `/_next`.

## Budgets

The budgets are in `lighthouserc.json`. They are Lighthouse's own limits for a "good" page. Each
page runs three times, and the median counts.

| Metric | Budget   |
| ------ | -------- |
| LCP    | ≤ 2.5 s  |
| CLS    | ≤ 0.1    |
| TBT    | ≤ 200 ms |

Every budget has the level `warn`: the card shows a missed budget, and the job still succeeds. When
a page has stayed under a budget for a few weeks, change that budget to `error`. The job then fails
when the budget is missed.

To audit as a desktop instead of a phone, add `"settings": { "preset": "desktop" }` under `collect`.

## Teams card

The card has one row per page: the Lighthouse score, the three metrics (over budget in red) and a
status. The header shows the overall result, the deployment and the Lighthouse version. The buttons
open the run, open the reports on GitHub Pages, and download the reports.

Each audit has its own Teams thread. The job announces the thread when it starts, then adds the card
and a `Lighthouse` badge when it ends. `TEAMS_THREAD_KEY` (`perf-<run id>-<environment>`) must be
set: without a key, the Teams flow accepts the card but does not post it.

The HTML reports are published to
`https://openbraininstitute.github.io/obi-e2e/perf/<date>-<environment>/`. The five newest days of
each deployment are kept.
