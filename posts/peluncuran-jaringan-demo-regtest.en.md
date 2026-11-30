---
judul: Zevrigo regtest network launches, with a genesis ceremony at block 100
ringkasan: On 14 November 2026 the regtest demo chain started again from zero. The 10 million ZVRG genesis allocation was split into 8 pockets in a single transaction you can check for yourself.
---
> **Note, 19 November 2026:** the chain described in this article has since been deleted when the demo network restarted. The transactions, blocks, and pocket addresses below no longer exist on the current chain. See [Demo network restarted](/artikel/jaringan-demo-dimulai-ulang/).

In the early hours of 14 November 2026, the Zevrigo regtest network was restarted from the genesis block. The previous test chain, around 870 blocks, was stopped. A new chain was created with one purpose: anyone can try the wallet, request demo coins, and send a transaction without having to run their own node.

## This is a demo network, not mainnet

This network uses **regtest** mode. The ZVRG coins here are demo coins: they have no value, are not sold, and will not convert to mainnet. The demo chain can also be reset. Zevrigo mainnet does not exist yet, and a public testnet will follow.

## What's running

- Five nodes: seed, miner, treasury, faucet, and an observer. The four operator nodes connect to the seed through its public address, the same as any other participant.
- [Explorer](https://demo-explorer.zevrigo.online), which shows blocks, transaction summaries, and supply.
- An RPC gateway at `demo-gerbang-rpc.zevrigo.online`, used by wallets that don't run their own node.
- A [demo faucet](https://demo-explorer.zevrigo.online/faucet/), which hands out 100 demo ZVRG per visitor per day.
- A miner that produces roughly one block every 2 minutes.

For now, all services run from a single developer computer via Cloudflare Tunnel. If that computer is off, the demo network stops too, until it's turned back on.

## Why the launch was closed

Regtest block 0 holds a single genesis allocation output of 10,000,000 ZVRG. Its private key is intentionally public — the number `1` — because regtest is a test network. This output could only be spent starting at block 100. If the network were left open while the chain approached block 100, anyone could move that allocation first.

That's why the launch order was:

1. All public services were shut down, and the old chain data was backed up.
2. The seed ran alone with no outside connections, then mined 99 blocks.
3. A single ceremony transaction spent the genesis allocation to 8 pockets and landed in block 100.
4. The eight pockets were checked directly on the chain, then all services reopened.

## Eight pockets

The ceremony transaction `f7bd4b482887165856137e6e64da59d8fddf5aaec649cd0da9285acaa8bb9cfa` has one input and eight outputs, with a fee of 462 quanta. The fee was taken from the last pocket.

| Pocket | Amount (ZVRG) | Address |
|---|---|---|
| Pre-Seed | 1,000,000 | `rzvrg1qljvaslfc3mr0fz2vafppmttkrde6y0u0r7g92fal6lmvznnpnwxsd5g23c` |
| Seed | 1,000,000 | `rzvrg1qx7tkc95n4sdtwzpeckljrqte86wrnmkuntj33jwdfhduj0088gzsat7ctf` |
| Private | 1,500,000 | `rzvrg1q9vwa9ft8amm8tx58depj8ut6vsxeq8yt9y3jhh43kv6g0890k78q78yhf0` |
| Genesis Contributors | 1,500,000 | `rzvrg1q2uhf8tv0tj8frj84w0te5rlc0u4k7hmmj76ptsgruht6hjauf8zs8jq02h` |
| Liquidity | 1,000,000 | `rzvrg1q2uuk3cykvgrstararzlpfsn803gde2de7vw5ckutnfw80qehsgysj3x8xj` |
| Operations | 1,500,000 | `rzvrg1qcmpr3uxamudfegpnurac6mgp942r6tknpfcx3z96hhlef9rygdvsckyus6` |
| Creator | 2,000,000 | `rzvrg1q00tvqn5hmwzfl0qy4t95vxl509qaa6tga9j4tfg657d8u27tj07qha3m03` |
| Faucet | 500,000 minus fee | `rzvrg1qyxnvc28tl47kpamrex8z9sfws78ude9leyks6wjy32qd60y83y6s8cfl7y` |

These pocket names and amounts are a **demo example**, to try out distribution tooling and the future treasury page. The allocation split for mainnet has not been decided.

The faucet does not hold the entire Faucet pocket. That pocket stays in the treasury wallet, and the faucet is topped up gradually. The first top-up of 10,000 ZVRG was sent on 14 November 2026, with the rest staying in the same pocket.

## Check it yourself

The ceremony transaction is in [block 100 on the explorer](https://demo-explorer.zevrigo.online/block/?id=100). You can also query the RPC gateway directly. The example below checks the Creator pocket. The `payloads` value is the public key inside that pocket's address.

```bash
curl -s https://demo-gerbang-rpc.zevrigo.online \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"scan_utxos","params":{"payloads":["7bd6c04e97db849fbc04aacb461bf47941dee968e96555a51aa79a7e2bcb93fc"]}}'
```

As long as that pocket has not been spent, the response contains one output with `amount` `2000000000000000000000000` and the `txid` of the ceremony transaction. Coin amounts are always written in quanta: 1 ZVRG equals 10^18 quanta, so that figure is 2,000,000 ZVRG.

## Limits worth knowing

- Regtest uses a very cheap development Proof-of-Work. Another node connected with a chain that has more work can overwrite the demo chain, and on that chain the genesis allocation reverts to the public key. This is a limit we accept for the demo network.
- The explorer only shows system data: blocks, transaction summaries, and supply. Other people's balances and addresses are not shown.
- The reward for the first 100 blocks went to the demo miner's address.

Want to try it? Follow the [guide to trying the wallet and faucet](/artikel/panduan-wallet-dan-faucet/).
