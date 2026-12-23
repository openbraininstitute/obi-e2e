# How the workflow tests work

Every workflow on the Workflows page is filled in through the same form. This
page explains how a test drives it.

## The form is generated, not written

The form behind `/workflows/{activity}/configure/{type}/` is not hand-written.
The app fetches obi-one's `openapi.json` at runtime and renders a schema from
it. Every label comes from the schema, and every control is picked by a custom
field in it called `ui_element`.

Two things follow from that:

- **The labels can change without warning**, because they come from a live
  service. A test that matched on words would break on someone else's release.
- **The words differ per activity.** A build says "Generate build(s)" and shows
  a "results" tab; a simulation says "Generate simulation(s)" and shows a
  "simulations" tab. `fixtures/scan-config/activities.ts` holds that wording in
  one place, so no test spells it out.

A **sweep** is a field that takes either one number or a list. Every combination
of swept values becomes one coordinate in the campaign.

## Why the tests use test ids

`getByLabel` cannot find most of these fields: the labels render as
`<label for=…>` but few controls carry a matching `id`. The visible text is no
better, because CSS rewrites its case — `Postsynaptic ME-model` reads as
`Postsynaptic me model` on screen.

So `core-web-app` carries test ids keyed on the schema's own names, guarded
there by `src/__tests__/scan-config/block-field-testids.test.tsx`.

| Test id                                   | Sits on               |
| ----------------------------------------- | --------------------- |
| `workflow-type-<campaign type>`           | a workflow card       |
| `workflow-use-model`                      | confirming one entity |
| `workflow-browse-use-selection`           | confirming several    |
| `scan-config-tab-<id>`                    | a tab                 |
| `scan-config-root-element-<key>`          | a left-hand nav item  |
| `scan-config-add-entry-<rootElement>`     | the add button        |
| `scan-config-variant-<obi-one type>`      | a block variant       |
| `scan-config-entry-<rootElement>-<entry>` | a dictionary entry    |
| `scan-config-block-<rootElement>`         | the block wrapper     |
| `scan-config-field-<propertyKey>`         | the field wrapper     |
| `scan-config-submit`                      | the generate button   |
| `scan-config-coordinate-<configId>`       | one coordinate        |
| `scan-config-status`                      | a coordinate's status |
| `scan-config-launch`                      | running the campaign  |
| `scan-config-cost-confirm` / `-cancel`    | the cost dialog       |

A property key repeats across blocks — `dt` appears in several — so a test
always scopes by block first. The field wrapper also carries the `ui_element` it
came from, and `ScanConfigDriver` reads that back rather than guessing from the
shape of the control.

## The seed fills the form

Each workflow scenario keeps a `seed.json` beside its spec. It says which
workflow to open, what to select, and one entry in `cases` per configuration
worth running. Each case becomes a test of its own.

`fixtures/scan-config/index.ts` reads and checks it, and `fixtures/scan-config/index.test.ts`
walks every seed under `bun test`, so a malformed one fails in milliseconds
rather than halfway through a browser run.

**What it picks.** Each entity in `selection.entities` gives its name and its
id. The test types the name into the listing's search, as a user would, then
narrows the listing to the id with the listing's "ID" filter, so the row it
picks is the one meant: a name can start others ("nbS1" finds "nbS1-HEX0"),
and the grid draws only the rows in view. Where staging and production hold
different copies, the id comes per deployment:

```json
"entities": [
  { "name": "rCA1-CYLINDER-REF", "id": "95eb1d59-f35f-4577-8282-57f36994655b" },
  { "name": "nbS1", "id": { "staging": "caf9b75d-…", "production": "d0ae393a-…" } }
]
```

Only an entity the run itself registers, picked from the project
(`"scope": "project"`), goes without an id: the spec reads it once the run has
registered it and passes it to `chooseEntities`.

`ScanConfigDriver` then types it in, field by field. Entry names are made up by
the editor rather than chosen by the seed, so the driver remembers the name each
entry was given and resolves references through it.

**One workflow, several circuits.** A case may name its own `entity`, which
it picks in place of the seed's one. "Extract 10 neurons from nbS1, nbS1-O1 and
nbS1-HEX0" is then one seed with three cases, each with the results its own
circuit gives, and three campaigns. This only replaces a `single` pick, the
same one the app offers: the app cannot scan over circuits inside one campaign.

```json
"selection": { "mode": "single", "scope": "public", "entities": [{ "name": "nbS1", "id": … }] },
"cases": [
  { "name": "10 neurons of nbS1", "config": { … }, "expect": { … } },
  { "name": "10 neurons of nbS1-O1", "entity": { "name": "nbS1-O1", "id": … }, "config": { … }, "expect": { … } }
]
```

A spec picks with `chooseEntities(page, configuration.selection)`, never
`fixture.selection`, inside its case loop: the seed's own pick is for the test
that only opens the form.

For the file format, see [tools/casebook/README.md](../tools/casebook/README.md).

## What a test does

1. **Open the form.** Walk the hub, the workflow card and the browse table — a
   test cannot deep-link, because the selection lives in `sessionStorage`.
2. **Check it will not launch half-filled.** The generate button stays disabled.
3. **Fill it from the seed, and generate.** The results tab opens with one
   coordinate per grid point, each `created`. Generate sends two calls, the
   grid's size and then the campaign; when the browser drops the first one at
   the CORS preflight, which it does now and then under load, the test sends
   that call again from the runner to learn the real status, and presses the
   button once more only if the service was fine with it.
4. **Launch it.** Confirm the cost, then follow the coordinate to `done`.
5. **Read what it produced.** `expect.generated` is what the coordinate holds
   the moment the campaign exists; `expect.completed` is what it holds once the
   run finished. Both lists are complete, so a file the app starts or stops
   producing fails here instead of passing unnoticed.

`expect.completed.views` says what opening one of those files shows. A list is
the text its pane holds; a mapping is the card of the entity the run
registered, read property by property:

```json
"completed": {
  "within": 20,
  "inputs": ["OBI-ONE Config"],
  "outputs": ["Task Log", "E2E synaptome build"],
  "views": {
    "All": ["PopulationAll", "spikes"],
    "E2E synaptome build": { "Number of synapses": "1" }
  }
}
```

Only names seen on a real run belong in a seed. A workflow nobody has run
through leaves `completed` out, and the test then only asks that the campaign
starts.

### More a seed can expect

These are optional, and a seed that leaves them out is checked as before.

- **`expect.cost`** is the total the cost dialog prints, in whole credits. It
  is read before "Confirm" is pressed. A workflow with no cost dialog
  (`workflow.confirmsCost: false`) cannot name one.
- **`expect.refused`** is a case whose launch the service turns down, such as
  an extraction too large to run. It holds words the app's notice must contain.
  The coordinate must still read `created` afterwards, and such a case names no
  `completed`.
- **`expect.completed` as a list** gives one entry per coordinate, in the
  order the results tab shows them, which is the order of the scanned values.
  Each coordinate is then followed to `done` and read on its own. A single
  object is the first coordinate only, which is how the older scan seeds still
  read.
- **`completed.populations`** maps a population type to the nodes the
  circuit's nodes table counts for it, for example
  `{ "biophysical": 520, "point_process": 1789 }`.
- **`completed.populationNames`** lists every node population the circuit
  holds, by name. Virtual populations all share one type, so their names are
  what tell them apart.
- **`completed.provenance`** is `{ "root": …, "parent": … }`, the circuits a
  derived circuit's details page says it came from.

The first three are read by the shared campaign steps, so they work in any
workflow. The last three describe a circuit, and the shared steps never read
them: they are checked on the circuit's own pages, which a spec opens at the
point that suits it. A spec reads them through `expectedPopulations`,
`expectedPopulationNames` and `checkProvenance`. A seed that names one of them
needs a spec beside it calling its reader, and a unit test walking every seed
fails when none does, so a field is never accepted and left unchecked. Any
workflow that registers a circuit can use them, a build as well as an
extraction.

The circuit extraction specs under `scenarios/workflows/extract-circuit/` use
all of them, and read a count from a card with `cardCount` and one
coordinate's entry with `completedRun`.

## Runs that take longer than a test

A campaign is not a page load. A single-neuron simulation is done inside a
minute; a microcircuit takes tens of minutes; a whole brain takes hours. The
suite handles that in three steps, and `fixtures/steps/campaign.ts` holds all
of it.

**How the run ends is the result; how long it took is a note.** A user whose
simulation finishes late still has their simulation, so the test follows the
coordinate until it ends:

| The coordinate        | The test                                                                    |
| --------------------- | --------------------------------------------------------------------------- |
| "done"                | passes, once its outputs are checked                                        |
| "done", but late      | passes, and the summary and the Teams card list it under "Passed, but slow" |
| "error"               | fails at once; of several coordinates, when its turn comes                  |
| "cancelled"           | fails at once, and says so                                                  |
| still going after 5 h | fails as "Not finished", under "Backend or environment" and not the app's   |
| no status for 5 min   | fails: the page broke, which is not the same as a slow campaign             |

**A long case says so.** One word in the seed moves it to the slow job:

```json
{ "name": "one mesh at the default resolution", "slow": true, "config": { … } }
```

An ordinary case is expected to take fifteen minutes, a `slow` one four hours.

**A case somebody has timed names its own length.** `expect.completed.within`
is that number, in minutes, and it replaces the ones above. It only decides when
the report calls the run slow, so give the measured length some room above the
best run seen, and no more: a number too high hides a slowdown.

**Time in the queue is extra.** Every case gets ten more minutes
(`QUEUE_MINUTES`) before it counts as slow, for the time a run spends "pending"
while the launch system starts a machine: 38 to 128 s plus about 20 s of image
pull, measured on 2026-11-17.

**Why there is a stop at all.** GitHub ends a hosted job at six hours, and a job
it ends writes no report. A campaign can also stall for good: on 2026-09-20 one
finished on the cluster and read "Running" for hours, because nothing recorded
its end. So five hours after the run started, a test still waiting says `Not
finished: the campaign waited 290 min in the queue ("Pending") and never
started`, which points at the launch system, or `the campaign is still "Running"
after 280 min of running, 290 min since launch`, which points at the run.

**The wait does not use the test's own time.** The clock on the test covers the
form, the launch and the outputs, thirty minutes for every case
(`CAMPAIGN_TIMEOUT`), and stands still while the campaign runs. A page that hangs
on one of those steps still fails within the half hour.

**The saved sign-in is renewed while a campaign runs.** The tests that start later
and the teardown read the file sign-in wrote, and a session left idle for hours
dies. So the campaign's page saves its own live session over it every half hour
(`saveSession`).

**A slow case runs in its own job.** It is tagged `@slow`; `e2e.yml` leaves it
out and [`e2e-slow.yml`](../.github/workflows/e2e-slow.yml) runs
`--project=slow` beside it, so the regular results do not wait for it. Same
spec, same seed — only the job around it changes.

**The wait stays on the page that launched the run.** When that page reloads,
the test opens the campaign again by its address and goes on waiting
(`keepCampaign`). A campaign longer than five hours cannot be followed this way:
launch it, and read it afterwards from the Workflows activity table. No test
does that yet, because no workflow has needed it, and it wants a project that
outlives the run, since the one a run creates for itself is given back at the
end.

A case that names no `completed` is the third option, and the cheapest: the
campaign is launched and only has to leave `created`. Use it while nobody has
watched the run finish, because only names seen on a real run belong in a
seed.

## Credits

A campaign costs credits — about ten for one synaptome build. Those tests are
tagged `@credits`, run behind the credit check, and write only inside the lab
named by `LAB_ID`, in the project the run creates for itself.

A project at zero cannot generate a campaign at all. That is what the
no-credits test asserts, and it is what a whole suite would hit silently if the
QA project ran dry — the form accepts the configuration and the button stays
live while nothing happens. The empty balance is faked by answering the one
request the app makes for it (`fixtures/steps/credits.ts`), never by draining the
project.

A workflow a deployment does not offer is skipped with the reason, not failed.
