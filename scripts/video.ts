#!/usr/bin/env bun

/**
 * Records films, and joins the clips into one video.
 *
 * `bun run test:video <scenario folder>` films the scenario's `video-recording.ts` into its own
 * folder: test-results/videos/<scenario>/<date-time>/<scenario>.mov. A run writes only in its own
 * folder and deletes nothing else, so earlier takes stay and two films can record at once.
 *
 * With `--project=<name>` it records the tests of that project instead: one clip per test in
 * <run folder>/tests/<test>/, joined per spec into <run folder>/<spec>.mov.
 *
 * Formats:
 *   mov, mp4   H.264, scaled to 1920x1080. Needs an ffmpeg with libx264 on PATH
 *              (`brew install ffmpeg`), because the one Playwright ships cannot decode VP9.
 *   webm       Playwright's own file at the size of the page (1512x850). Needs no other ffmpeg.
 *
 * Usage: bun scripts/video.ts [--format=mov|mp4|webm] [playwright test arguments]
 *        bun scripts/video.ts --join[=<run folder>]   joins the clips of a run again without
 *                                                     recording; default: the latest run
 *
 * Set E2E_VIDEO_SIZE=2560x1440 to change the video size for one run. Each film sets its own pace
 * (`film()` in fixtures/recording).
 */

import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';

import { videoSize } from '@fixtures/recording';

/** Parent folder of all run folders. */
const ROOT = 'test-results/videos';
const RESULTS = 'results.json';

type Attachment = { name: string; path?: string };
type Spec = { file: string; tests: { results: { attachments: Attachment[] }[] }[] };
type Suite = { suites?: Suite[]; specs?: Spec[] };

/** The parts of Playwright's JSON report that this script reads. */
export type Results = { suites: Suite[] };

/** Returns the video paths of each spec file, in the order of the report. */
export function videosBySpec(results: Results): Map<string, string[]> {
  const videos = new Map<string, string[]>();
  const walk = (suite: Suite): void => {
    for (const spec of suite.specs ?? []) {
      for (const test of spec.tests) {
        for (const result of test.results) {
          for (const attachment of result.attachments) {
            if (attachment.name !== 'video' || !attachment.path) continue;
            const list = videos.get(spec.file) ?? [];
            list.push(attachment.path);
            videos.set(spec.file, list);
          }
        }
      }
    }
    suite.suites?.forEach(walk);
  };
  results.suites.forEach(walk);
  return videos;
}

/**
 * Returns the video name for a spec or film file.
 *
 * `scenarios/site/footer/footer.spec.ts` gives `site-footer-footer`, and
 * `scenarios/workflows/build-synaptome/video-recording.ts` gives `workflows-build-synaptome`.
 */
export function videoName(file: string): string {
  return file
    .replace(/^scenarios\//, '')
    .replace(/\/video-recording\.ts$/, '')
    .replace(/\.spec\.ts$/, '')
    .replaceAll('/', '-');
}

/** Adds `--project=video` unless the arguments name a project. */
export function withProject(args: string[]): string[] {
  const picked = args.some((arg) => arg === '--project' || arg.startsWith('--project='));
  return picked ? args : ['--project=video', ...args];
}

/**
 * Returns the folder for one run: `<scenario>/<start time, to the second>`.
 *
 * A run of several scenarios, or without a scenario path, uses `run` as its name.
 */
export function runFolder(test: string[], startedAt: Date): string {
  const scenarios = test.filter((arg) => arg.startsWith('scenarios/'));
  const [only] = scenarios;
  const name = scenarios.length === 1 && only ? videoName(only.replace(/\/+$/, '')) : 'run';
  const stamp = startedAt.toISOString().slice(0, 19).replaceAll(':', '-');
  return path.join(ROOT, name, stamp);
}

/** Returns the newest run folder that has results. `--join` without a folder uses it. */
function latestRun(): string {
  const runs = fs.existsSync(ROOT)
    ? fs
        .readdirSync(ROOT, { recursive: true, encoding: 'utf8' })
        .filter((entry) => path.basename(entry) === RESULTS)
        .map((entry) => path.join(ROOT, path.dirname(entry)))
        .filter((dir) => !dir.includes(`${path.sep}tests${path.sep}`))
    : [];
  const latest = runs.toSorted((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0];
  if (!latest) throw new Error(`No run to join: no ${RESULTS} under ${ROOT}.`);
  return latest;
}

/** Supported video formats. The first one is the default. */
export const FORMATS = ['mov', 'mp4', 'webm'] as const;

/** One of the supported video formats. */
export type Format = (typeof FORMATS)[number];

/** Splits the command line into this script's own options and the arguments for Playwright. */
export function parseArgs(argv: string[]): {
  format: Format;
  join: boolean | string;
  test: string[];
} {
  let format: Format = FORMATS[0];
  let join: boolean | string = false;
  const test: string[] = [];
  for (const arg of argv) {
    if (arg === '--join') join = true;
    else if (arg.startsWith('--join=')) join = arg.slice('--join='.length);
    else if (arg.startsWith('--format=')) {
      const asked = arg.slice('--format='.length);
      if (!FORMATS.includes(asked as Format)) {
        throw new Error(`--format takes ${FORMATS.join(' or ')}, not "${asked}".`);
      }
      format = asked as Format;
    } else test.push(arg);
  }
  return { format, join, test };
}

/**
 * Encodes a joined webm as H.264 at the video size, then deletes the webm.
 *
 * - `lanczos` keeps text edges sharp when scaling up.
 * - `crf 18` has no visible quality loss for a screen recording.
 * - `yuv420p` is the pixel format every player can decode.
 * - `faststart` lets a player start before the whole file is downloaded.
 */
function encode(webm: string, format: 'mov' | 'mp4'): string {
  const encoder = Bun.which('ffmpeg');
  if (!encoder) {
    throw new Error(
      `A ${format} needs an ffmpeg with libx264 on PATH (\`brew install ffmpeg\`): ` +
        'the one Playwright ships cannot decode the VP9 it recorded. --format=webm needs none.'
    );
  }
  const out = webm.replace(/\.webm$/, `.${format}`);
  const { width, height } = videoSize();
  const run = Bun.spawnSync(
    [
      encoder,
      '-y',
      '-loglevel',
      'error',
      '-i',
      webm,
      '-vf',
      `scale=${width}:${height}:flags=lanczos`,
      '-c:v',
      'libx264',
      '-preset',
      'slow',
      '-crf',
      '18',
      '-pix_fmt',
      'yuv420p',
      '-movflags',
      '+faststart',
      out,
    ],
    { stdio: ['ignore', 'inherit', 'inherit'] }
  );
  if (run.exitCode !== 0) throw new Error(`ffmpeg could not encode ${webm} as ${format}`);
  fs.rmSync(webm);
  return out;
}

/** Returns the ffmpeg on PATH, or the one that Playwright installed with its browsers. */
function ffmpeg(): string {
  const onPath = Bun.which('ffmpeg');
  if (onPath) return onPath;
  // Limit: only the macOS and Linux cache folders. Windows uses %LOCALAPPDATA%.
  const cache =
    process.env.PLAYWRIGHT_BROWSERS_PATH ??
    path.join(
      os.homedir(),
      process.platform === 'darwin' ? 'Library/Caches/ms-playwright' : '.cache/ms-playwright'
    );
  const dir = fs
    .readdirSync(cache)
    .filter((name) => name.startsWith('ffmpeg-'))
    .toSorted()
    .at(-1);
  const bin =
    dir && fs.readdirSync(path.join(cache, dir)).find((name) => name.startsWith('ffmpeg-'));
  if (!dir || !bin) throw new Error('No ffmpeg found. Install one, or run `bun run browsers`.');
  return path.join(cache, dir, bin);
}

/** Joins the clips of each spec into one video. No re-encoding: all clips have the same size. */
function stitch(format: Format, out: string): void {
  const resultsFile = path.join(out, RESULTS);
  if (!fs.existsSync(resultsFile)) {
    console.log(`\n  video  nothing to join: the run wrote no ${resultsFile}`);
    return;
  }
  const results = JSON.parse(fs.readFileSync(resultsFile, 'utf8')) as Results;
  const bySpec = videosBySpec(results);
  if (bySpec.size === 0) {
    console.log(`\n  video  nothing to join: the run recorded no test (see ${out}/tests)`);
    return;
  }
  for (const [file, videos] of bySpec) {
    const target = path.join(out, `${videoName(file)}.webm`);
    const list = `${target}.txt`;
    fs.writeFileSync(list, videos.map((video) => `file '${video}'\n`).join(''));
    const run = Bun.spawnSync(
      [
        ffmpeg(),
        '-y',
        '-loglevel',
        'error',
        '-f',
        'concat',
        '-safe',
        '0',
        '-i',
        list,
        '-c',
        'copy',
        target,
      ],
      { stdio: ['ignore', 'inherit', 'inherit'] }
    );
    fs.rmSync(list);
    if (run.exitCode !== 0) throw new Error(`ffmpeg could not join the videos of ${file}`);
    const video = format === 'webm' ? target : encode(target, format);
    console.log(`\n  video ${video}  (${videos.length} tests)`);
  }
}

if (import.meta.main) {
  const { format, join, test } = parseArgs(process.argv.slice(2));
  if (join) {
    stitch(format, typeof join === 'string' ? join : latestRun());
    process.exit(0);
  }
  const out = runFolder(test, new Date());
  fs.mkdirSync(out, { recursive: true });
  console.log(`\n  video  this run writes to ${out}\n`);
  const run = Bun.spawnSync(
    [
      'bun',
      '--bun',
      'playwright',
      'test',
      '--output',
      path.join(out, 'tests'),
      ...withProject(test),
    ],
    {
      stdio: ['inherit', 'inherit', 'inherit'],
      env: {
        ...process.env,
        E2E_VIDEO: '1',
        E2E_RESULTS_FILE: path.join(out, RESULTS),
        // Keep the report in the run folder and do not open it: its server would block this script.
        PLAYWRIGHT_HTML_OUTPUT_DIR: path.join(out, 'report'),
        PLAYWRIGHT_HTML_OPEN: 'never',
      },
    }
  );
  stitch(format, out);
  process.exit(run.exitCode);
}
