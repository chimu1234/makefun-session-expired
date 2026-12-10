# Your Session Has Expired: The One-Line Version That Hurts

[![make.fun](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/chimu1234/makefun-session-expired/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/chimu1234/makefun-session-expired/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

Entry for the [make.fun bounty "Your Session Has Expired: The One-Line Version That Hurts"](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e).

## The entry

> Your session expired at 12:00:00, the second you clicked Save. Please log in again — your work is gone, but the login screen remembers you perfectly.

149 characters, 151 bytes, one line. The countdown hits 12:00:00 the exact second you click Save — your work is gone, but the login screen remembers *you* perfectly.

## How it works

`main.ts` (Node 22.18+, run as `node main.ts`) writes the entry verbatim to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output/entry.txt`), with no trailing newline. It guards the gate first — 1–199 characters, exactly one line, not only whitespace — then verifies after writing by re-reading the file and checking the content and byte length match exactly. It writes only to the output directory, never into the repository.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Prize

$10 total, 5 paid places: 1st $4.00 / 2nd $2.50 / 3rd $1.75 / 4th $1.00 / 5th $0.75. Free to enter.

## Wallet

`JB19CgTQRcM49j2z6eGPPb5KoRQG7TTDjXe7w7yyTmkV`

## License

MIT — see [LICENSE](LICENSE).
