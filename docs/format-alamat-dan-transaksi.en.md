---
judul: Address and Transaction Format
ringkasan: The bech32m address structure, two output kinds, and Zevrigo's canonical binary transaction encoding.
---
## Addresses

A Zevrigo address is `bech32m(HRP, [kind] ‖ payload)`, with a different HRP per network:

| Network | HRP | Example |
|---|---|---|
| Regtest | `rzvrg` | `rzvrg1qtfhjsfflxh307x4skzrt3jrlwvg4jes32ljmut9fsxyrd939mseq59qlxg` |
| Testnet | `tzvrg` | `tzvrg1qtfhjsfflxh307x4skzrt3jrlwvg4jes32ljmut9fsxyrd939mseq4f4dkt` |
| Mainnet | `zvrg` | not launched yet |

Nodes and wallets reject addresses with a different network's HRP. Keys are derived from a BIP39 phrase via BIP32 with the path `m/44'/1'/0'/branch/index` (`branch` 0 = receive, 1 = change; `coin` `1` is used for both regtest and testnet per the SLIP-44 "testnet for all coins" convention).

## Two output kinds

```
Output {
  amount:  varint<128>   // amount in quanta, ≥ 1
  kind:    u8            // 0 or 1
  payload: bytes32
}
```

| `kind` | Name | `payload` | How it's spent |
|---|---|---|---|
| 0 | Single key | BIP340 x-only public key (32 bytes) | One Schnorr signature |
| 1 | Condition | Hash of a condition structure (m-of-n keys + time lock) | Reveal the condition + m signatures, time lock satisfied |

Type-1 outputs are used for multi-signature (MuSig2) and/or time locks (`lock_height`) — for example an investor allocation locked until a certain block height, explained in [Tokenomics](/docs/tokenomik/) under the genesis allocation section.

## Transactions

Every transaction has a **body** (hashed into the txid) and **witness** data (signatures, not hashed into the txid — signatures never affect the txid):

```
TxBody {
  version: u8        // = 1
  tx_kind: u8         // 0 ordinary, 1 coinbase
  inputs:  vec<Input>     // ordinary transactions only
  outputs: vec<Output>
}

Input {
  prev_txid:  bytes32
  prev_index: varint<32>
}
```

- `txid = BLAKE3-derive_key("zevrigo 2026-10-28 txid", encode(TxBody))`.
- `wtxid` also hashes the witness; used for the header's Merkle root, so blocks still cover signatures.
- A coinbase transaction carries its `height` in the body — it's impossible for two coinbase transactions to share a txid.

## Encoding principles

1. **One value, one encoding** — every structure has exactly one valid byte representation; another encoding for the same value is rejected.
2. **No floating point** — every number is an unsigned integer.
3. Numbers use minimal LEB128 varints (the last byte can't be zero unless the value itself is 0).
4. Hashes use BLAKE3 `derive_key` mode with a different context string per use (txid, wtxid, Merkle, block ID, etc.), so hashes for different purposes can never collide across uses.

The full specification (including the byte-offset table and test vectors) is in `docs/reference/spesifikasi-format-v0.1.md` in the [Zevrigo core repository](https://github.com/badakbesi/zevrigo).
