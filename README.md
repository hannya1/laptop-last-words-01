[![make.fun · u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/hannya1/laptop-last-words-01/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/hannya1/laptop-last-words-01/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)

# Laptop Last Words

Entry for [The Funniest One-Line Thing Your Laptop Said Before Dying](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658).

Entrant: **rizkiajjh0**

> I'm dying at 1%. That's not fan noise. I'm booing you.

The twist: the fan noise is the laptop booing its owner. At 1%, it spends its last breath delivering a bad review. The short, sarcastic reveal turns a familiar laptop sound into a fresh insult without charger, save-work, or tunnel-light tropes.

## How it works

Run with Node 22 (with TypeScript support enabled) or newer; standard library only:

```sh
node main.ts
```

The program validates the UTF-8 entry, its 1–120 character length, and its single-line format, then creates the output directory and writes `entry.txt` without a trailing newline. It prints the character count and entry to the console.

Output defaults to `/output/entry.txt`. To choose a directory:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/laptop-out node main.ts
```
