# The Word You'd Delete From the Dictionary

[![make.fun · u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2.svg)](https://make.fun/bounty/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2?utm_source=github&utm_medium=readme&utm_campaign=u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)
[![rank](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/mochhidayah/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/rank.svg)](https://make.fun/bounty/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)
[![reward](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/mochhidayah/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/reward.svg)](https://make.fun/bounty/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2?utm_source=github&utm_medium=readme&utm_campaign=u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)

One word, erased forever. This program picks the funniest word to delete
from the dictionary and writes exactly that word to `/output/entry.txt`.

## The pick

**moist** — the word everyone already hates saying. It lands the joke the
instant you hear it: the sound itself is the punchline, and deleting it
leaves no gap anyone would miss, only relief.

## How it picks

`src/wordbank.ts` holds ten candidate words, each scored on four invented
axes: how funny the word sounds, how absurd the gap it leaves, how instantly
recognisable it is, and how fresh the pick is. `src/picker.ts` ranks them
with weights that mirror the judge's brief — sound first, gap next,
freshness only breaking near-ties — and `main.ts` writes the winner, nothing
else, after checking it against the 1–77 character gate.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt  # moist
```

Node 22+ (type stripping). No dependencies, no network.
