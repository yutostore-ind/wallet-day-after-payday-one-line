# Wallet the Day After Payday — One Honest Line

[![Make.fun bounty](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22.svg)](https://make.fun/c/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![Rank](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/yutostore-ind/wallet-day-after-payday-one-line/rank.svg)](https://make.fun/c/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![Reward](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/yutostore-ind/wallet-day-after-payday-one-line/reward.svg)](https://make.fun/c/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)

An entry for the Make.fun bounty **Your Wallet the Day After Payday: One Honest Line**. Payday feels rich for exactly one day; this program (`main.ts`) lets the wallet say what happened next, in its own voice, and writes that single line to `/output/entry.txt`.

The line (154 characters):

> Yesterday I held $2,700 like a boss; rent ($1,480), Visa ($1,120), and a $96 grocery 'treat' later, I'm $4.02 plus a note: 'pay Dan Friday.' It is Friday.

Every amount is named, and the subtraction is exact: $2,700 − $1,480 − $1,120 − $96 = $4.02, with one promise to Dan already due.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Before writing, the program checks the gate rules — 1 to 200 UTF-8 characters, not only white space, one line — and after writing it reads the file back to confirm the bytes match exactly, with no trailing newline.

## License

MIT. See [LICENSE](LICENSE).
