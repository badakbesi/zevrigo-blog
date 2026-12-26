---
judul: Regtest Network Status
ringkasan: The current state of the regtest demo network: start date, genesis, seed address, services, and released apps.
---
> **Status on 14 December 2026.** The regtest demo network was restarted from block 0 on 13 December 2026. The previous chain, balances, and operator wallets were deleted. Demo coins have no value, cannot be sold, and can disappear when the network is reset.

## Network identity

| Item | Value |
|---|---|
| Started | 13 December 2026 |
| Genesis (block 0) | `8b9eb3187250bbdfe1577ebcb668c30003213a9ee6a4424427b08e38da364dab` |
| Genesis ceremony (block 100) | `22485e155a97a622fca06c136ff080d3b6ff797dbcc627b3c47ec8e22f40507b` |

The regtest genesis is the same on every computer, so the official demo network is recognized by its official seed:

```
/dns4/zevrigo-regtest-seed-p2p.zevrigo.online/tcp/443/tls/sni/zevrigo-regtest-seed-p2p.zevrigo.online/ws/p2p/12D3KooWScr7iS3F2o8Ffd5ffpSPkXcJ4Yz11Jezgrud2aXQZXZc
```

A node built from the current core repo connects to this seed with `--seed-resmi`, without copying the address above.

## Services

| Service | Address | Status |
|---|---|---|
| Explorer | [zevrigo-regtest-explorer.zevrigo.online](https://zevrigo-regtest-explorer.zevrigo.online) | active |
| RPC gateway for wallets | `zevrigo-regtest-gerbang-rpc.zevrigo.online` | active |
| Faucet | [faucet page](https://zevrigo-regtest-explorer.zevrigo.online/faucet/) | active, funded with 50,000 ZVRG on 13 December 2026 |
| P2P seed | `zevrigo-regtest-seed-p2p.zevrigo.online` | active |

The old addresses starting with `demo-` have been shut down.

## Apps

| App | Status | Release |
|---|---|---|
| Zevrigo Wallet Regtest 0.1.0 (Windows, Linux, Android) | released 14 December 2026 | [wallet-v0.1.0](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/tag/wallet-v0.1.0); download [Windows](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/download/wallet-v0.1.0/zevrigo-wallet-regtest-0.1.0-x64-setup.exe), [Linux](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/download/wallet-v0.1.0/zevrigo-wallet-regtest-0.1.0-x86_64.AppImage), [Android](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/download/wallet-v0.1.0/zevrigo-wallet-regtest-0.1.0-android.apk) |
| Zevrigo Explorer Regtest 0.1.0 (Windows, Linux, Android) | released 14 December 2026 | [explorer-app-v0.1.0](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/tag/explorer-app-v0.1.0); download [Windows](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/download/explorer-app-v0.1.0/zevrigo-explorer-regtest-0.1.0-x64-setup.exe), [Linux](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/download/explorer-app-v0.1.0/zevrigo-explorer-regtest-0.1.0-x86_64.AppImage), [Android](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/download/explorer-app-v0.1.0/zevrigo-explorer-regtest-0.1.0-android.apk) |
| Zevrigo Node Mobile Regtest 0.1.0 (Android, node + miner on the phone) | released 25 December 2026 | [node-mobile-regtest-v0.1.0](https://github.com/badakbesi/zevrigo-node-mobile-regtest/releases/tag/node-mobile-regtest-v0.1.0); download [Android APK](https://github.com/badakbesi/zevrigo-node-mobile-regtest/releases/download/node-mobile-regtest-v0.1.0/zevrigo-node-mobile-regtest-0.1.0-android.apk); [guide](/docs/menjalankan-node-mobile/) |
| Zevrigo Node Regtest 0.1.0 (Windows, Linux, node + miner on your computer) | released 25 December 2026 | [node-desktop-regtest-v0.1.0](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases/tag/node-desktop-regtest-v0.1.0); download [Windows](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases/download/node-desktop-regtest-v0.1.0/zevrigo-node-desktop-regtest-0.1.0-x64-setup.exe), [Linux](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases/download/node-desktop-regtest-v0.1.0/zevrigo-node-desktop-regtest-0.1.0-x86_64.AppImage); [guide](/docs/menjalankan-node-desktop/) |
| Zevrigo Node VPS Regtest 0.1.0 (Android, VPS control) | released 26 December 2026 | [zevrigo-node-vps-remote-android](https://github.com/badakbesi/zevrigo-node-vps-remote-regtest/releases/tag/zevrigo-node-vps-remote-android); download [Android APK](https://github.com/badakbesi/zevrigo-node-vps-remote-regtest/releases/download/zevrigo-node-vps-remote-android/zevrigo-node-vps-remote-regtest-0.1.0-android.apk); [guide](/docs/menjalankan-node-vps-remote/) |
| Regtest VPS package (Linux x86_64, installed by the VPS app) | released 26 December 2026 | [zevrigo-regtest-vps](https://github.com/badakbesi/zevrigo-node-regtest/releases/tag/zevrigo-regtest-vps) |
| Regtest participant package (terminal, Windows/Linux) | released 26 December 2026 | [zevrigo-regtest-peserta](https://github.com/badakbesi/zevrigo-node-regtest/releases/tag/zevrigo-regtest-peserta) |

Regtest APKs are signed with the regtest release key, certificate fingerprint `44dc10a5991293f34f6621f8948430b915cdf2d23241568f9fc61fb68fc94767`. Full file list and SHA-256: [Regtest Downloads](/docs/unduhan-regtest/).

## Demo network risk

The demo network uses very cheap regtest Proof of Work: anyone running a node and a miner can build a longer chain and rewrite its history. This is intentional so anyone can try mining without special hardware. Do not accept demo coins as payment for anything.
