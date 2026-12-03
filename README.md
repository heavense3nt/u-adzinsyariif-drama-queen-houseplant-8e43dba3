# Drama Queen Houseplant

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-22-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![make.fun](https://img.shields.io/badge/make.fun-bounty-7C3AED)](https://make.fun/)

A [make.fun](https://make.fun) entry for the **Drama Queen Houseplant** bounty (entry #388, $2 prize): write the most dramatic, funniest single line a houseplant nobody has watered could say.

## The line

> You watered the plastic plant twice this week. The fake one. I have real roots, real thirst, and a real funeral to plan.

120 characters — inside the gate of 1–140 characters.

## How it works

`main.ts` (pure Node 22 TypeScript, no network, no input files, no randomness) writes that one line to `$MAKEFUN_OUTPUT_DIR/entry.txt`. The output is byte-identical on every run.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Bounty

- Competition: `u-adzinsyariif-drama-queen-houseplant-8e43dba3`
- Deadline: 3 December 2026, 20:15 WIB (13:15 UTC)
- Prize: $2, winner takes all

## License

MIT — see [LICENSE](LICENSE).
