---
judul: Zevrigo regtest network restarted on 28 November 2026
ringkasan: All blocks, transactions, and demo balances before 28 November 2026 were deleted. A new seed address, eight new pockets, one official server, and what it means for the wallet and Zevrigo Node.
---
**The regtest demo network restarted on 28 November 2026.** All blocks, transactions, and demo balances before that date were deleted. New seed address:

```
/dns4/demo-seed-p2p.zevrigo.online/tcp/443/tls/sni/demo-seed-p2p.zevrigo.online/ws/p2p/12D3KooWPdd2VH92LVRwJNrokxKQJCerctJNksErJn5PB53kbEsD
```

The hostname is the same, but the seed key is new, so its last part (the PeerId) has changed. During the restart, the explorer, faucet, and RPC gateway were unavailable. The network reopened after the ceremony at block 100 finished.

## What this means for you

- **The wallet** still works with the same 24 words, but its balance starts at zero. There is no need to replace or reinstall the wallet. Once the network is open again, request demo coins from the [faucet](https://demo-explorer.zevrigo.online/faucet/).
- **Zevrigo Node (desktop and Android) and any already-installed node package** still know the old seed address, so they cannot connect until a new version is released. The release will be announced on this blog.
- **A node run from the command line yourself** can connect with `--connect` and the seed address above.

## Why we restarted

Over the past few days the demo network had been running from three servers, each with its own address. That setup was confusing: the wallet and apps still only used one set of addresses, while the extra servers were hard to install and maintain. We cleaned up the old setup entirely, then started over from the genesis block with one official server, a new seed key, and a new operator wallet.

## Limits worth knowing

The demo network uses very cheap regtest Proof of Work. Anyone running a node and miner can build a longer chain and rewrite the demo network's history. That is intentional, so anyone can try mining without special hardware. Demo coins have no value, cannot be sold, and can be lost during a reset or when the chain is rewritten. Do not accept demo coins as payment for anything.

Public services (seed, explorer, RPC gateway, and faucet) run from a single server. The main demo miner runs on the developer's computer. If that computer is off, the server mines one block whenever the chain has been idle for five minutes. If that server is down, public services stop too until it comes back up.

## Eight new pockets

As with the previous launch, the 10,000,000 ZVRG genesis allocation was split into eight pockets in a single ceremony transaction at block 100, while the network was still closed. The regtest genesis allocation's private key is intentionally public, so the new network only opened after the ceremony was done.

| Pocket | Amount (ZVRG) | Address |
|---|---|---|
| Pre-Seed | 1,000,000 | `rzvrg1q3xsws2xnlrxkukg5nrthhraaawjdgl8nc0xw0af7cckc95fgzfgqfgr8ls` |
| Seed | 1,000,000 | `rzvrg1qnmfann4kh047l2jktuwxcmua62ektgptq6mc9tk7fs565pcaxyvqk2sphv` |
| Private | 1,500,000 | `rzvrg1q0va5prgn6qestlejax3sdhvh3t55j5dsczxxzpmqunlt72p5nt6sk2g9ea` |
| Genesis Contributors | 1,500,000 | `rzvrg1qmuesn6jgk388d0ktayvw9x3ndpw76aq3vl3xtyfty3a5j9ky2g5sn9pwdw` |
| Liquidity | 1,000,000 | `rzvrg1qukqculdpws06t7ycr5px2tkvla0px2p06pfqhpf64y8p2vz0z89sdz8h33` |
| Operations | 1,500,000 | `rzvrg1qsp0u9qsz5qrp9r2rs086w9lpp2lwa8dqvv7k0g9ceurd8v9wx8eqn7xgx4` |
| Creator | 2,000,000 | `rzvrg1qr80v4kj09ge4hk2t644rg2py7ck2cr7hmk6d5g5xy2nt73tatwcqvnz0tz` |
| Faucet | 500,000 minus fee | `rzvrg1q5tllh2wzy434aztzwwjd43gc6tp2krpmxnxam2de6ang4rfpfttqtrrtge` |

These pocket names and amounts are a demo example. The allocation split for mainnet has not been decided. The faucet is topped up gradually from the Faucet pocket, starting with 50,000 ZVRG.

## Check it yourself

Once the network is open, the ceremony transaction is in [block 100 on the explorer](https://demo-explorer.zevrigo.online/block/?id=100). The example below checks the Creator pocket via the RPC gateway:

```bash
curl -s https://demo-gerbang-rpc.zevrigo.online \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"scan_utxos","params":{"payloads":["19decada4f2a335bd94bd56a342824f62cac0fd7ddb4da228622a6bf457d5bb0"]}}'
```

As long as that pocket has not been spent, the response contains one output with `amount` `2000000000000000000000000`, which is 2,000,000 ZVRG in quanta.

The network's official sources, repos, and releases are listed in [SUMBER_RESMI.md](https://github.com/badakbesi/zevrigo/blob/main/SUMBER_RESMI.md). To try the wallet, follow the [guide to trying the wallet and faucet](/artikel/panduan-wallet-dan-faucet/).
