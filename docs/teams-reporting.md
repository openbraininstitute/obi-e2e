# Reporting a run to a Teams channel

Each test run posts its result to a Teams channel. CI sends the result to a webhook, and a Power
Automate flow posts it. The repository side is ready. A new channel needs one flow, which you build
by hand.

- To read a card, see [What the channel shows](#what-the-channel-shows).
- To understand or change the design, see [How it works](#how-it-works).
- To connect a channel, follow [Building the flow](#building-the-flow).
- To fix a problem, see [When something goes wrong](#when-something-goes-wrong).

# What the channel shows

Each run has one thread:

```
┌─ parent message ───────────────────────────────┐
│  Open Brain Institute Platform e2e             │
│  Run       2026-09-18-schedule-1fe9550-staging │
│  Suites    regular, slow                       │
│  Started   06:00 UTC                           │
│  Environment  [staging]                        │
│  Finished  [Regular · passed] [Slow · 2 new]   │  ← one badge per finished suite
└────────────────────────────────────────────────┘
   └─ reply: the regular suite's summary card
   └─ reply: the slow suite's summary card, hours later
```

The parent message appears when the run **starts**. When a suite **finishes**, it posts a reply and
adds a badge to the parent.

| Badge text                    | Colour | Meaning                                                     |
| ----------------------------- | ------ | ----------------------------------------------------------- |
| `passed`                      | green  | every test passed                                           |
| `N flaky`                     | yellow | some tests passed only on a retry                           |
| `N failed`                    | red    | tests failed, and there is no earlier run to compare with   |
| `N new · M known · K backend` | red    | tests failed, compared with the last run                    |
| `no results`                  | yellow | the run wrote no report                                     |
| the suite name only           | grey   | the run was stopped, because of a new build or a newer push |

## The summary card

The reply does not repeat what the parent says. It shows:

- the suite, as the title ("Regular tests · preview") and as a tag: ⚡ **Regular** or 🐢 **Slow**;
- a **Tests** table: passed (green), failed (red), flaky (orange) and skipped (blue). A zero has no
  colour;
- a **Credits** table: added − spent = left. A warning panel with a chart follows it when there is a
  credit problem, or when credits did not go back to the lab;
- the duration, and the earlier run it was compared with;
- a table of the services that are down, if any;
- the failures, in groups that tell you what to do next:

  | Group                                  | Meaning                                                                                                                         |
  | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
  | 🔴 **New since the last run**          | the test did not fail in the last run                                                                                           |
  | 🟠 **Already failing in the last run** | a known failure                                                                                                                 |
  | ⚪ **Backend or environment**          | a service did not answer or answered 5xx, a redeploy, a crash, or a campaign that had not finished when the run stopped waiting |
  | 🟡 **Flaky**                           | the test passed on a retry                                                                                                      |
  | 🔴 **Failed**                          | replaces "New" and "Already failing" when there is no earlier run to compare with                                               |

- ⏳ **Passed, but slow**: campaigns that ended well but later than expected. They count as passed.

- a table of the services: the version each one runs and the day it was released, newest first. The
  day is `—` when neither the version nor a public repository gives it.

In a group, tests with the same error and cause share one line, with the tests listed under it. The
card names at most five failures per section. The line "…and N more" counts the others and says how
many of them are new.

**Likely cause.** A failed test shows this line when the page recorded a backend problem during the
test: a campaign task's own error, a 5xx, a call with no answer, a refusal, or a call slower than
15 s. The test's error only says what the test expected and what the page showed, so an outage can look like
a missing element. The full list is in `page-problems.txt`, attached to the test in the HTML report.

**Passing tests are not listed.** The flow refuses a payload that large, and the channel then shows
nothing.

**Buttons.** **Open the run** opens the run on GitHub. **Download the full report** downloads the
Playwright report with every test, its error, and the trace of each failure. A CI report has no
screenshots or videos. A local run has no buttons: use `bun run report`.

Charts work only in some Teams clients, so the card also writes every number as text.

## How the card finds new failures

The card reads the previous run of the same environment and suite from the report site
(`E2E_PAGES_URL`). It uses that run's `failedIds`: all tests that failed because of the app. Tests
that failed only because of the backend are not in that list, so a real failure in the next run
still counts as new.

It looks back at most ten folders, and skips:

- a folder written by an earlier attempt of the same run;
- a manual run filtered with `grep`, because it did not run the whole suite.

There is no comparison when the site or an earlier run is missing, or when an old summary lists only
some of its failures.

# How it works

## Why a flow and a list

The webhook answers `202 Accepted` with an empty body. **It never returns the message id**, so this
repository cannot reply to its own message. Only the flow sees the id.

The two suites are separate GitHub runs that finish hours apart, but both must reply in one thread.
So both send the same **thread key**, and the flow keeps a SharePoint list that maps each key to a
message id:

- **First call with a key**: post a new parent and save its id.
- **Later calls**: reply under the saved id.

`e2e.yml` computes the key once and passes it to the slow suite:

```
<UTC date>-<event>-<seed>-<environment>

2026-09-18-schedule-1fe9550-staging
2026-09-18-repository_dispatch-2026.09.18.1-staging
```

The seed is the release tag, the run id of a manual run, or a short commit sha. A later run on the
same day has a different seed, so it gets its own thread.

## What CI sends

All calls have the same shape. `TEAMS_LAYOUT=thread` selects it:

```json
{
  "key": "2026-09-18-schedule-1fe9550-staging",
  "parent": "<the parent card, as one JSON string>",
  "badge": "<one Adaptive Card Badge, as one JSON string>",
  "cards": [/* the suite's summary card */]
}
```

| Call                                          | `badge` | `cards` |
| --------------------------------------------- | ------- | ------- |
| **announce**, when a run starts               | `""`    | `[]`    |
| **result**, when a suite ends                 | filled  | filled  |
| **stopped**, when a new build or push ends it | filled  | filled  |

`cards` is empty on the announce, so the flow's loop runs zero times and needs no special branch.

Only `e2e.yml` announces. `e2e-slow.yml` only posts its result.

## How the parent card is updated

**The flow stores the first parent card.** CI sends `parent` in every call, but the flow keeps the
first one and always renders that copy. Otherwise the last suite to finish would overwrite the card
with its own version of the run.

**A placeholder holds the badges.** The **Finished** row of the parent ends with the text
`,"{{BADGES}}"`. The flow replaces that text with the badges it has so far, or with nothing:

```
[ "Finished", ,"{{BADGES}}" ]   →  [ "Finished" ]
                                →  [ "Finished", {Regular}, {Slow} ]
```

The comma is part of the replaced text. This keeps the JSON valid when there is no badge yet.

# Building the flow

You need permission to create a flow and a SharePoint list. The channel must be **standard or
shared**: a flow bot cannot post in a private channel.

## Before you start

### Enter expressions as expressions

If you type an expression directly into a field, it is saved as text. The flow then succeeds and
posts a blank card. This is the most common mistake.

When a step says _expression_, enter it like this. The **New designer** switch at the top right
shows which designer you have:

| Designer      | How to enter an expression                                                                                   |
| ------------- | ------------------------------------------------------------------------------------------------------------ |
| New (default) | Click the field, press **/** or the **fx** button → **Expression** → paste → **OK**. A token appears inline. |
| Classic       | Click the field, wait for the panel, click the **Expression** tab, type, **OK**.                             |

The New designer also saves the `@{…}` form as plain text. Step 4 shows what to do instead.

### Find your way in the designer

Steps 3 to 9 all happen on this page:

```
┌──────────────────────────────────────────────────────────────┐
│  Back   Untitled flow      ↶ ↷   💾 Save  Test  Copilot       │  ← top bar
├───────────────────────────┬──────────────────────────────────┤
│  Get items            ⋮ « │   ┌────────────────────┐         │
│                           │   │ When a Teams …     │         │
│  Parameters  Settings     │   └────────────────────┘         │
│  Code view  Testing       │            ⊕   ← click to insert │
│                           │   ┌────────────────────┐         │
│  Site Address *           │   │ Get items          │         │
│  [                    ]   │   └────────────────────┘         │
│                           │            ⊕                     │
│  the selected step's      │        the canvas                │
│  settings pane, LEFT      │        RIGHT                     │
└───────────────────────────┴──────────────────────────────────┘
```

- **Add a step:** click the small **⊕** on the line _below_ the step it should follow. In the pane
  that opens, type the action's name. There is no **+ New step** button, although older guides
  mention one.
- **Open a step:** click its box on the canvas. Its pane opens on the **left**.
- **Fields** are on the pane's **Parameters** tab. Settings are on the **Settings** tab.
- **Hidden fields** are under **Advanced parameters**, near the bottom of the Parameters tab. Click
  **Show all** beside it.
- **Save** is in the top bar, next to **Test**. Save often.
- **Copilot** takes the right third of the screen. Close it with the **✕** at its top right.

### Avoid the deprecated actions

The Teams connector lists old actions with almost the same names, marked **DEPRECATED**. Use exactly
these three:

- **Post card in a chat or channel**
- **Reply with an adaptive card in a channel**
- **Update an adaptive card in a chat or channel**

All three ask for **Post as**, **Post in**, and a card. If yours asks for something else, it is a
deprecated one: delete it and search again.

## 1. Make the SharePoint list

You need a list, not a new SharePoint site. Your team already has a site. Any other site that you
can write to also works.

### Find the site

In Teams, open the channel → the **Shared** tab (**Files** in older versions) → **⋯** → **Open in
SharePoint**. The browser opens the site. Its address ends at the site name:

```
https://<tenant>.sharepoint.com/sites/<site>
```

### Open Site contents

Paste this into the browser, with your own site address:

```
https://<tenant>.sharepoint.com/sites/<site>/_layouts/15/viewlsts.aspx
```

Or click the **gear ⚙** in the top bar on the **right**, between the **?** and your profile picture →
**Site contents**.

### Create the list

1. Click **+ New**, at the **top left** of the Site contents page, above the table.
2. Choose **List**.
3. In the **Create a list** dialog, click the first tile, **Blank list**.
4. In **Name**, type `E2E Threads`.
5. Click **Create**, at the bottom right of the panel.

If **+ New** is missing or grey, the tenant blocks list creation on that site. Ask the team's owner,
or use a different site.

### Add three columns

The list starts with one column, **Title**. Click **+ Add column** (sometimes only **+**), to the
**right** of the column headers, once for each column:

| Name        | Pick this type             | Then                                                                    |
| ----------- | -------------------------- | ----------------------------------------------------------------------- |
| `MessageId` | **Single line of text**    | **Save**                                                                |
| `Parent`    | **Multiple lines of text** | **More options** → switch **Use enhanced rich text** **off** → **Save** |
| `Badges`    | **Multiple lines of text** | **More options** → switch **Use enhanced rich text** **off** → **Save** |

**Type the names exactly, with no spaces.** SharePoint stores a separate internal name: `Message Id`
becomes `Message_x0020_Id`. The flow then reads `?['MessageId']`, finds nothing, and shows no error.

**Turn rich text off** on `Parent` and `Badges`. Otherwise SharePoint wraps the value in `<div>`
tags, which break the card.

Do not change `Title`. Every SharePoint list requires it, and the flow uses it as the key. The list
has one row per thread:

| Column      | Holds                 |
| ----------- | --------------------- |
| `Title`     | the thread key        |
| `MessageId` | the parent message id |
| `Parent`    | the parent card       |
| `Badges`    | the badges so far     |

### Note the address for step 4

Open the list and read the browser's address bar. The site address is a SharePoint address, **not**
the address of your product's website:

```
https://<tenant>.sharepoint.com/sites/QA/Lists/E2E%20Threads/AllItems.aspx
└─────────── the Site Address ─────────┘      └─ the List Name ─┘
```

Copy everything up to and including `/sites/<name>`. Stop before `/Lists`.

## 2. Create the flow, with the right trigger

**Go to** <https://make.powerautomate.com/create> → **Instant cloud flow**.

1. Name it, e.g. `E2E to Teams`.
2. Under **Choose how to trigger this flow**, type `webhook` in the search box.
3. Pick **When a Teams webhook request is received**.
4. Click **Create**.

**Do not** use the channel's **⋯** → **Workflows** → **Build from scratch** dialog. It does not have
the webhook trigger, and it cannot add a Condition, variables or an Apply to each. If you are in it,
leave with its **Build with Power Automate to see more triggers** link.

_Alternative with the same result:_ the Workflows **app** in Teams (left rail → **⋯** →
**Workflows**) → **Create** tab → **Create from blank** → search for the same trigger.

## 3. Set up the trigger

Click the trigger on the canvas to open its pane.

- **Parameters** tab → **Who can trigger the flow?** → **Anyone**. Otherwise CI cannot reach it.
- **Settings** tab → **Concurrency Control** on → **Degree of Parallelism** `1`. The flow then
  handles one request at a time, so two calls that arrive together cannot both create a thread. This
  is only a precaution.

The **HTTP POST URL** is empty for now. It appears after the first save, and a flow cannot be saved
without an action. You copy it at the end of step 8.

## 4. Look up the thread

Click the **⊕** below the trigger box, type `get items`, and pick **Get items** (the one with the
blue SharePoint logo).

| Field        | Value                                  |
| ------------ | -------------------------------------- |
| Site Address | pick from the dropdown                 |
| List Name    | pick from the dropdown — `E2E Threads` |
| Filter Query | `Title eq '@{triggerBody()?['key']}'`  |
| Top Count    | `1`                                    |

**Site Address and List Name are dropdowns.** Do not type in them. If you see a text box, you chose
**Enter custom value**: clear it and pick from the list.

The Site Address is the **site**, with nothing after it:

```
right:  https://contoso.sharepoint.com/sites/QA
wrong:  https://contoso.sharepoint.com/sites/QA/Shared%20Documents/Forms/AllItems.aspx?…
```

A library or folder URL fails with
`Failed to retrieve dynamic outputs … operation 'GetTable'`.

**If List Name shows "No items"**, the connector finds no list on that site. Usually step 1 was not
done, or was done on another site. A folder under **Shared Documents** or a document library is not a
list. Create the list, then **reload the Power Automate page**, because the dropdown is cached.

**Filter Query** is OData. In the **New designer**, build it inline:

1. Type `Title eq '`
2. Press **/** or the **fx** button → **Expression**
3. Paste `triggerBody()?['key']` → **OK**. A token appears.
4. Type the closing `'`

The result is `Title eq '<token>'`. OData needs the quotes around the token. In the classic designer,
type `Title eq '@{triggerBody()?['key']}'` directly into the field.

**Top Count** is under **Advanced parameters** → **Show all**.

## 5. Three variables

Click the **⊕** below **Get items**, type `initialize`, and pick **Initialize variable**. Do this
three times, one below the other:

| Name              | Type       | Value       |
| ----------------- | ---------- | ----------- |
| `ParentMessageId` | **String** | leave empty |
| `Parent`          | **String** | leave empty |
| `Badges`          | **String** | leave empty |

They must be above the condition. A variable initialised inside a branch does not exist outside it.

## 6. The condition

Click the **⊕** below the last variable, type `condition`, and pick **Condition** (under
**Control**). The canvas now shows two branches: **True** on the left and **False** on the right.

| Box    | Value                                            |
| ------ | ------------------------------------------------ |
| left   | expression: `empty(body('Get_items')?['value'])` |
| middle | **is equal to**                                  |
| right  | type `true` — plain text, not an expression      |

True means that the lookup found nothing, so the key is new.

## 7. If yes — start the thread

Add five actions in the **True** branch, in this order. Use the **⊕** _inside_ that branch, not the
one below the whole condition.

To add a **Set variable**: **⊕** → type `set variable` → pick **Set variable**. Choose the variable
in the **Name** dropdown and put the expression in the **Value** box.

**a. Set variable**

| Field | Value                                 |
| ----- | ------------------------------------- |
| Name  | `Badges`                              |
| Value | expression: `triggerBody()?['badge']` |

**b. Set variable**

| Field | Value                                  |
| ----- | -------------------------------------- |
| Name  | `Parent`                               |
| Value | expression: `triggerBody()?['parent']` |

This is the copy that the flow keeps. It ignores the `parent` of later calls.

**c. Post card in a chat or channel**

**⊕** → type `post card` → pick **Post card in a chat or channel**. Check that it is not
**DEPRECATED**.

| Field         | Value                |
| ------------- | -------------------- |
| Post as       | **Flow bot**         |
| Post in       | **Channel**          |
| Team          | your team            |
| Channel       | your channel         |
| Adaptive Card | the expression below |

**Team** and **Channel** appear only after **Post in** is set to Channel.

Put this in **Adaptive Card** as an expression, on one line:

```
replace(variables('Parent'), ',"{{BADGES}}"', if(empty(variables('Badges')), '', concat(',', variables('Badges'))))
```

The card is already finished JSON. Do not wrap it in `json()` or `string()`.

**d. Set variable**

| Field | Value                                           |
| ----- | ----------------------------------------------- |
| Name  | `ParentMessageId`                               |
| Value | **Message ID**, from the step above — see below |

Do not type this one. Click the **Value** box, press **/**, and pick **Message ID** under **Post card
in a chat or channel**.

**e. Create item**

**⊕** → type `create item` → pick **Create item** (SharePoint).

| Field        | Value                                      |
| ------------ | ------------------------------------------ |
| Site Address | the same site as step 4                    |
| List Name    | `E2E Threads`                              |
| Title        | expression: `triggerBody()?['key']`        |
| MessageId    | expression: `variables('ParentMessageId')` |
| Parent       | expression: `variables('Parent')`          |
| Badges       | expression: `variables('Badges')`          |

`MessageId`, `Parent` and `Badges` appear only after **List Name** is set. If they are missing, the
columns do not exist: go back to step 1.

## 8. If no — join the thread

Add five actions in the **False** branch, in this order.

**a. Set variable**

| Field | Value                                                          |
| ----- | -------------------------------------------------------------- |
| Name  | `ParentMessageId`                                              |
| Value | expression: `first(body('Get_items')?['value'])?['MessageId']` |

**b. Set variable**

| Field | Value                                                       |
| ----- | ----------------------------------------------------------- |
| Name  | `Parent`                                                    |
| Value | expression: `first(body('Get_items')?['value'])?['Parent']` |

This is the **stored** card. Do not read `triggerBody()?['parent']` here: the suite that finishes
last would overwrite the parent, and no error would show it.

**c. Set variable**

| Field | Value                |
| ----- | -------------------- |
| Name  | `Badges`             |
| Value | the expression below |

```
if(empty(triggerBody()?['badge']), first(body('Get_items')?['value'])?['Badges'], if(empty(first(body('Get_items')?['value'])?['Badges']), triggerBody()?['badge'], concat(first(body('Get_items')?['value'])?['Badges'], ',', triggerBody()?['badge'])))
```

It means:

- no badge in this call: keep the stored badges;
- no stored badges: use this one;
- both: join them with a comma. A comma is only ever **between** two badges, so the JSON stays valid.

Paste it on one line. The editor accepts line breaks, but it is easy to lose a bracket.

**d. Update an adaptive card in a chat or channel**

**⊕** → type `update an adaptive card` → pick **Update an adaptive card in a chat or channel**.

| Field         | Value                                      |
| ------------- | ------------------------------------------ |
| Post as       | **Flow bot**                               |
| Post in       | **Channel**                                |
| Team, Channel | the same as step 7c                        |
| Message ID    | expression: `variables('ParentMessageId')` |
| Adaptive Card | the same `replace(…)` line as step 7c      |

This adds the new badge to the existing parent message.

**e. Update item**

**⊕** → type `update item` → pick **Update item** (SharePoint).

| Field        | Value                                                   |
| ------------ | ------------------------------------------------------- |
| Site Address | the same site as step 4                                 |
| List Name    | `E2E Threads`                                           |
| Id           | expression: `first(body('Get_items')?['value'])?['ID']` |
| Title        | expression: `triggerBody()?['key']`                     |
| Parent       | expression: `variables('Parent')`                       |
| Badges       | expression: `variables('Badges')`                       |

**Update item** rewrites the whole row, so you must give `Title` and `Parent` again even though they
did not change.

Click **Save** in the top bar. Then click the trigger box, **When a Teams webhook request is
received**, and copy its **HTTP POST URL**. Steps 10 and 11 need it.

## 9. Reply with each card

Use the **⊕** below the whole condition, where the two branches join again, **not** one inside a
branch. Type `apply to each` and pick **Apply to each** (under **Control**).

In its **Select an output from previous steps** box, put this expression:

```
triggerBody()?['cards']
```

Use the whole list, never `cards[0]`: the announce sends an empty list, and `cards[0]` would fail.

Click the Apply to each box → **Settings** tab, and leave **Concurrency Control** **off**. The loop
then posts one card at a time, in order. This is not the same setting as the trigger's in step 3.

Click the **⊕** inside the loop, type `reply with an adaptive`, and pick **Reply with an adaptive card
in a channel**.

| Field         | Value                                        |
| ------------- | -------------------------------------------- |
| Post as       | **Flow bot**                                 |
| Post in       | **Channel**                                  |
| Team, Channel | the same as step 7c                          |
| Message ID    | expression: `variables('ParentMessageId')`   |
| Adaptive Card | expression: `string(items('Apply_to_each'))` |

`items('Apply_to_each')` contains the name of the loop, with underscores for spaces. If you rename
the loop, change it here too.

Click **Save**.

## 10. Test it with two probes

Send two calls with one key. The first creates a parent. The second adds a badge and a reply.

In a terminal, use the **HTTP POST URL** from step 8, and a key of your own so that you do not join a
real thread:

```bash
KEY="probe-$(date -u +%Y%m%d-%H%M%S)"
URL='<HTTP POST URL>'
```

**Probe 1 — the announce.** Empty `badge`, empty `cards`:

```bash
cat > /tmp/probe-announce.json <<JSON
{
  "key": "$KEY",
  "parent": "{\"type\":\"AdaptiveCard\",\"version\":\"1.5\",\"body\":[{\"type\":\"TextBlock\",\"text\":\"probe — parent\",\"weight\":\"Bolder\"},{\"type\":\"FactSet\",\"facts\":[{\"title\":\"Run\",\"value\":\"$KEY\"}]},{\"type\":\"Container\",\"items\":[{\"type\":\"TextBlock\",\"text\":\"Finished\",\"isSubtle\":true},\"{{BADGES}}\"]}]}",
  "badge": "",
  "cards": []
}
JSON

curl -s -X POST -H 'content-type: application/json' --data @/tmp/probe-announce.json "$URL"
```

Expect **probe — parent** in the channel, with a **Run** fact and a **Finished** label with nothing
after it. If it is not there, fix that first. A `202` only proves that the request arrived.

**Probe 2 — the result.** Same key, but a **different** parent. The flow must ignore it and show the
stored one.

```bash
cat > /tmp/probe-result.json <<JSON
{
  "key": "$KEY",
  "parent": "{\"type\":\"AdaptiveCard\",\"version\":\"1.5\",\"body\":[{\"type\":\"TextBlock\",\"text\":\"probe — THIS TITLE MUST NOT APPEAR\",\"weight\":\"Bolder\"},{\"type\":\"FactSet\",\"facts\":[{\"title\":\"Run\",\"value\":\"$KEY\"}]},{\"type\":\"Container\",\"items\":[{\"type\":\"TextBlock\",\"text\":\"Finished\",\"isSubtle\":true},\"{{BADGES}}\"]}]}",
  "badge": "{\"type\":\"Badge\",\"text\":\"Regular\",\"style\":\"Good\",\"appearance\":\"Filled\",\"shape\":\"Rounded\",\"tooltip\":\"248 passed · 0 failed · 41m 0s\"}",
  "cards": [
    { "type": "AdaptiveCard", "version": "1.5",
      "body": [{ "type": "TextBlock", "text": "probe — reply" }] }
  ]
}
JSON

curl -s -X POST -H 'content-type: application/json' --data @/tmp/probe-result.json "$URL"
```

Expect three things:

1. A green **Regular** badge after **Finished**.
2. **probe — reply** as a reply under the parent. If a _second_ parent appears instead, the lookup
   does not match: see [When something goes wrong](#when-something-goes-wrong).
3. The title is still **probe — parent**. If it changed, step 8b reads the sent card instead of the
   stored one.

To see a second badge appear, send probe 2 again with `Slow` instead of `Regular`.

## 11. Point the suite at it

**Go to** <https://github.com/openbraininstitute/obi-e2e/settings/secrets/actions> → **New repository
secret**. Name it `MS_TEAMS_WEBHOOK_URI` and paste the **HTTP POST URL**.

The workflows already read this secret and set `TEAMS_LAYOUT: thread`, so no YAML change is needed:
[`e2e.yml`](../.github/workflows/e2e.yml) announces and posts,
[`e2e-slow.yml`](../.github/workflows/e2e-slow.yml) only posts, and
[`perf.yml`](../.github/workflows/perf.yml) announces and posts. Without `TEAMS_LAYOUT=thread`, the
script sends a shape that this flow cannot read, and nothing is posted.

**A missing secret does not fail the run.** The script prints `MS_TEAMS_WEBHOOK_URI is not set` and
exits 0, so CI stays green and no card appears. Check that one real run posts before you delete an
old secret.

### Post from your machine

Put the URL in `.env.staging.local`, never in `.env`, which is committed. Set a thread key, because
the flow answers `202` to a call without a key and posts nothing:

```bash
bun run test
TEAMS_THREAD_KEY="local-$(date -u +%Y%m%d-%H%M%S)" bun run notify
```

This posts to the real channel. For the performance card from `bun run perf`, use
`bun run notify --perf`. Add `--start` to announce its thread first, with the same key. In CI that key
is `perf-<run id>-<environment>`.

# Reference

## Tagging people when a run cannot be paid for

When the lab has no credits, the run stops, but there is no bug to find. The card can mention the
people who can add credits. It mentions them **only** in this case, never for ordinary failures.

**Go to** <https://github.com/openbraininstitute/obi-e2e/settings/variables/actions> → **Variables**
tab → **New repository variable**. Name it `TEAMS_ALERT_MENTIONS`. The value is a list of
`Name <sign-in address>`, separated by commas:

```
Ada Lovelace <ada@example.org>, Alan Turing <alan@example.org>
```

- The address is the one the person uses to sign in to Teams, not a nickname.
- Use a repository _variable_, not a secret. You cannot read a secret back, so you would have to
  retype the whole list to add one person.
- Both workflows already pass the variable. On your machine, put the same line in
  `.env.staging.local`.
- If the variable is not set, nobody is mentioned.
- Mentions work only when a flow posts the card. A legacy webhook shows `<at>Ada</at>`.

## Limits worth knowing

- **28 KB per message.** Every card from this repository stays under 25 KB.
- **The request is larger than one card**, about 32 KB, because `thread` sends everything at once. A
  legacy connector webhook refuses more than 28 KB. The Workflows trigger is a Power Automate
  endpoint and allows far more. [Connectors are being retired][retirement] anyway.
- **Four requests per second.** `thread` sends one request, and the flow posts the replies one by
  one.
- **Charts need a desktop client.** Mobile clients do not show them, but the numbers stay.

## When something goes wrong

**Go to** <https://make.powerautomate.com/manage/flows> → your flow → the newest run under **28-day
run history**. Each step shows its real inputs and outputs. Read them before you change anything.

| What you see                                       | What it means                                                                                                             |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| No webhook trigger in the trigger list             | You are in the channel's **Build from scratch** dialog, which does not have it. Use the link in step 2.                   |
| `SharePoint Site Address '…' is not valid`         | You typed a URL in a dropdown. Pick a `*.sharepoint.com/sites/…` site from the list. See step 4.                          |
| `Failed to retrieve dynamic outputs … 'GetTable'`  | The Site Address is a library or folder URL. It must stop after `/sites/<name>`. See step 4.                              |
| List Name says "No items"                          | The list does not exist on that site, or the dropdown is cached. Create the list, then reload the page.                   |
| Save is greyed out                                 | A flow needs an action. Add step 4 first.                                                                                 |
| The action asks for unfamiliar fields              | You picked a DEPRECATED action. Use [these three](#avoid-the-deprecated-actions).                                         |
| It says it sent, but the channel is empty          | A `202` only means that the request arrived. Read the run history.                                                        |
| Nothing arrives, run history empty                 | Wrong URL, or the flow is off.                                                                                            |
| Runs green, card is blank                          | An expression was typed as text. Enter it on the **Expression** tab.                                                      |
| A literal `{{BADGES}}` on the card                 | The `replace` did not match. The text must be exactly `,"{{BADGES}}"`, no spaces. A pretty-printed parent does not match. |
| A second parent instead of a reply                 | `Get items` found nothing. Check that both calls sent the same `key`, and that `Create item` ran.                         |
| Every call creates a new thread                    | The Filter Query is plain text. It must be `Title eq '@{triggerBody()?['key']}'` — keep the `@{…}` and the OData quotes.  |
| The parent's facts change when the slow suite ends | Step 8b reads `triggerBody()?['parent']`. It must read the stored `Parent`.                                               |
| One badge, replaced each time                      | Step 8e does not write `Badges` back, so every call starts empty.                                                         |
| Badges run together, or start with a comma         | The step 8c expression was shortened. It must skip the comma when either side is empty.                                   |
| The card breaks after an update, or shows `<div>`  | `Parent` or `Badges` has rich text on. Set both to **Plain text**. Existing rows keep their HTML, so clear them.          |
| Only the parent posts, no replies                  | The loop input is wrong. It must be `triggerBody()?['cards']`, the whole list.                                            |
| Cards arrive out of order                          | **Apply to each** has Concurrency Control on. Turn it off.                                                                |
| No thread                                          | `TEAMS_LAYOUT` is not set to `thread`.                                                                                    |
| A `413`                                            | The payload is over the endpoint's limit. See [Limits worth knowing](#limits-worth-knowing).                              |
| Nothing posts, and CI is green                     | `MS_TEAMS_WEBHOOK_URI` is not set. The script says so in the log and exits 0.                                             |
| Names show as `<at>Ada</at>`                       | A legacy webhook posted the card, not a flow.                                                                             |

## The other layouts

These layouts need no flow: any endpoint that accepts an Adaptive Card message works. They do not
create threads or announce runs, and they do not work with the flow above.

| `TEAMS_LAYOUT` | What happens                               |
| -------------- | ------------------------------------------ |
| `split`        | one request per card, each its own message |
| unset          | one message with everything                |

Microsoft Graph can create threads without Power Automate, but it needs an app registration and the
`ChannelMessage.Send` permission. That is the reason for using a flow.

## Where everything lives

| What                              | URL                                                                                                   |
| --------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Your flows, and their run history | <https://make.powerautomate.com/manage/flows>                                                         |
| Create a flow (start here)        | <https://make.powerautomate.com/create>                                                               |
| Teams                             | <https://teams.microsoft.com>                                                                         |
| Find your SharePoint site         | <https://www.microsoft365.com>                                                                        |
| The repository's secrets          | <https://github.com/openbraininstitute/obi-e2e/settings/secrets/actions>                              |
| The repository's variables        | <https://github.com/openbraininstitute/obi-e2e/settings/variables/actions>                            |
| Teams actions reference           | <https://learn.microsoft.com/en-us/connectors/teams/>                                                 |
| SharePoint actions reference      | <https://learn.microsoft.com/en-us/connectors/sharepointonline/>                                      |
| Expression functions              | <https://learn.microsoft.com/en-us/azure/logic-apps/workflow-definition-language-functions-reference> |
| Preview a card's JSON             | <https://adaptivecards.microsoft.com/designer>                                                        |

[retirement]: https://devblogs.microsoft.com/microsoft365dev/retirement-of-office-365-connectors-within-microsoft-teams/
