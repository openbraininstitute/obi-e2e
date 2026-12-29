# Workflow tests

All workflows on the Workflows page use the same kind of form. This page explains how a test fills
that form, starts a campaign and checks the result.

Terms used here:

| Term           | Meaning                                                                        |
| -------------- | ------------------------------------------------------------------------------ |
| **Campaign**   | one run of a workflow, with everything it produces                             |
| **Sweep**      | a field that takes a list of values instead of one                             |
| **Coordinate** | one combination of swept values. A campaign has one coordinate per combination |
| **Seed**       | the `seed.json` file that holds the values a test types into the form          |
| **Case**       | one configuration in the seed. Each case becomes one test                      |

## The form is generated

The app builds the form at `/workflows/{activity}/configure/{type}/` at runtime. It reads obi-one's
`openapi.json`, takes the labels from the schema, and chooses each control from a custom schema field
named `ui_element`.

This has two consequences:

- **Labels can change without a web-app release**, because they come from a live service. Tests must
  not depend on them.
- **The words differ per activity.** A build says "Generate build(s)" and shows a "results" tab. A
  simulation says "Generate simulation(s)" and shows a "simulations" tab. All these words are in
  `fixtures/scan-config/activities.ts`, so tests do not repeat them.

## Test ids

Tests find form fields by test id, for two reasons:

- `getByLabel` misses most fields. The labels render as `<label for=…>`, but few controls have the
  matching `id`.
- The visible text differs from the source text, because CSS changes its case.
  `Postsynaptic ME-model` shows as `Postsynaptic me model`.

The test ids live in `core-web-app` and use the schema's own names. A unit test there protects them:
`src/__tests__/scan-config/block-field-testids.test.tsx`.

| Test id                                   | Element                    |
| ----------------------------------------- | -------------------------- |
| `workflow-type-<campaign type>`           | a workflow card            |
| `workflow-use-model`                      | confirm one entity         |
| `workflow-browse-use-selection`           | confirm several entities   |
| `scan-config-tab-<id>`                    | a tab                      |
| `scan-config-root-element-<key>`          | an item in the left menu   |
| `scan-config-add-entry-<rootElement>`     | the add button             |
| `scan-config-variant-<obi-one type>`      | a block variant            |
| `scan-config-entry-<rootElement>-<entry>` | a dictionary entry         |
| `scan-config-block-<rootElement>`         | the block wrapper          |
| `scan-config-field-<propertyKey>`         | the field wrapper          |
| `scan-config-submit`                      | the generate button        |
| `scan-config-coordinate-<configId>`       | one coordinate             |
| `scan-config-status`                      | the status of a coordinate |
| `scan-config-launch`                      | the launch button          |
| `scan-config-cost-confirm` / `-cancel`    | the cost dialog buttons    |

The same property key can appear in several blocks (`dt`, for example), so always find the block
first and the field inside it. The field wrapper also carries its `ui_element`. `ScanConfigDriver`
reads it to know which kind of control it must fill.

## The seed

Each workflow scenario has a `seed.json` beside its spec. It says which workflow to open, which
entities to select, and which configurations to run.

`fixtures/scan-config/index.ts` reads and validates the seed. `fixtures/scan-config/index.test.ts`
validates every seed in the repository, so `bun test` finds a mistake before any browser starts.

`ScanConfigDriver` types the configuration into the form, field by field. The editor chooses the
names of new entries, so the driver remembers each name and uses it to resolve references.

The scenario side of the format is in [tools/casebook/README.md](../tools/casebook/README.md).

### Select entities

Each entity in `selection.entities` has a name and an id. The test searches the listing for the name,
then filters by id. Both are needed: a name can be the start of another name ("nbS1" also finds
"nbS1-HEX0"), and the listing draws only the rows in view.

When staging and production have different copies, give one id per deployment:

```json
"entities": [
  { "name": "rCA1-CYLINDER-REF", "id": "95eb1d59-f35f-4577-8282-57f36994655b" },
  { "name": "nbS1", "id": { "staging": "caf9b75d-…", "production": "d0ae393a-…" } }
]
```

Only an entity that the run itself creates in its project (`"scope": "project"`) has no id. The spec
reads the id after the entity is registered, and passes it to `chooseEntities`.

### Use several circuits in one seed

A case can name its own `entity`, which replaces the seed's entity for that case. This works only
when the selection mode is `single`. Each case then starts its own campaign, because the app cannot
scan over circuits inside one campaign.

```json
"selection": { "mode": "single", "scope": "public", "entities": [{ "name": "nbS1", "id": … }] },
"cases": [
  { "name": "10 neurons of nbS1", "config": { … }, "expect": { … } },
  { "name": "10 neurons of nbS1-O1", "entity": { "name": "nbS1-O1", "id": … }, "config": { … }, "expect": { … } }
]
```

Inside the case loop, a spec must call `chooseEntities(page, configuration.selection)`. Use
`fixture.selection` only in the test that opens the form without filling it.

## What a test does

1. **Opens the form.** It goes through the Workflows page, the workflow card and the entity listing.
   It cannot open the form by URL, because the app keeps the selection in `sessionStorage`.
2. **Checks that an incomplete form cannot start.** The generate button stays disabled.
3. **Fills the form and generates the campaign.** The results tab opens with one coordinate per
   combination, each with the status `created`.
4. **Launches the campaign.** It confirms the cost, then follows the coordinate until it is `done`.
5. **Checks the output**, against the `expect` part of the seed.

Generating sends two requests: the size of the grid, then the campaign. Under load, the browser
sometimes loses the first one during the CORS preflight. The test then repeats that request from the
runner to learn the real status, and clicks the button once more only if the service answered well.

## Expected results

| Field                     | Checked                                                   |
| ------------------------- | --------------------------------------------------------- |
| `expect.generated`        | the files a coordinate has as soon as the campaign exists |
| `expect.completed`        | the files it has after the run finished                   |
| `expect.completed.views`  | what opening one of those files shows                     |
| `expect.completed.within` | the expected duration, in minutes                         |
| `expect.cost`             | the total in the cost dialog, in whole credits            |
| `expect.refused`          | words in the notice when the service refuses the launch   |

The file lists are complete. A file that the app starts or stops producing makes the test fail.

In `views`, a list holds text that the file's panel contains. An object holds the properties shown on
the card of an entity that the run registered:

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

**Write only names you have seen on a real run.** If nobody has watched the workflow finish yet, leave
`completed` out. The test then launches the campaign and only checks that it leaves `created`.

Details:

- **`completed` as a list** has one entry per coordinate, in the order of the results tab. The test
  follows and checks each coordinate. A single object describes the first coordinate only.
- **`cost`** is read before "Confirm" is pressed. A workflow without a cost dialog
  (`workflow.confirmsCost: false`) cannot use it.
- **`refused`** is for a launch that the service rejects, such as an extraction that is too large. The
  coordinate must still be `created` afterwards. Such a case has no `completed`.

### Circuit results

A workflow that registers a circuit, by build or by extraction, can also check these fields:

| Field                       | Checked                                                                                         | Read by                   |
| --------------------------- | ----------------------------------------------------------------------------------------------- | ------------------------- |
| `completed.populations`     | nodes per population type, such as `{ "biophysical": 520, "point_process": 1789 }`              | `expectedPopulations`     |
| `completed.populationNames` | the name of every node population. Virtual populations share one type, so names tell them apart | `expectedPopulationNames` |
| `completed.provenance`      | `{ "root": …, "parent": … }`: the circuits this one was derived from                            | `checkProvenance`         |

The shared campaign steps do not read these fields. The spec opens the circuit's own pages and calls
the reader. If a seed uses one of these fields and its spec never calls the reader, a unit test
fails.

The specs in `scenarios/workflows/extract-circuit/` use all of these fields.

## Long campaigns

A single-neuron simulation takes under a minute, a microcircuit takes tens of minutes, and a whole
brain takes hours. `fixtures/steps/campaign.ts` handles all of them.

**The final status decides the result. The duration is only reported.**

| Coordinate                                    | Test result                                                             |
| --------------------------------------------- | ----------------------------------------------------------------------- |
| "done"                                        | passes, after its outputs are checked                                   |
| "done", later than expected                   | passes, and the summary and Teams card list it under "Passed, but slow" |
| "error"                                       | fails at once. With several coordinates, it fails when its turn comes   |
| "cancelled"                                   | fails at once and says so                                               |
| still running 5 hours after the suite started | fails as "Not finished", under "Backend or environment"                 |
| no status visible for 5 minutes               | fails: the page is broken                                               |

### Expected duration

| Case                             | Expected duration          |
| -------------------------------- | -------------------------- |
| default                          | 15 minutes                 |
| `"slow": true`                   | 4 hours, in a separate job |
| `expect.completed.within` is set | that number of minutes     |

Every case gets 10 extra minutes (`QUEUE_MINUTES`) for time in the queue, while the launch system
starts a machine. Beyond that, the report calls the run slow.

Set `within` a little above the best measured duration. A value that is too high hides a slowdown.

```json
{ "name": "one mesh at the default resolution", "slow": true, "config": { … } }
```

A slow case gets the tag `@slow`. `e2e.yml` leaves it out, and
[`e2e-slow.yml`](../.github/workflows/e2e-slow.yml) runs it with `--project=slow`, so the regular
results do not wait for it. The spec and the seed stay the same.

### Time limits

- **The wait stops 5 hours after the suite started.** GitHub ends a hosted job after 6 hours, and a job ended that way
  writes no report. A campaign can also finish on the cluster and never be recorded as finished. The
  error message says whether the campaign was still queued (look at the launch system) or running
  (look at the run).
- **Everything else has 30 minutes** (`CAMPAIGN_TIMEOUT`): the form, the launch and the output checks.
  This clock stops while the campaign runs.
- **The saved sign-in is renewed every 30 minutes** (`saveSession`). Otherwise the session would
  expire, and later tests and the teardown would fail.

The test waits on the page that launched the campaign. If that page reloads, the test opens the
campaign again by its URL and continues (`keepCampaign`).

A campaign that takes more than 5 hours cannot be tested this way.

## Credits

A campaign costs credits: about ten for one synaptome build. These tests have the tag `@credits`.
They run after the credit check, inside the lab named by `LAB_ID`, in the project created for the run.

A project with no credits can still generate a campaign. Credits are needed only to launch it. The
no-credits test checks this. It fakes the empty balance by answering the app's balance request itself
(`fixtures/steps/credits.ts`), and never spends the project's credits.
