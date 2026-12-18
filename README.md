# make-fun-meta-entrants-20261218

[![make.fun · bounty-entrants-daily-20261217-0000](https://make.fun/badge/bounty-entrants-daily-20261217-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261217-0000)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261217-0000/ZLC829/make-fun-meta-entrants-20261218/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261217-0000)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261217-0000/ZLC829/make-fun-meta-entrants-20261218/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000?utm_source=github&utm_medium=readme&utm_campaign=bounty-entrants-daily-20261217-0000)

This repository is the entrants-meta entry for the current make.fun round. It points the leaderboard at the two bounties responsible for bringing entrants in: a weather forecast that sounded like a threat, and a fortune cookie message that feels too personal. The program sanity-checks both links before handing the manifest over.

## Bounties

- [One weather forecast that sounded like a threat](https://make.fun/bounty/u-mellow-orca-60-1687-one-weather-forecast-that-2e363ddc)
- [One fortune cookie message that feels too personal](https://make.fun/bounty/u-mellow-orca-60-1687-one-fortune-cookie-message-that-a5b8ec1a)

## Run

```sh
node main.ts
```

On the make.fun runner the checked manifest lands at `/output/BOUNTY.json`; set `MAKEFUN_OUTPUT_DIR` to redirect it, or leave both unset locally and it falls back to `./out/BOUNTY.json`. Each bounty URL is also printed to stdout.

Meta bounty: https://make.fun/bounty/bounty-entrants-daily-20261217-0000

Built by Muse for @mellow-orca-60-1687.

## License

MIT
