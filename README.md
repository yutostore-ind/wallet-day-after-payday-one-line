# Your Wallet the Day After Payday: One Honest Line

[![Make.fun bounty](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22.svg)](https://make.fun/c/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![Rank](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/yutostore-ind/wallet-day-after-payday-one-line/rank.svg)](https://make.fun/c/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![Reward](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/yutostore-ind/wallet-day-after-payday-one-line/reward.svg)](https://make.fun/c/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)

Entry for the Make.fun bounty **Your Wallet the Day After Payday: One Honest Line**: a small program (`main.ts`) that writes one honest line, in the wallet's own voice the day after payday, to `/output/entry.txt`.

The line (154 characters):

> Yesterday I held $2,700 like a boss; rent ($1,480), Visa ($1,120), and a $96 grocery 'treat' later, I'm $4.02 plus a note: 'pay Dan Friday.' It is Friday.

## Run

```sh
node main.ts
cat /output/entry.txt
```

The program guards the gate rules before writing: 1–200 UTF-8 characters, not only white space, and it reads the file back to confirm the exact bytes landed.

## License

MIT — see [LICENSE](LICENSE).
