# Seminar stress test

This script plays N students who run the three experiments of the UC3M handout (sessions 8 and 9) at
the same time. It then writes a report in plain English. Use it to see whether the platform can
serve a full class.

One student runs 7 simulations (Experiment 1: 2, Experiment 2: 4, Experiment 3: 1) and costs about
70 credits.

## Run it

1. Sign in as the test user: `bun run auth`.
2. Sign in to AWS: `aws sso login --profile staging`. Skip this if you use `--no-aws`.
3. Check the configurations without spending credits: `bun run stress --users 3 --dry-run`.
4. Start the test:

```bash
bun run stress --users 5
bun run stress --users 50 --ramp 120  # 50 students arriving over 2 minutes
```

| Option            | Default | Meaning                                                    |
| ----------------- | ------- | ---------------------------------------------------------- |
| `--users`         | 5       | Number of students                                         |
| `--ramp`          | 60      | Seconds over which they start (0 = all at the same second) |
| `--experiments`   | 1,2,3   | Experiments that each student runs                         |
| `--think`         | 0       | Seconds a student pauses between experiments               |
| `--env`           | staging | `staging` or `production`                                  |
| `--watch-minutes` | 60      | Maximum wait for the simulations after the last launch     |
| `--tail-minutes`  | 5       | Time to watch the machines scale down afterwards           |
| `--dry-run`       |         | Only check the configurations; no project, no credits      |
| `--no-aws`        |         | Skip the AWS part                                          |
| `--keep-project`  |         | Return the credits but keep the project                    |
| `--project`       |         | Use this existing project instead of a new one             |

The AWS CLI writes its login cache under `~/.aws`. In a sandbox that blocks this folder, turn the
sandbox off for the AWS part.

## Project and credits

The run creates its own project in the lab and gives it the credits it needs, plus a margin. When
all simulations have ended, it returns the remaining credits and deletes the project. If some are
still running when the watch time ends, it keeps the project and the report says so.

A new project cannot launch simulations for its first 5 minutes, because the launch system caches
each user's projects for 300 s. The run waits for this. `--project <id>` skips the wait.

Ctrl+C stops new launches, waits for the simulations that were launched, and then cleans up. A
second Ctrl+C exits at once and prints what you must delete by hand.

## What it does

Each student makes the same backend calls as the web app, without a browser:

1. Find the circuit (entitycore).
2. Read its populations, count the grid and press Generate (OBI-ONE).
3. List the simulations (entitycore).
4. Price and launch each simulation (OBI-ONE).

During the run, the script watches:

- the status of every simulation in entitycore, every 10 s, like the app
- the health of OBI-ONE and entitycore, every 15 s
- on AWS, every 15 s: the container of each simulation in `launch_system_executor` (created, image
  pulled, started, stopped, exit code), and the number of EC2 machines

At the end, it reads the CPU and memory use of the services and their databases from CloudWatch, the
request log of entitycore, and the error lines in the service logs.

The output is in `.e2e-runs/stress/<run>/`: `results.json` holds every call with its duration, and
`report.md` is the report. `bun stress/report.ts <results.json>` writes the report again.

It does not test the pages of the web app, because no browser loads them. It also does not test many
accounts: every student is the same test user.
