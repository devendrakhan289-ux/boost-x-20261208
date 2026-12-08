# makefun-boost-x

[![make.fun · boost-x-daily-20261207-2000](https://make.fun/badge/boost-x-daily-20261207-2000.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261207-2000/devendrakhan289-ux/boost-x-20261208/rank.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261207-2000/devendrakhan289-ux/boost-x-20261208/reward.svg)](https://make.fun/bounty/boost-x-daily-20261207-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261207-2000)

Entry for the [make.fun](https://make.fun/bounty/boost-x-daily-20261207-2000) bounty **Boost make.fun's newest posts on X** (`boost-x-daily-20261207-2000`), submitting 4 public quote posts published by `@ffkksky1201` on X (with each quoted `@makefunai` post liked from the same account).

## Submitted Posts

The 4 quote post URLs listed in `POSTS.json`:

1. https://x.com/ffkksky1201/status/2130176192988983759
2. https://x.com/ffkksky1201/status/2130176368856223921
3. https://x.com/ffkksky1201/status/2130176600675319977
4. https://x.com/ffkksky1201/status/2130176776219595193

## How to run

Requires Node.js 22.18 or later (standard library only, no dependencies to install).

```bash
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates `POSTS.json` from its own directory, ensures the output directory exists, copies `POSTS.json` byte-for-byte to `/output/POSTS.json` (or `$MAKEFUN_OUTPUT_DIR/POSTS.json`), and exits with code `0`. If `POSTS.json` is missing or contains invalid JSON, it prints an error message to stderr and exits with a non-zero code.

## Scoring

Points are counted from public X data when the bounty closes: each repost or quote post of a tracked @makefunai post earns 2 points, and each like earns 1 point. This entry's 4 quote posts and 4 likes are listed in POSTS.json.
