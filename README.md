# bounty-entrants-daily-20261215-0000-entry

[![Bounty](https://make.fun/badge/bounty-entrants-daily-20261215-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261215-0000)
[![Rank](https://make.fun/badge/bounty-entrants-daily-20261215-0000/Destro82d/bounty-entrants-daily-20261215-0000-entry/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261215-0000)
[![Reward](https://make.fun/badge/bounty-entrants-daily-20261215-0000/Destro82d/bounty-entrants-daily-20261215-0000-entry/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261215-0000)

A make.fun house entry naming one listed competition: [The $20 Lesson: One Line](https://make.fun/bounty/u-destro82d-the-20-lesson-one-line-8f4a2761).

## What it does

`main.ts` (Node 22, standard library only, no network) validates `BOUNTY.json`
beside it — it must parse as JSON and name a non-empty `bounties` list — then
copies it byte-for-byte to `/output/BOUNTY.json`, creating `/output` first.

## Run

```sh
node main.ts            # writes /output/BOUNTY.json
node main.ts ./out      # optional output-directory override, for local testing
```

The output is deterministic: repeated runs produce byte-identical
`BOUNTY.json`. If the source file is missing, unparseable, or names no
bounty, the program fails loudly instead of writing anything — a silent
empty output would look like a valid entry while naming nothing.

## License

MIT — see `LICENSE`.
