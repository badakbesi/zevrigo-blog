---
judul: Running Your Own Node
ringkasan: How to run your own regtest node and miner without relying on the built-in demo gateway, and their release status.
---
Running your own node keeps your wallet independent of the built-in demo RPC gateway, and lets you mine.

## Release status (26 December 2026)

| Way | Status | Releases |
|---|---|---|
| Zevrigo Node Mobile Regtest (Android, node + miner on the phone) | released 25 December 2026 | [node-mobile-regtest-v0.1.0](https://github.com/badakbesi/zevrigo-node-mobile-regtest/releases/tag/node-mobile-regtest-v0.1.0); [guide](/docs/menjalankan-node-mobile/) |
| Zevrigo Node Regtest 0.1.0 (Windows/Linux app, node + miner on your computer) | released 25 December 2026 | [node-desktop-regtest-v0.1.0](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases/tag/node-desktop-regtest-v0.1.0); [guide](/docs/menjalankan-node-desktop/) |
| Zevrigo Node VPS Regtest 0.1.0 (Android, VPS control) | released 26 December 2026 | [zevrigo-node-vps-remote-android](https://github.com/badakbesi/zevrigo-node-vps-remote-regtest/releases/tag/zevrigo-node-vps-remote-android); [guide](/docs/menjalankan-node-vps-remote/) |
| Regtest participant package (terminal, Windows/Linux) | released 26 December 2026 | [zevrigo-regtest-peserta](https://github.com/badakbesi/zevrigo-node-regtest/releases/tag/zevrigo-regtest-peserta); [downloads](/docs/unduhan-regtest/) |
| From source code | available now | [Running a Node from Source](/docs/menjalankan-node-dari-sumber/) |

On Android, **Zevrigo Node Mobile Regtest** and **Zevrigo Node VPS Regtest 0.1.0** (VPS control), and on Windows/Linux **Zevrigo Node Regtest 0.1.0**, are ready to use now (see [Running the Mobile Node](/docs/menjalankan-node-mobile/), [Running the Desktop Node](/docs/menjalankan-node-desktop/), and [Running the VPS Node](/docs/menjalankan-node-vps-remote/)). For the terminal package, see [Regtest Downloads](/docs/unduhan-regtest/) or build from source.

## Zevrigo Node (app with a UI)

An app with buttons: **Start node**, watch the **Synced** status, paste your wallet address, then **Start mining** one block every 1, 2, or 5 minutes.

**Zevrigo Node Mobile Regtest** runs the node and miner **directly on your phone's CPU**, connects on its own to the official seed, and keeps RPC inside the phone. Mining uses your phone's CPU and battery; closing the app or stopping the node stops the miner as well.

**Zevrigo Node Regtest 0.1.0** does the same on **Windows and Linux** with a desktop UI: the node and miner run on your own computer, RPC is bound to `127.0.0.1:28801`, and no private keys are stored. See [Running the Desktop Node](/docs/menjalankan-node-desktop/) for downloads, SHA-256 checksums, and installation steps (including the SmartScreen warning because the installer is not code-signed).

**Zevrigo Node VPS Regtest 0.1.0** works differently: the app installs and controls a node on **your own VPS** over SSH (not on the phone), so the node keeps running even when the phone is off. VPS requirements: Linux x86_64, Ubuntu 22.04 or newer (or Debian 12 and up), root/sudo access, at least 1 vCPU and 1 GB RAM. See [Running the VPS Node](/docs/menjalankan-node-vps-remote/).

## Participant package (terminal, no UI)

One archive holds the node, the miner, and the wallet CLI, with a starter script that starts the node (connected to the official seed), creates a new wallet if there is none (write down the 24 words shown), then mines one block every 2 minutes with the reward sent to that wallet. Suited to WSL or headless servers.

## Which one?

| Need | Choose |
|---|---|
| Buttons and a UI, node + miner directly on an Android phone | Zevrigo Node Mobile Regtest |
| Buttons and a UI on Windows/Linux | Zevrigo Node Regtest 0.1.0 |
| A node running 24 hours on a VPS (phone only for control) | Zevrigo Node VPS Regtest 0.1.0 |
| WSL, a headless server, or you like the terminal | Participant package, or from source |
