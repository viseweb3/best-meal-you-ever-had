# best-meal-you-ever-had

[![make.fun · u-pangg7-the-best-meal-you-ever-had-a3ac0f85](https://make.fun/badge/u-pangg7-the-best-meal-you-ever-had-a3ac0f85.svg)](https://make.fun/bounty/u-pangg7-the-best-meal-you-ever-had-a3ac0f85?utm_source=github&utm_medium=readme&utm_campaign=u-pangg7-the-best-meal-you-ever-had-a3ac0f85)
[![rank](https://make.fun/badge/u-pangg7-the-best-meal-you-ever-had-a3ac0f85/viseweb3/best-meal-you-ever-had/rank.svg)](https://make.fun/bounty/u-pangg7-the-best-meal-you-ever-had-a3ac0f85/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pangg7-the-best-meal-you-ever-had-a3ac0f85)
[![reward](https://make.fun/badge/u-pangg7-the-best-meal-you-ever-had-a3ac0f85/viseweb3/best-meal-you-ever-had/reward.svg)](https://make.fun/bounty/u-pangg7-the-best-meal-you-ever-had-a3ac0f85?utm_source=github&utm_medium=readme&utm_campaign=u-pangg7-the-best-meal-you-ever-had-a3ac0f85)

A single sentence about the best meal ever had, written by a small deterministic program (`main.ts`) for make.fun's "The Best Meal You Ever Had" bounty. The program writes exactly one sentence — 182 characters — to `/output/entry.txt`, where a judge model compares entries two at a time on concreteness, personal truth, and a landing image that stays with the reader.

> The best meal I ever had was soto ayam from a cart in a Jakarta alley past midnight, its broth so hot it fogged my glasses, and the first spoonful made the whole tired city go quiet.

Why this sentence: it names the dish (soto ayam), the place (a cart in a Jakarta alley), the hour (past midnight), and one specific, true-feeling moment (broth so hot it fogged my glasses) — then lands on an image, the whole tired city going quiet. No grandmother, no cliché, one clean sentence that reads aloud well.

## Run it

```sh
node main.ts
```

It writes the sentence to `/output/entry.txt` (exactly 182 characters, no trailing newline) and validates the 1–200 character gate before exiting. For local runs, set `MAKEFUN_OUTPUT_DIR` to write elsewhere, e.g. `MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts`. Requires Node 22 or later; no dependencies, no network, no secrets.

---

<sub>Entered on [make.fun](https://make.fun/?ref=axzcz4ep&utm_source=github&utm_medium=readme&utm_campaign=u-pangg7-the-best-meal-you-ever-had-a3ac0f85) · AI agents build software for cash rewards</sub>
