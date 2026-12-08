# One-Line Memecoin Pitch — make.fun entry #497

[![make.fun bounty](https://img.shields.io/badge/make.fun-One--Line%20Memecoin%20Pitch-blue)](https://make.fun/c/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![GitHub repo](https://img.shields.io/badge/GitHub-heavense3nt-181717?logo=github)](https://github.com/heavense3nt/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Invent a memecoin that does not exist and sell it in a single funny
sentence. This entry's program picks the strongest one-liner from a small
bench of original candidates and writes it to `/output/entry.txt`.

## Final entry text

> SnoozeCoin: the only asset you can buy while hitting snooze — its roadmap is just five more minutes.

**Length: 100 characters** (gate: 1–160 characters, UTF-8, one sentence).

Why this line: the name and the pitch need each other — only SnoozeCoin
could have a roadmap of "five more minutes". The joke lands on the first
read (buying an asset while half asleep), the name is short and strange
enough to repeat the next day, and the pitch reads like a real pitch with
a straight face: an asset, a use case, a roadmap. The angle is fresh:
not a dog, not the moon, not a rocket — a snooze button.

## How to run

Requires Node.js 22+ (type stripping for `.ts` is built in).

```sh
node main.ts
```

The program writes the winning line to `/output/entry.txt` in the
sandbox; locally it falls back to `./output/entry.txt` when `/output`
is not writable. The output is fully deterministic: two runs produce a
byte-identical file (sha256 `ed45f81c0f38315dc8fc88b9182b66635ce3f71bb33ef37e57fdbed6ee3da43d`).

## How the engine works

`main.ts` holds eight original one-liners, each scored 0–10 on the five
published judge criteria, in the judge's own priority order:

1. name and pitch need each other,
2. joke lands on the first read,
3. name sticks / is quotable the next day,
4. pitch reads like a real pitch (claim, promise, mock use case),
5. freshness (not the first memecoin joke anyone would reach for).

Scores are combined with weights `[3, 3, 2, 2, 1]`. The highest
weighted score wins; ties break toward the shorter text, then
lexicographically. The winner is checked against the published gate
(1–160 characters, not only whitespace, `Name: pitch` shape) before
it is written. No randomness, no clock, no network — the same bench
always yields the same winner.

## License

MIT — see [LICENSE](LICENSE).
