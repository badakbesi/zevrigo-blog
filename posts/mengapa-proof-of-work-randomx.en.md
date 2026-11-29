---
judul: Why Zevrigo uses RandomX Proof-of-Work
ringkasan: Mining is open to ordinary computers, with no validator list. Here's why we chose RandomX, how it works in Zevrigo, and the limits we accept.
---
Every blockchain has to answer one question: who is allowed to add the next block? Zevrigo answers it with Proof-of-Work. Anyone may mine, with no permission and no validator list. A valid block is one whose hash meets the difficulty target, and the chain that is followed is the one with the most cumulative work.

## Basic rules

| Item | Rule |
|---|---|
| Transaction model | UTXO: coins are outputs spent whole, with change going to a new output |
| Target block time | 120 seconds |
| Difficulty adjustment | ASERT at every block, with a half-life of 720 blocks |
| Chain selection | The valid chain with the most cumulative work, with no checkpoints |
| Block size | At most 100,000 bytes |
| General-purpose hash | BLAKE3 |
| Signatures | Schnorr BIP340 on the secp256k1 curve |
| Addresses | bech32m, e.g. `rzvrg1q…` for regtest |

## Why RandomX

RandomX is a Proof-of-Work algorithm designed for ordinary computer processors. Each hash attempt runs a randomized program, and mining uses roughly 2 GB of memory. This kind of work pattern is best suited to general-purpose CPUs, so the advantage of specialized hardware is much smaller than with other algorithms.

We also weighed a few other options:

- **Plain SHA256d or BLAKE3**: easy to build, but specialized hardware (ASICs) for hashes like these is already common, so mining quickly centralizes.
- **Equihash and Cuckoo**: ASICs for these already exist.
- **Argon2 or yespower**: block verification is slow, and the Rust libraries for them aren't mature yet.
- **A pure-Rust version of RandomX**: none are mature yet.

## How Zevrigo uses RandomX

Zevrigo uses RandomX's official C++ code via the `randomx-rs` library. The only change is the Argon2 salt inside RandomX, which is replaced with `RandomZVRG\x01`. This makes Zevrigo's hash different from other networks using standard RandomX.

- The RandomX key changes every 2,048 blocks, using a block that already has 64 blocks of confirmations.
- Nodes verify blocks in light mode, with a cache of roughly 256 MiB.
- Miners use fast mode, with roughly 2 GB of data.

Zevrigo's own code is written without `unsafe` and without floating-point numbers. The one exception is inside the official RandomX library itself, which genuinely needs them.

## Limits we accept

RandomX does not make the network immune to large miners. CPUs and rented servers that usually mine Monero can easily switch to Zevrigo, and the salt change is only a minor obstacle. In 2025, Monero itself experienced an 18-block reorganization linked to the Qubic mining group. The same risk applies to any small chain using a popular algorithm.

## The demo network does not use RandomX

The regtest demo network uses a very lightweight development Proof-of-Work function, so testing and practice can run quickly on a single computer. RandomX is used on testnet and mainnet. The public testnet has not launched yet, and mainnet follows after testnet.

The coin supply rules are explained in the [tokenomics summary v0.1](/artikel/ringkasan-tokenomik-v0-1/).
