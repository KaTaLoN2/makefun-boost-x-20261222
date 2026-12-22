# Boost X entry, round of 22 December 2026

![bounty](https://make.fun/badge/boost-x-daily-20261222-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261222-2000/KaTaLoN2/makefun-boost-x-20261222/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261222-2000/KaTaLoN2/makefun-boost-x-20261222/reward.svg)

[make.fun](https://make.fun) runs this daily bounty for the fifty
best quote posts of its newest X posts:
https://make.fun/bounty/boost-x-daily-20261222-2000

Four quotes, one hour apart, each submitted as soon as it is live.
`POSTS.json` is the running list.

`main.ts` (Node 22, standard library only) checks the list — a single
author, no repeats, never make.fun itself — and writes a summary:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
