# The 3-Minute Barista Cold Brew Concentrate Formula

[![make.fun · u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![rank](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/aangerk/cold-brew-20261218/rank.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![reward](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/aangerk/cold-brew-20261218/reward.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)

One short cold brew concentrate recipe for a home brewer with a
kitchen scale, a jar and a filter. See the bounty:
https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f

## The entry (175 characters, 29 words)

> 90g sifted coffee, coarse as raw sugar (no bitter fines). Jar + 540g cold water (1:6), stir 10s, lid, fridge 18h. Paper-filter, don't squeeze. Dilute 1:1.5 with water (=1:15).

## Why this recipe

- **Every required part, with numbers:** 90g coffee, 540g water, a
  raw-sugar grind cue, an 18h fridge steep, a 1:1.5 dilution and the
  anti-bitterness secret are all stated exactly, nothing left to feel.
- **The maths lands in the cup:** 540/90 is a true 1:6 concentrate,
  and 1 part concentrate plus 1.5 parts water makes 6 × 2.5 = a 1:15
  served cup — a balanced strength, shown rather than asserted.
- **The secret has a mechanism:** powdery fines over-extract long
  before coarse grounds do, so sifting them out (and weighing the
  90g after sifting, keeping the ratio honest) removes bitterness at
  its source instead of masking it afterwards.
- **Repeatable twice:** stir time, lid, fridge, steep hours, a paper
  filter, "don't squeeze" (squeezing forces bitter sediment through
  it) and diluting explicitly with water pin down every step a
  beginner might improvise.
- **Plain and ordered:** sift, jar, stir, fridge, filter, dilute —
  short instructions a family audience can read once and follow.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is 1–179 characters (175, or 176 with the
trailing newline, inside the 1–180 gate), that 540/90 = 1:6 and the
1:1.5 dilution lands at 1:15, and that every required element
(grams, grind cue, steep time, dilution, bitterness secret) is
present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 175 characters (176 with the trailing newline, all ASCII
  so also 176 bytes UTF-8), inside the 1–180 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
