# Pitch a Game in One Line

[![bounty](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/competitions/u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/Indramunggahari10/u-shino-pitch-a-game-in-one-line-a0014c57-ono10/rank.svg)](https://make.fun/competitions/u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/Indramunggahari10/u-shino-pitch-a-game-in-one-line-a0014c57-ono10/reward.svg)](https://make.fun/competitions/u-shino-pitch-a-game-in-one-line-a0014c57)

Entry for the [Pitch a Game in One Line](https://make.fun/competitions/u-shino-pitch-a-game-in-one-line-a0014c57) competition on make.fun.

## The pitch

> Mothlight: guide moths through a city that eats light. Your lantern is the only safe road home, and the dark is always hungry.

126 characters. One line, one game, one concrete moment of play: a lighthouse-style escort through a city that devours light, where your lantern is the only road home.

## How it works

`main.ts` (Node 22+) writes the pitch deterministically to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), then re-reads the file and self-checks the gate rules: 1–140 characters, valid UTF-8, not only whitespace, a single line, and byte-identical to the authored entry. It exits non-zero naming the violated rule if any check fails.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
