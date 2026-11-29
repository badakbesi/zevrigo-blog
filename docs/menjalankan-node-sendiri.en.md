---
judul: Running Your Own Node
ringkasan: Two ways to run your own node and miner without depending on the built-in demo gateway.
---
Running your own node makes your wallet independent of the built-in demo RPC gateway, and lets you help mine. There are two ways, depending on your preference.

## Option A — Zevrigo Node (app with a UI)

An app with buttons: **Start node**, watch the **Synced** status, paste your wallet address, then **Start mining** one block every 1, 2, or 5 minutes. Available for Windows (installer) and Linux (AppImage) on the [Download page](/unduh/).

The Android version works differently: the app installs and controls a node on **your own VPS** over SSH (not on the phone), so the node keeps running even when your phone is off. VPS requirements: Linux x86_64, Ubuntu 22.04 or newer (or Debian 12 and up), root/sudo access, at least 1 vCPU and 1 GB RAM.

## Option B — Participant package (terminal, no UI)

One archive holds the node, the miner, and the wallet CLI, with a starter script (`peserta-demo-zevrigo.sh` for Linux, `.cmd` for Windows) that automatically:

1. Starts the node, connecting to the official seed (`--seed-resmi`).
2. Creates a new wallet if there is none yet (write down the 24 words that appear!).
3. Mines one block every 2 minutes, with the reward sent to that wallet.

Well suited to WSL, since it's pure command line with no graphical display needed. Download it from the [Download page](/unduh/), under the participant package section.

```bash
tar xzf peserta-demo-zevrigo-linux-x86_64.tar.gz
cd peserta-demo-zevrigo
./peserta-demo-zevrigo.sh
```

Stop with Ctrl-C; the node shuts down cleanly along with it. Data is stored in `~/.zevrigo` (Linux) or `%USERPROFILE%\.zevrigo` (Windows).

## Which one to choose?

| Need | Choose |
|---|---|
| Want buttons and a UI, casual use | Zevrigo Node (app) |
| WSL, a headless server, or you prefer the terminal | Participant package |
| Want a node running 24/7 without keeping a computer on | Zevrigo Node Android (VPS control) |

Developers who want to build and run a node directly from source can read [Running a Node from Source](/docs/menjalankan-node-dari-sumber/) in the Technical Documentation section.
