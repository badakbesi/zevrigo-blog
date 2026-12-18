---
judul: Testnet Network Status
ringkasan: The current state of the public testnet network: start date, genesis, seed address, services, and released apps.
---
> **Status on 18 December 2026.** The public testnet network started from block 0 on 18 December 2026 at 12:00 WIB. The previous trial genesis (timestamp 0) was stopped and is no longer valid. Testnet coins have no value, cannot be sold, and can disappear if the chain is reset before mainnet launches.

## Network identity

| Item | Value |
|---|---|
| Started | 18 December 2026, 12:00 WIB |
| Genesis (block 0) | `d2742fa63b84119390a3d3cbbb2c0eb07ebc78fa6fd812193c832c82d7ddce4f` |

The testnet genesis is the same on every computer, so the official testnet network is recognized by its official seed:

```
/dns4/testnet-seed-p2p.zevrigo.online/tcp/443/tls/sni/testnet-seed-p2p.zevrigo.online/ws/p2p/12D3KooWJoBdaV8kawi8uGwX5EeZbFYqfNuGvVM2y6tam6hDwZri
```

A node built from the current core repo connects to this seed automatically (the default for testnet), without needing to copy the address above or use `--seed-resmi` as on regtest.

## Services

| Service | Address | Status |
|---|---|---|
| Explorer | [testnet-explorer.zevrigo.online](https://testnet-explorer.zevrigo.online) | active |
| RPC gateway for wallets | `testnet-gerbang-rpc.zevrigo.online` | active |
| Faucet | [testnet-faucet.zevrigo.online](https://testnet-faucet.zevrigo.online) | active, waiting for the genesis coins to mature (100 blocks, expected around 19 December 2026) before it can send |
| P2P seed | `testnet-seed-p2p.zevrigo.online` | active |

## Apps

| App | Status | Release |
|---|---|---|
| Zevrigo Wallet Testnet 0.1.0 (Windows, Linux, Android) | released 18 December 2026 | [wallet-v0.1.0](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/tag/wallet-v0.1.0); download [Windows](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/download/wallet-v0.1.0/zevrigo-wallet-testnet-0.1.0-x64-setup.exe), [Linux](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/download/wallet-v0.1.0/zevrigo-wallet-testnet-0.1.0-x86_64.AppImage), [Android](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/download/wallet-v0.1.0/zevrigo-wallet-testnet-0.1.0-android.apk) |
| Zevrigo Explorer Testnet 0.1.0 (Windows, Linux, Android) | released 18 December 2026 | [explorer-app-v0.1.0](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/tag/explorer-app-v0.1.0); download [Windows](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/download/explorer-app-v0.1.0/zevrigo-explorer-testnet-0.1.0-x64-setup.exe), [Linux](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/download/explorer-app-v0.1.0/zevrigo-explorer-testnet-0.1.0-x86_64.AppImage), [Android](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/download/explorer-app-v0.1.0/zevrigo-explorer-testnet-0.1.0-android.apk) |
| Zevrigo Node Testnet (Windows, Linux) | not released yet, in testing | [zevrigo-node-desktop-testnet](https://github.com/badakbesi/zevrigo-node-desktop-testnet/releases) |
| Zevrigo Node VPS Testnet (Android) | not released yet, in testing | [zevrigo-node-vps-remote-testnet](https://github.com/badakbesi/zevrigo-node-vps-remote-testnet/releases) |
| Participant package and VPS package | not released yet, in testing | [zevrigo-node-testnet](https://github.com/badakbesi/zevrigo-node-testnet/releases) |

Testnet APKs are signed with testnet's own release key, certificate fingerprint `c3a22e04583a61fe6f133a35c4315e22ef78f7dcfa7a4b798ce4ed715f196cf6` (different from the regtest key).

## Testnet network risk

The testnet network is used for testing before mainnet launches. The chain can be reset again without prior notice if a serious flaw is found (as happened with the previous trial genesis). Do not accept testnet coins as payment for anything.
