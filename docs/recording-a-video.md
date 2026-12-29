# Recording a video

How to make a video of the web app from a scenario folder: from a fresh clone to a finished file. It
works for every section (`site`, `virtual-labs`, `data`, `workflows`, or a new one).

A video is called a **film**. It is one test that shows a whole journey in one take, with a visible
pointer and a set pace. To record a film that already exists, do step 1, then go to
[Record a film that already exists](#record-a-film-that-already-exists).

## 1. Set up (once)

```bash
git clone git@github.com:openbraininstitute/obi-e2e && cd obi-e2e
make setup
```

`make setup` installs Bun, the packages, Chromium and ffmpeg, and creates `.env.staging.local`. You
can run it again safely.

Fill in the QA user and `LAB_ID` in `.env.staging.local`. Ask a maintainer for the values.

## 2. Sign in

```bash
make auth
```

This saves a session for `/e2e-film`, which opens the app to write the film. The session lasts 60
minutes: if the app shows a log-in page, run `make auth` again. The recording itself does not need
this step, because it signs in by itself.

## 3. Make the film

1. Create a folder: `scenarios/<section>/<name>/`.
2. In that folder, write the storyboard, `video-recording.md`. It describes the video scene by scene.
   See the [keywords](#storyboard-keywords-video-recordingmd) and
   [a small example](#a-small-storyboard).
3. In Claude Code, create the film script, `video-recording.ts`, from the storyboard:

   ```
   /e2e-film scenarios/<section>/<name>
   ```

4. Record it:

   ```bash
   bun run test:video scenarios/<section>/<name>
   ```

## 4. Find the video

`test-results/videos/<section>-<name>/<date-time>/<section>-<name>.mov`

Each recording has its own folder, so it never overwrites an earlier one. The time is in UTC.

## Storyboard keywords (`video-recording.md`)

| Keyword                            | What it does                                                                                   |
| ---------------------------------- | ---------------------------------------------------------------------------------------------- |
| `# Title` + one paragraph          | Who the video is for and what they should learn.                                               |
| `Pace: 2 seconds`                  | How long each click or keypress stays on screen. This is the only timing setting.              |
| `User:`                            | Who is signed in: `public` (signed out), `authenticated`, or `credits` (can launch paid runs). |
| `Seed: seed.json`                  | The file with the form values, if there is one.                                                |
| `## Scene name`                    | Starts a new scene. The name is in the report, not in the video.                               |
| `Steps:`                           | The actions in this scene, in order.                                                           |
| `Show:`                            | What must be on screen before the film continues. The film waits for it.                       |
| `Point at "X" as "Title": "words"` | Shows a popup with an arrow to X for a few seconds.                                            |
| `Focus on "X"`                     | Zooms in on X. Add `, close` or `, wide` to change how much. `"A" and "B"` frames both.        |
| `Pull back`                        | Zooms out to the whole screen.                                                                 |
| `Scroll to "X"`                    | Scrolls smoothly until X is in view.                                                           |

## Examples

### Record a film that already exists

```bash
bun run test:video scenarios/workflows/simulate-paired-neurons
bun run test:video scenarios/workflows/simulate-microcircuit-layer-4
bun run test:video scenarios/workflows/simulate-whole-brain-male-cns
```

Each folder also has a finished storyboard (`video-recording.md`) that you can copy.

### A small storyboard

An example for a new film in `scenarios/site/pricing/`. Nobody has recorded it yet, so check the
words against the real page first.

```markdown
# Pricing page

A short tour of the pricing page for a new visitor: the plans, and where to
sign up.

Pace: 2 seconds
User: public

## The plans

Steps:

1. Open the pricing page
2. Focus on the plans
3. Point at "Free" as "Start free": "Every new account starts on this plan."
4. Pull back

Show:

- The plan cards
```

Then:

```bash
/e2e-film scenarios/site/pricing                  # in Claude Code: writes video-recording.ts
bun run test:video scenarios/site/pricing         # records it
```

### Record existing tests (no storyboard)

With `--project`, the command records the tests of that project instead of a film. It makes one clip
per test, then joins the clips of each spec into one video.

```bash
bun run test:video --project=public scenarios/site/footer/footer.spec.ts
bun run test:video --project=public --format=mp4 scenarios/site/pricing
```

## Command options

| Option                                          | What it does                                                                        |
| ----------------------------------------------- | ----------------------------------------------------------------------------------- |
| `--format=mp4`                                  | Makes an mp4 instead of a `.mov`.                                                   |
| `--format=webm`                                 | Keeps Playwright's original file (1512x850). Does not need ffmpeg.                  |
| `E2E_VIDEO_SIZE=2560x1440 bun run test:video …` | Changes the video size for one recording. The default is 1920x1080.                 |
| `--project=public` / `private` / `credits`      | Records existing tests instead of a film.                                           |
| `bun scripts/video.ts --join`                   | Joins the clips of the latest recording again. `--join=<run folder>` picks another. |
| `E2E_ENV=production bun run test:video …`       | Records on production instead of staging. Needs `.env.production.local`.            |
