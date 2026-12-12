---
judul: Getting Demo Coins
ringkasan: Request regtest demo ZVRG from the faucet: faucet status, steps, and request limits.
---
The demo faucet hands out regtest ZVRG with no value so you can try the wallet and node without mining yourself.

> **Status on 12 December 2026: the faucet is up, but its balance is currently empty** and waiting to be refilled. While it is empty, coin requests cannot be fulfilled. The faucet page shows the balance and today's remaining allowance live.

## Steps

1. Open your wallet, choose **Receive**, then copy the address or show its QR code. Regtest addresses always start with `rzvrg1q`.
2. Open the [faucet page](https://zevrigo-regtest-explorer.zevrigo.online/faucet/), paste the address, then press **Send coins**.
3. Wait about 2 minutes for the transaction to be included in a block (target block time 120 seconds). The wallet balance increases by 100 ZVRG.

## Faucet limits

| Limit | Value |
|---|---|
| Per request | 100 ZVRG |
| Per address | once every 24 hours |
| Per visitor | 5 times every 24 hours |
| All visitors together | 100 requests per day |
| Daily allowance reset | 00:00 UTC (07:00 WIB) |

## Where the faucet is funded from

The faucet does not hold the whole Faucet pocket at once: that pocket stays in the treasury wallet, and the faucet is topped up from there in steps.

Once you have coins, you can view the transaction in the [regtest explorer](/docs/memakai-explorer/).
