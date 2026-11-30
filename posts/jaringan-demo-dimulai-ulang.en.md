---
judul: Zevrigo regtest network restarted on 19 November 2026
ringkasan: All blocks, transactions, and demo balances before 19 November 2026 were deleted. A new seed address, eight new pockets, and an honest look at the demo network's limits.
---
> Note, 28 November 2026: the demo network restarted again. The seed address and pockets in this article no longer apply. See the [28 November 2026 announcement](/artikel/jaringan-demo-dimulai-ulang-28-november/).

**The regtest demo network restarted on 19 November 2026.** All blocks, transactions, and demo balances before that date were deleted. New seed address:

```
/dns4/demo-seed-p2p.zevrigo.online/tcp/443/tls/sni/demo-seed-p2p.zevrigo.online/ws/p2p/12D3KooWABPBsu8gZWtL7bbeEPjg6gwRPDbp3GZidpTeUC95rRDo
```

The old wallet still works with the same 24 words, but its balance starts at zero. There is no need to replace or reinstall the wallet.

## Why we restarted

Since 18 November 2026 the Zevrigo code has been split into five official repos, and the demo network is now built from that latest code. The old chain held test data from several weeks of experiments. Rather than carry it forward, we started a new chain from the genesis block, with a new seed key and a new operator wallet.

After restarting, the demo network was tested and measured for a few days: block times, service availability, new-node sync, and behavior when the mining computer is off. The results were used to improve the network before the next wallet release.

## Limits worth knowing

The demo network uses very cheap regtest Proof of Work. Anyone running a node and miner can build a longer chain and rewrite the demo network's history. That is intentional, so anyone can try mining without special hardware. Demo coins have no value, cannot be sold, and can be lost during a reset or when the chain is rewritten. Do not accept demo coins as payment for anything.

Public services (seed, explorer, RPC gateway, faucet, and this blog) run from a single server. The demo miner runs on the developer's computer. If that computer is off, there are no new blocks until it is turned back on, but the explorer, faucet, and RPC gateway stay available.

## Eight new pockets

As with the previous launch, the 10,000,000 ZVRG genesis allocation was split into eight pockets in a single ceremony transaction at block 100, while the network was still closed. The regtest genesis allocation's private key is intentionally public, so the new network only opened after the ceremony was done.

| Pocket | Amount (ZVRG) | Address |
|---|---|---|
| Pre-Seed | 1,000,000 | `rzvrg1qjdyrjv4zg5ykef5f7ww7vpysezk543yj6w50tmnwkmutjtjxcekqz5cp69` |
| Seed | 1,000,000 | `rzvrg1q77jghcm3xgk7s4zgu64p3ceyhdrppr8mm6sw7hh0gzr8aptx6vpsnlv4xv` |
| Private | 1,500,000 | `rzvrg1qh4m6ath4lnk0xhx9uhzgq4tt6at0sn4z4pm78pdzd00cmqlsvr0syf6597` |
| Genesis Contributors | 1,500,000 | `rzvrg1qgxq7hc5tschpg5g6kc2mvmamtdltx0j85h8j6fgdg7ty982c83fqu3j24w` |
| Liquidity | 1,000,000 | `rzvrg1qpxpyvzf7fnasr5zmyyeqfhhtsy0acnvuynk7zm2nygx25exq8crqfw6797` |
| Operations | 1,500,000 | `rzvrg1qwcqx6rnfgn5z7lwrusxc5xu9j8s39p8jwank64gm3mhcpyxg92hqt6a8c6` |
| Creator | 2,000,000 | `rzvrg1qtrsgx2q9fhh3qsssr54m0qw0vywrkkncxuvnlpers0jm8f7zm9fqs6lekf` |
| Faucet | 500,000 minus fee | `rzvrg1qu36h6gja0hwpwl0h5c27k26zat9cs982fg46vfezeplj5pgysn5qrrf2rg` |

These pocket names and amounts are a demo example. The allocation split for mainnet has not been decided. The faucet is topped up gradually from the Faucet pocket.

## Check it yourself

The ceremony transaction is in [block 100 on the explorer](https://demo-explorer.zevrigo.online/block/?id=100). The example below checks the Creator pocket via the RPC gateway:

```bash
curl -s https://demo-gerbang-rpc.zevrigo.online \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"scan_utxos","params":{"payloads":["58e08328054def1042101d2bb781cf611c3b5a7837193f872383e5b3a7c2d952"]}}'
```

As long as that pocket has not been spent, the response contains one output with `amount` `2000000000000000000000000`, which is 2,000,000 ZVRG in quanta.

The network's official sources, repos, and releases are listed in [SUMBER_RESMI.md](https://github.com/badakbesi/zevrigo/blob/main/SUMBER_RESMI.md). To try the wallet, follow the [guide to trying the wallet and faucet](/artikel/panduan-wallet-dan-faucet/).
