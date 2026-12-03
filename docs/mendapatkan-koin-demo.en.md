---
judul: Getting Demo Coins
ringkasan: Request demo ZVRG from the faucet, including request limits and how the faucet is refilled.
---
The demo faucet hands out valueless ZVRG for trying the wallet and node, without needing to mine yourself.

## Steps

1. Open your wallet, choose the **Receive** menu, then copy your address or show its QR code. Regtest addresses always start with `rzvrg1q`.
2. Open the [faucet page](https://zevrigo-regtest-explorer.zevrigo.online/faucet/), paste that address, then press **Send coins**.
3. Wait about 2 minutes for the transaction to land in a block (120-second target block time). Your wallet balance increases by 100 ZVRG.

## Faucet limits

| Limit | Value |
|---|---|
| Per request | 100 ZVRG |
| Per address | once every 24 hours |
| Per visitor | 5 times every 24 hours |
| All visitors combined | 100 requests per day |
| Refill | 00:00 UTC (07:00 WIB) |

## Where the faucet gets topped up

The faucet doesn't hold the entire Faucet pocket at once — that pocket stays in the treasury wallet and the faucet is topped up gradually. The split of the eight genesis pockets (including the Faucet pocket) is recorded in the announcement article each time the network restarts from genesis; see the latest article on the [blog homepage](/).

Once you have coins, continue to [Sending & Receiving](/docs/mengirim-dan-menerima/).
