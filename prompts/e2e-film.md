# /e2e-film — write a scenario's film from its storyboard

Usage: `/e2e-film scenarios/<section>/<name>`

A film is `video-recording.ts`, beside the scenario. It is one test that does the whole workflow in
one take, recorded by `bun run test:video`. Its contract is the storyboard, `video-recording.md`, in
the same folder.

The spec tests the scenario. The film shows it. They share steps, but never a file.

## 1. Read the storyboard

If `video-recording.md` does not exist, stop and ask the author for one. It has this shape.
`scenarios/workflows/simulate-paired-neurons/video-recording.md` is a finished example.

```markdown
# <Title>

<Who watches this, and what they should learn from it. One paragraph.>

Pace: 2 seconds
User: credits
Seed: seed.json

## <Scene>

Steps:

1. <What the user does, in order>

Show:

- <What is on screen before the next scene>
```

| Line    | Meaning                                                                                                  |
| ------- | -------------------------------------------------------------------------------------------------------- |
| `Pace:` | How long each click, fill or key press is held on screen before it runs. The only timing setting.        |
| `User:` | The tag, as in a scenario: `credits`, `authenticated` or `public`.                                       |
| `Seed:` | The `seed.json` that fills the form, if there is one.                                                    |
| `## `   | A scene. Its title becomes the `test.step` name in the report. The video does not show it.               |
| `Show:` | What the viewer must see before the film continues. Each line is an assertion, so the film never sleeps. |

Steps can use these camera and callout instructions:

| Step                                           | Meaning                                                                                                                                                                            |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Point at "<element>" as "<title>": "<words>"` | Shows a panel beside the element for a few seconds, with an arrow, the title and the words. The next step starts after it is gone.                                                 |
| `Focus on "<element>"`                         | Zooms in on the element, with some space around it. Add `, close` or `, wide` to change the space. `Focus on "<a>" and "<b>"` frames both. The next steps happen inside this view. |
| `Pull back`                                    | Returns to the whole screen.                                                                                                                                                       |
| `Scroll to "<element>"`                        | Scrolls the element into view smoothly, without moving the camera. `Focus on` does this by itself first.                                                                           |

A film can show more than the scenario checks, such as an extra tab or an open chart.

## 2. Read what exists

- `scenario.md` and its spec. The film follows the same path, so the spec shows how to do each step.
- `fixtures/steps/`, `fixtures/checks/` and `locators/`. Use the same steps and locators as the spec.
  **Never copy a step into the film.** Import it.
- `fixtures/recording/`: `film()`, `lastFrame()`, and the steps that only films use. Specs cannot
  import from here; oxlint refuses it.
- `prompts/e2e-generate.md` §3, for how to sign in with the Playwright CLI.
- `CLAUDE.md`, for the rules every file follows.

## 3. Do the storyboard in the real application

Do every scene with the Playwright CLI, as in `e2e-generate`. Find the words of each `Show:` line on
screen before you write an assertion. If the spec does not have a step, write it from what you saw, by
test id first.

## 4. Write the film

Follow the structure of `scenarios/workflows/simulate-paired-neurons/video-recording.ts`.

**Structure**

- At the top: `const PACE = <Pace>; test.use(film({ pace: PACE }))`. `film()` hides Playwright's action
  captions, so the video shows only the screen, the pointer and the callouts.
- One `test`, with the tag from `User:`, titled `<Title>, in one take`.
- One `test.step` per scene, titled exactly as the scene. Inside it: the steps, then the `Show:` lines
  as `expect` calls.
- At the end: `await lastFrame(page, PACE)`. Playwright waits before each action but not after the last
  one, so this keeps the last picture on screen.
- Set the test timeout to the spec's (`CAMPAIGN_TIMEOUT` for a campaign) plus a few minutes for the
  pauses.

**Instructions in code**

| Storyboard                                     | Code                                                                                                   |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `Point at "<element>" as "<title>": "<words>"` | `await callout(page, <locator>, '<words>', { title, side, align })` from `@fixtures/recording/callout` |
| `Focus on "<element>"`                         | `await focusOn(page, <locator>)` from `@fixtures/recording/camera`. Pass a list of locators for `and`  |
| `, close` or `, wide`                          | `{ framing: 'close' }` or `{ framing: 'wide' }` as the last argument of `focusOn`                      |
| `Pull back`                                    | `await pullBack(page)`                                                                                 |
| `Scroll to "<element>"`                        | `await scrollTo(page, <locator>)`                                                                      |

- Copy the title and words of a callout exactly.
- For a callout, use `side: 'top'` near the bottom of the screen and `align: 'end'` near the right edge.
- Each of these calls resolves when its movement or panel has finished.

**Camera**

- Consecutive `Focus on` steps become one continuous movement. Use `Pull back` only when the viewer
  needs the whole screen again.
- A step can act only on what the camera shows. Anything else fails with "outside of the viewport".
  Before such a step, the storyboard must pull back or focus again.
- If a shared step does several things at once, split it so that the camera can move in between. For
  example, `chooseEntities` is made of `openEntityListing`, `searchEntity`, `pickEntity` and
  `useChosenEntities`. The shared step must still call the smaller ones, so both behave the same.

**Where a step belongs**

| Used by          | Location                                                                   |
| ---------------- | -------------------------------------------------------------------------- |
| this film only   | the film                                                                   |
| several films    | `fixtures/recording/`                                                      |
| the spec as well | `fixtures/steps/`. If it is still in the spec, move it there and import it |

**Limits**

- Never add another sleep.
- If a scene cannot be shown as written, say so. Do not invent a step, and do not weaken a `Show:` line.
- Never change the spec, `scenario.md` or `seed.json` to make the film work. If the product must behave
  differently for the film, you found a bug: report it.

## 5. Record it, then watch it

```bash
bun run test:video scenarios/<section>/<name>                 # test-results/videos/<section>-<name>/<date-time>/<section>-<name>.mov, 1920x1080
bun run test:video --format=mp4 scenarios/<section>/<name>    # or webm
bun run check
```

Watch the video itself; the log is not enough. Check every callout, every `Show:` line, the pointer on
every click, and the last picture.

Report:

- the length of the film and where it is
- each scene and its `test.step`
- each step you added to `fixtures/recording/`
- anything you could not show, and why
