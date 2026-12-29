# /e2e-from-video — turn a screen recording into a film

Usage: `/e2e-from-video <video file> [scenarios/<section>/<name>] ["<flags or notes>"]`

A scientist records a demo of a workflow. This command turns it into two files that can repeat the
demo at any time: `video-recording.md` (the storyboard) and `video-recording.ts` (the film).

`scenarios/workflows/simulate-whole-brain-male-cns` was made this way. Read it before you start.

**Keep the actions and their results, not the look.** The design will change. The film must do what
the scientist did, in the same order, and reach the same results: the same circuit, the same values,
the same counts, files and charts. It does not have to look like the recording.

The storyboard is the source, and `/e2e-film` writes the film from it. Keep both in step: if you add a
scene to one, add it to the other.

## 1. Ask what the video does not show

First, ask the scientist these questions in one message. Skip any that the command's notes already
answer.

- **Which feature flags were on?** A flag changes what the app offers, and the video does not show it.
  The film turns on each flag by its key, with `enableFeature` from `@fixtures/steps/feature-flags`. To
  find the key, look up the flag's description in core-web-app, `src/features/feature-flags/flags.ts`.
- **Which deployment was it recorded on?** The URL in the video often shows this.
- **Which parts should be left out?** Always leave out parts outside the app, such as a JupyterHub
  notebook, slides or a title card. Say which ones you saw.

Write the answers at the top of the storyboard, in one or two lines.

## 2. Watch the whole video and list actions and results

Never write a scene from a few frames. Extract one frame every three seconds into a temporary folder,
never into the repository. Combine them four to a picture, and read every picture:

```bash
D="$TMPDIR/frames"; mkdir -p "$D"
ffprobe -v error -show_entries format=duration -of csv=p=0 "<video>"
ffmpeg -v error -i "<video>" -vf "fps=1/3,scale=1200:-1" "$D/f_%03d.png"
ffmpeg -v error -pattern_type glob -i "$D/f_*.png" -vf "scale=1000:-1,tile=2x2:padding=6:color=red" "$D/m_%02d.png"
```

Where much happens quickly, such as a menu, a drag or a panel that opens, look at that part again at
one frame per second (`-ss <start> -to <end> -vf fps=1`).

For each moment, write down in order:

- **The action**, in the scientist's words: what they picked, typed, filtered, named, opened or played.
  Include every value: the circuit, filter values, amplitudes and names.
- **The result**: a count ("71 of 164,606 neurons selected"), a name, a file, a status, or a chart and
  what it plots.

Do not write down positions, colours or layout.

This list is the draft of the storyboard. Compare it with the video once more before you continue. The
most common mistake of this command is a missing action.

## 3. Find or create the scenario and its seed

A film follows the path of a scenario.

- If a scenario already exists for this workflow and these settings, use it.
- If not, create in this order: the folder, `scenario.md`, `seed.json` with the values the video typed
  into the form (circuit, blocks, values, swept values), then the spec with `/e2e-generate`. Run the spec
  until it passes, and only then make the film.

Values in the form belong in the seed. What only the video does to the form, such as renaming its
blocks, belongs in the film: use the `afterFill` option of `runCampaign`.

## 4. Find how to do each action today

The app may have changed since the recording. For each action, find how the app does it now with the
Playwright CLI, signed in and with the flags on. See `CLAUDE.md` → _Browsing the app_. A flag is set by
the `feature-flags` cookie: `{"<key>": true}`.

If a control was moved, renamed or redesigned, use it as it is today, and check that the action still
gives the same result.

Find elements by test id first. If the CLI cannot see an element (a canvas, a popup, a drag handle),
read its component in core-web-app to find its label. Use a screen position only when nothing else
works, because it breaks with the next redesign. In that case, explain in the file where the numbers
come from, and list the element in your report as a missing test id.

If the app can no longer do an action, or its result has changed, tell the scientist. Do not invent a
replacement step.

## 5. Write `video-recording.md`

The format is in `prompts/e2e-film.md` §1. Also follow these rules:

- **Description** under the title: two or three short sentences that say what the scientist does and
  why. No list of steps, no dates, no advertising. Mention any setting the video cannot show, such as a
  feature flag.
- **Language**: simple, clear, conversational English, with verbs such as "pick", "press" and "open". A
  callout is one or two sentences that a scientist would say to a colleague.
- **Scenes**: one per part of the video, in the same order, named as a scientist would name them: "The
  fly circuits", "The 3D player".
- **`Steps:`** describe actions so that they stay true after a redesign: "Give the 3D player the whole
  page", not "Drag the line at the left". Quote the words of a control only when the scientist reads them
  to find it.
- **`Show:`** lines are results: counts, names, statuses, files, or what a chart plots. Never a
  position, a colour or a layout.

## 6. Write and record the film

Follow `prompts/e2e-film.md` from §2 to write `video-recording.ts`. Then record it:

```bash
bun run test:video --format=mp4 scenarios/<section>/<name>
```

Each take gets its own folder, `test-results/videos/<section>-<name>/<date-time>/`, and its path is
printed at the start. Earlier takes and other films are never deleted.

A film that launches a campaign spends the project's credits on every take. Count the takes for your
report.

## 7. Compare with the original

Combine the frames of the film as in §2. Then go through your draft from §2, and check that the film
does every action and reaches every result, in order.

A different look is fine. A missing action, a different order or a different result is not. Correct the
storyboard first, then the film, and record again.

## 8. Finish

```bash
bun run casebook scenarios/<section>/<name>
bun run check
```

Report, in short and simple English:

- the scenes, the length of the film and where it is
- the feature flags it turns on
- the number of takes and the credits spent
- every action from the original that the film leaves out, and why
- every result that came out different
- every element found by position instead of a test id
