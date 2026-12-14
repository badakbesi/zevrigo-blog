---
judul: Running Your Own Node
ringkasan: How to run your own regtest node and miner without relying on the built-in demo gateway, and their release status.
---
Running your own node keeps your wallet independent of the built-in demo RPC gateway, and lets you mine.

## Release status (14 December 2026)

| Way | Status | Releases |
|---|---|---|
| Zevrigo Node Regtest (Windows/Linux app) | not released yet, in testing | [zevrigo-node-desktop-regtest](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases) |
| Zevrigo Node VPS Regtest (Android, VPS control) | not released yet, in testing | [zevrigo-node-vps-remote-regtest](https://github.com/badakbesi/zevrigo-node-vps-remote-regtest/releases) |
| Participant package (terminal) | not released yet, in testing | [zevrigo-node-regtest](https://github.com/badakbesi/zevrigo-node-regtest/releases) |
| From source code | available now | [Running a Node from Source](/docs/menjalankan-node-dari-sumber/) |

Until the apps and package above are released, building from source is the only way.

## Zevrigo Node (app with a UI)

An app with buttons: **Start node**, watch the **Synced** status, paste your wallet address, then **Start mining** one block every 1, 2, or 5 minutes.

The Android version works differently: the app installs and controls a node on **your own VPS** over SSH (not on the phone), so the node keeps running even when the phone is off. VPS requirements: Linux x86_64, Ubuntu 22.04 or newer (or Debian 12 and up), root/sudo access, at least 1 vCPU and 1 GB RAM.

## Participant package (terminal, no UI)

One archive holds the node, the miner, and the wallet CLI, with a starter script that starts the node (connected to the official seed), creates a new wallet if there is none (write down the 24 words shown), then mines one block every 2 minutes with the reward sent to that wallet. Suited to WSL or headless servers.

## Which one?

| Need | Choose |
|---|---|
| Buttons and a UI | Zevrigo Node (app) |
| WSL, a headless server, or you like the terminal | Participant package, or from source |
| A node running 24 hours without your computer on | Zevrigo Node Android (VPS control) |
