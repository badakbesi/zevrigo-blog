---
judul: Getting Started
ringkasan: What Zevrigo is, how the three networks (regtest, testnet, mainnet) differ, and what you should know before trying it.
---
Zevrigo (ZVRG) is a Proof-of-Work blockchain with a UTXO model, written from scratch in Rust. This documentation is grouped by network: **General** (this page), **Regtest**, **Testnet**, and **Technical Documentation** for developers or technical participants who want to understand the protocol in depth.

## Three separate networks

Since 1 December 2026 each Zevrigo network has its own apps and repos. App files are released only on each repo's GitHub Releases.

| Network | Purpose | Coins | Status |
|---|---|---|---|
| Regtest | learning and trying the apps | no value, the chain can be reset | active |
| Testnet | testing network resilience and security before mainnet | no value, the chain can be restarted | being prepared |
| Mainnet | the main network | none yet | not launched |

Regtest and testnet coins are not an investment offer of any kind and are not carried over to mainnet. Mainnet launches only after the public testnet runs stably and passes a series of tests; see [Mainnet](/docs/mainnet/).

## What you can try now (regtest)

| What to try | Status on 14 December 2026 | Page |
|---|---|---|
| Watching the network with the web explorer or the Explorer app | available | [Using the Explorer](/docs/memakai-explorer/) |
| Installing the wallet | Zevrigo Wallet Regtest 0.1.0 available (Windows, Android) | [Installing the Wallet](/docs/memasang-wallet/) |
| Getting demo coins | the faucet is active | [Getting Demo Coins](/docs/mendapatkan-koin-demo/) |
| Running your own node | the Zevrigo Node apps and the participant package have not been released yet; you can build from source | [Running Your Own Node](/docs/menjalankan-node-sendiri/) |

The regtest network was restarted on 13 December 2026; a summary is in [Regtest Network Status](/docs/status-jaringan-regtest/). Before installing a wallet, read [Basic Security Rules](/docs/aturan-keamanan/).

The Testnet section is filled in when the public testnet opens.

## Official sources

Zevrigo's official repos, releases, and domains are listed in [SUMBER_RESMI.md](https://github.com/badakbesi/zevrigo/blob/main/SUMBER_RESMI.md) in the core repo. The entire project's source code is licensed under MIT or Apache-2.0, at your option.
