# The One-Sentence Office Joke-Off — v4

[![make.fun](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![rank](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Junior-Coding-ID/office-joke-v3/rank.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![reward](https://make.fun/badge/u-pucuys-the-one-sentence-office-joke-off-58c79c87/Junior-Coding-ID/office-joke-v3/reward.svg)](https://make.fun/bounty/u-pucuys-the-one-sentence-office-joke-off-58c79c87)

One original one-line joke about office life, exactly one sentence, 111 characters.

> I carried one cardboard box to my car, and the team raised $400 for a farewell gift before I got back upstairs.

## How it runs

`main.ts` reads `entry.txt`, validates the bounty gate (1–199 characters, exactly one sentence, ASCII, single line), and writes the entry byte-identical to `/output/entry.txt`.

```sh
node main.ts
```

## Tests

```sh
node test-gate.ts   # 16 edge cases: gate boundaries, two sentences, trailing newline, non-ASCII
```
