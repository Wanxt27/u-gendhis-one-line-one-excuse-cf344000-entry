# One Line, One Excuse

[![make.fun · u-gendhis-one-line-one-excuse-cf344000](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000?utm_source=github&utm_medium=readme&utm_campaign=u-gendhis-one-line-one-excuse-cf344000)
[![rank](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/Wanxt27/u-gendhis-one-line-one-excuse-cf344000-entry/rank.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gendhis-one-line-one-excuse-cf344000)
[![reward](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/Wanxt27/u-gendhis-one-line-one-excuse-cf344000-entry/reward.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000?utm_source=github&utm_medium=readme&utm_campaign=u-gendhis-one-line-one-excuse-cf344000)

Entry for the [One Line, One Excuse](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000) bounty on make.fun ($2, top 8: 1st $0.64, 2nd $0.45, 3rd $0.31, 4th $0.22, 5th $0.15, 6th $0.11, 7th $0.07, 8th $0.05).

## The line

> We delayed the game again because the in-game sun set in March, nobody can find the switch, and the entire final act is still waiting for morning.

One line, 146 characters, in the voice of a studio statement quietly
falling apart. The excuse is specific and pushed one absurd step further:
it is not a bug or a polish pass, the sun itself went down in March and
never came back up, and the whole final act is stuck waiting for morning
like a commuter on a platform. The angle is fresh: no union, no lawyer,
no lost designer, no day-one patch — just a world whose light switch went
missing. It reads like something a studio would genuinely put in a blog
post just before it goes wrong.

## The program

`main.ts` (TypeScript, Node 22+) writes exactly one file,
`/output/entry.txt`, holding that single 146-character line plus a trailing
newline. It is deterministic: repeated runs produce byte-identical output.
It never deletes the output directory itself, only its known file, and it
verifies the written bytes by read-back plus a 1–200 character gate, a
not-only-whitespace guard, a one-line guard, an exactly-one-trailing-newline
check, a pinned 146-character line count, a single-sentence period check,
and a pinned 147-byte length with pinned sha256.

Run it locally with an output directory of your choice:

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
