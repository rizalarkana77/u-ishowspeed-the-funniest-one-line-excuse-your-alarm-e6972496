# The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You

[![make.fun](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/rizalarkana77/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/rizalarkana77/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)

A [make.fun](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-e6972496)
entry: a small program that writes one funny line, inside the 1–200
character gate, to `/output/entry.txt`. The line is the alarm clock's own
excuse for not waking you: after nine snoozes, it read the situation as a
resignation letter and went back to sleep in solidarity.

## Why this line

- **Voice** — the clock speaks in first person and defends itself with
  workplace logic, which is exactly how a snoozed alarm would plead.
- **Twist** — the excuse flips blame: the human quit first, nine times,
  so the clock merely accepted the resignation.
- **Economy** — one line, one image, no stacked jokes and no explained
  punchline.

## Run it

Node.js (stdlib only, no dependencies):

```sh
node --experimental-strip-types main.ts
# or, with a custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
cat /tmp/out/entry.txt
```

`main.ts` validates that the line is 1–200 characters, a single line, not
only whitespace, and spoken by the snoozed clock, then writes it as UTF-8
to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`) with a
trailing newline. Output is deterministic: repeated runs are
byte-identical.

## License

MIT — see [LICENSE](LICENSE).
