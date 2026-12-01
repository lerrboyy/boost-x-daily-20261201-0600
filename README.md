# Boost make.fun's newest posts on X

[![make.fun](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/lerrboyy/boost-x-daily-20261201-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/lerrboyy/boost-x-daily-20261201-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600)

Entry for the [make.fun bounty "Boost make.fun's newest posts on X"](https://make.fun/bounty/boost-x-daily-20261201-0600) ($100, top 50 share). The entry itself is up to four posts on X from [@lerrboyy09_](https://x.com/lerrboyy09_), each a quote of — or a direct reply to — a different one of [@makefunai](https://x.com/makefunai)'s newest posts, each carrying make.fun and the entry's play code. This repository holds the program that validates the list of those posts and hands it to the grader: `main.ts` reads `POSTS.json` from the repository root, checks that it names one to four real X status addresses, and writes a byte-identical copy to `/output/POSTS.json`.

## How to run

Requires Node.js 22.18 or later (Node 24 works too). No dependencies to install — the program uses the standard library only and makes no network requests.

```sh
node main.ts
```

It reads `POSTS.json` next to `main.ts` and writes the validated copy to `/output/POSTS.json`. It exits non-zero with a clear error message when `POSTS.json` is missing, is not valid JSON, or fails validation.

## POSTS.json format

```json
{"posts": ["https://x.com/lerrboyy09_/status/1234567890123456789"]}
```

`posts` is an array of one to four X status addresses (`https://x.com/<handle>/status/<id>`; `twitter.com` addresses are accepted too). Each address must be a quote of, or a direct reply to, a different post from make.fun's pool for this bounty, posted from one public X account between the bounty's opening (2026-12-01T06:00:00Z) and its deadline (2026-12-02T06:00:00Z). The file currently holds the placeholder `{"posts": []}` and is filled with the four real post addresses once the posts exist.

## License

MIT — see [LICENSE](LICENSE).
