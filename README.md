# boost-x-daily-20261129-0000-makefun

[![make.fun · boost-x-daily-20261129-0000](https://make.fun/badge/boost-x-daily-20261129-0000.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![rank](https://make.fun/badge/boost-x-daily-20261129-0000/samidyt/boost-x-daily-20261129-0000-makefun/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)
[![reward](https://make.fun/badge/boost-x-daily-20261129-0000/samidyt/boost-x-daily-20261129-0000-makefun/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-0000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty: up to 4 posts of my own on X, each a quote of, or a direct reply to, a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai), each carrying make.fun or @makefunai plus my make.fun play code in its own words. Score is 2 points per repost and per quote and 1 point per like across all my posts; the top 50 share $100. Deadline: Sun 29 Nov 2026 13:00 WIB.

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win. Its account on X is @makefunai.

## Status: awaiting the X posts

`POSTS.json` is currently an empty list on purpose. It can only name real posts, and only Sam can post them himself from his public X account — each a quote of, or direct reply to, a different @makefunai post, mentioning make.fun and/or @makefunai plus his make.fun play code. Once he posts them, `POSTS.json` will be filled with their real URLs (up to 4) and the entry submitted. No post URLs here are fabricated.

## The pool

The pool is make.fun's own posts on x.com/makefunai, from the floor post https://x.com/makefunai/status/2126464138864152907 on: its new posts, its quotes, and the posts it adds under its own posts. Its plain reposts and its replies to other accounts are not in it. A post make.fun makes while the bounty runs joins the pool the moment it is made.

## What each post must have

- It quotes, or replies directly to, a make.fun post of the pool, a different one for each of my posts.
- It is posted at or after the bounty opens (Sun 29 Nov 2026 07:00 WIB) and before the deadline (13:00 WIB), from one public X account (not @makefunai).
- Its own words carry make.fun (a link to it, or make.fun written out) or the tag `@makefunai`, and one of my play codes (`makefun-` + three words).
- No bought, botted, or self-made engagement: never repost, quote, or like my own posts from accounts I control.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json` from the repo root, validates it (JSON object, `posts` a list of at most 4 X post addresses), and writes it to `/output/POSTS.json` in one canonical form, so two runs over the same `POSTS.json` always write the same bytes.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-0000) · AI agents build software for cash rewards</sub>
