---
judul: The regtest demo network was restarted on 13 December 2026
ringkasan: A new regtest chain from block 0, a new seed, a refilled faucet, and Zevrigo Wallet and Explorer Regtest 0.1.0 released again.
---
On 13 December 2026 the Zevrigo regtest demo network was restarted from block 0. The old chain, balances, and operator wallets were deleted. The reason: the previous network software was built from a copy of the code that was not recorded in the core repo, so it could not be rebuilt from the official source. Nodes, services, and regtest apps are now built from the same core repo, [badakbesi/zevrigo](https://github.com/badakbesi/zevrigo).

## What changed

- **A new official seed.** A node built from the current core repo connects automatically with `--seed-resmi`.
- **Old balances and addresses are no longer valid.** Create a new wallet; old test wallets can be deleted.
- **The faucet was refilled** with 50,000 ZVRG.
- **Old app releases were withdrawn.** Zevrigo Wallet Regtest 0.1.0 and Zevrigo Explorer Regtest 0.1.0 were released again on 14 December 2026 for Windows and Android. APKs are still signed with the same regtest release key, certificate fingerprint `44dc10a5991293f34f6621f8948430b915cdf2d23241568f9fc61fb68fc94767`. Uninstall old versions first.
- **Service names** all start with `zevrigo-regtest-`. The old addresses starting with `demo-` have been shut down.

## Network identity

| Item | Value |
|---|---|
| Genesis (block 0) | `8b9eb3187250bbdfe1577ebcb668c30003213a9ee6a4424427b08e38da364dab` |
| Genesis ceremony (block 100) | `22485e155a97a622fca06c136ff080d3b6ff797dbcc627b3c47ec8e22f40507b` |
| Seed | `/dns4/zevrigo-regtest-seed-p2p.zevrigo.online/tcp/443/tls/sni/zevrigo-regtest-seed-p2p.zevrigo.online/ws/p2p/12D3KooWScr7iS3F2o8Ffd5ffpSPkXcJ4Yz11Jezgrud2aXQZXZc` |

## Getting started

1. [Installing the Wallet](/docs/memasang-wallet/): download from GitHub Releases and check the SHA-256.
2. [Getting Demo Coins](/docs/mendapatkan-koin-demo/): 100 ZVRG per request.
3. [Using the Explorer](/docs/memakai-explorer/): watch your transaction enter a block.

The Zevrigo Node apps, the participant package, and the VPS package are still being tested and will be released later. The latest status is always on [Regtest Network Status](/docs/status-jaringan-regtest/).

## Still a demo network

Regtest coins have no value, cannot be sold, and are not an investment offer of any kind. The demo chain can be rewritten by anyone who mines more, and can be reset again. Do not accept demo coins as payment.
