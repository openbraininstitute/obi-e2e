# The published dashboard

This is the web page that shows the results of the test runs, published on GitHub Pages at
<https://openbraininstitute.github.io/obi-e2e/>. It uses Vite, React and
[TanStack Charts](https://tanstack.com/charts), with animated components copied from
[beUI](https://beui.dev).

## Run it

```bash
bun run site:fixtures   # write fake runs to develop with
bun run site            # dev server on :5173
bun run site:build      # build into gh-web/dist
bun run site:check      # type-check gh-web
```

`bun run check` includes `site:check`, so every pull request type-checks the dashboard.

`site:fixtures` writes into `gh-web/fixtures/`, and only the dev server serves that folder. Do not
move the fake runs to `public/`: the build would copy them, and a fake `runs.json` would replace the
real one on the published site.

## Files it reads

The page reads these files from the `gh-pages` branch, beside the bundle. The `publish` jobs of
`e2e.yml` and `e2e-slow.yml` write them.

| File                         | Content                                    | Kept      |
| ---------------------------- | ------------------------------------------ | --------- |
| `runs.json`                  | Names of all run folders, newest first     | five days |
| `runs/<folder>/summary.json` | Counts, failures and services of one run   | five days |
| `runs/<folder>/report/`      | Playwright report of the run               | five days |
| `runs/<folder>/slow/`        | The same two for the slow suite of the run | five days |
| `history.json`               | One small row per day and environment      | 400 rows  |

- A folder name is `<date>-<HHhMM>-<environment>` in UTC, for example `2026-09-18-07h04-staging`.
  The page reads the day, the time and the environment from the name, so it does not open every
  summary. Alphabetical order is also time order.
- "Five days" means every run of the five newest days that have runs. Full reports are large, so
  older days are deleted.
- The two suites finish at different times, and either can publish first. Both find the run folder
  by its `thread-key` file.
- The report folder also holds the `scenario.md` of each failed test, and `scenarios.json`, which
  maps a spec to its scenario. `collect-scenarios.ts` writes both.
- The page does not read `history.json` today. Keep writing it: it is the only file that cannot be
  created again later.

## What it shows

**Pickers.** The environment, the day, the time and the suite. Choosing a day opens its newest run.
The time picker is hidden when the day has one run, and the suite picker when the run has no slow
suite.

**Charts.** Both show the selected run:

- _Outcomes_ is a donut of passed, failed, flaky and skipped tests, based on the example
  [rounded donut](https://tanstack.com/charts/catalog/charts/95-rounded-donut). A donut needs
  `scales: { x: null, y: null }` at the top level of `defineChart`, and its tooltip in the second
  argument. The form used for charts with axes is a type error here.
- _Credits_ is one bar, split into the credits that were spent and those that are left.

**Scenario drawer.** A failed test whose spec has a `scenario.md` gets a link that opens the
scenario beside the failures, rendered with [`@tanstack/markdown`](https://tanstack.com/markdown).
The drawer is not modal, so the failures stay readable and clickable.

**Themes.** An inline script in `index.html` sets the `dark` class before the stylesheet loads, so
the page does not flash in the light theme. The colours for passed, failed, flaky and skipped are
CSS variables, shared by both themes and by the charts.

## Copied components

`src/components/motion/` and `src/lib/` are copied from the beUI registry. Do not edit them, so that
an update stays a simple copy. `.oxlintrc.json` excludes them from linting. (It also turns off
`react/react-in-jsx-scope`, which the automatic JSX runtime does not need.) List the files of a
component with:

```bash
curl -s https://beui.dev/r/<slug>.json | jq -r '.files[] | .path'
```

There is one local change: the `modal` prop in `drawer.tsx`, marked in the file. Add it again after
you update that component, or the scenario drawer becomes modal. It cannot be done from outside,
because the component sets `pointer-events: auto` as an inline style, which a CSS class cannot
override.
