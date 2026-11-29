---
judul: Architecture
ringkasan: Zevrigo's UTXO model, RandomX Proof-of-Work, and core protocol parameters.
---
Zevrigo is written from scratch in Rust, focused on consensus correctness, full determinism, and no special privileges. Its base layer is deliberately minimal: a UTXO model, no general-purpose virtual machine, supporting only transfers, multi-signature (MuSig2), and time locks.

## Core parameters

| Item | Rule |
|---|---|
| Transaction model | UTXO: coins are outputs spent whole, with change going to a new output |
| Target block time | 120 seconds |
| Difficulty adjustment | ASERT at every block, half-life of 720 blocks |
| Chain selection | The valid chain with the most cumulative work, with no checkpoints |
| Maximum block size | 100,000 bytes |
| General-purpose hash | BLAKE3 (`derive_key` mode with a domain separator per use) |
| Signatures | Schnorr BIP340 on the secp256k1 curve |
| Addresses | bech32m, `rzvrg1q…` (regtest), `tzvrg1q…` (testnet), `zvrg1q…` (mainnet) |

## Why RandomX

RandomX was chosen because it's designed for ordinary computer processors — each hash attempt runs a randomized program and uses about 2 GB of memory while mining, so the advantage of specialized hardware (ASICs) is much smaller than with algorithms like SHA256d.

Zevrigo uses RandomX's official C++ code via the `randomx-rs` library, with one change: the Argon2 salt inside RandomX is replaced with `RandomZVRG\x01`, so Zevrigo's hash differs from other networks using standard RandomX.

- The RandomX key changes every 2,048 blocks, using a block with 64 confirmations already.
- Nodes verify blocks in light mode (~256 MiB cache); miners use fast mode (~2 GB).

RandomX is used on **testnet and mainnet**. The regtest demo network uses a very lightweight development Proof-of-Work function, so testing can run quickly on a single computer.

## Limits we accept

RandomX doesn't make the network immune to large miners — rented CPUs/servers that usually mine Monero can easily switch to Zevrigo, and the salt change is only a minor obstacle. This is an accepted risk for any small chain using a popular algorithm.

## Code without `unsafe`

Zevrigo's own code is written without `unsafe` and without floating-point numbers — every consensus calculation uses integers. The one exception is inside the official third-party RandomX library, which genuinely needs it for performance.

For binary encoding, transaction, and block structure details, see [Address & Transaction Format](/docs/format-alamat-dan-transaksi/). For coin supply rules, see [Tokenomics](/docs/tokenomik/).
