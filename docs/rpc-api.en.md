---
judul: RPC API
ringkasan: The Zevrigo node's nine JSON-RPC methods, value encoding rules, and example curl calls.
---
The Zevrigo node provides JSON-RPC 2.0 over HTTP `POST /`. RPC is **not part of consensus** — changing it does not fork the chain.

## Transport

| Item | Value |
|---|---|
| Protocol | JSON-RPC 2.0 over HTTP `POST /`, `Content-Type: application/json` |
| Default address | `127.0.0.1`, local only (the node accepts no RPC connections from outside) |
| Default port | regtest 28801 · testnet 18801 · mainnet 8801 |
| Maximum request size | 1 MiB |
| Authentication | Regtest: none (local only). Public testnet/mainnet: via the official RPC gateway (`zevrigo-regtest-gerbang-rpc.zevrigo.online` for the demo), not directly to the node |

The public demo RPC gateway accepts `https://` via Cloudflare; the node itself stays plain HTTP without TLS on `127.0.0.1`.

## Value encoding

- **Coin amounts are always decimal strings in quanta**, with no leading zeros, no decimal point — never a JSON number, since `u128` quanta exceed JavaScript's number precision (2^53).
- 32-byte hashes (txid, block_id, payload) are written as lowercase hex strings, exactly 64 characters.
- Heights, timestamps, and sizes are ordinary JSON integers.

## Methods

| Method | Parameters | Purpose |
|---|---|---|
| `get_chain_info` | none | Height, chainwork, next target, total supply, mempool count |
| `get_block_hash` | `height` | The active chain's block ID at a given height |
| `get_block` | `block_id` | Header, size, txid list, and full encoding of one block |
| `get_block_template` | `payout_kind`, `payout_payload` | A ready-to-mine block template, including target and RandomX key |
| `submit_block` | `hex` | Submits a mined block; result is `accepted`/`duplicate`/`orphan`/`invalid` |
| `send_raw_transaction` | `hex` | Submits a signed transaction; result is `txid` |
| `get_mempool` | none | List of mempool txids |
| `scan_utxos` | `payloads` (1–64 hashes) | Unspent outputs for a set of addresses |
| `scan_mempool` | `payloads` (1–64 hashes) | Outputs being spent and pending outputs in the mempool |

### Example: checking an address's balance

```bash
curl -s https://zevrigo-regtest-gerbang-rpc.zevrigo.online \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"scan_utxos","params":{"payloads":["<payload-hex-64-chars>"]}}'
```

`payloads` is the x-only public key inside the address (not the `rzvrg1q...` address string itself) — see [Address & Transaction Format](/docs/format-alamat-dan-transaksi/) for how to decode it from a bech32m address.

### Example: viewing chain info

```bash
curl -s https://zevrigo-regtest-gerbang-rpc.zevrigo.online \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"get_chain_info","params":{}}'
```

## Error codes

| Code | Meaning |
|---|---|
| `-32700`, `-32600`, `-32601`, `-32602`, `-32603` | Standard JSON-RPC: malformed JSON, invalid request, method not found, invalid params, internal error |
| `1001` | Not found |
| `1002` | Invalid transaction (`data.reason` holds the violated validation rule) |
| `1003` | Invalid hex or canonical encoding |

The full specification (including every result's fields) is in `docs/reference/spesifikasi-rpc-v0.1.md` in the [Zevrigo core repository](https://github.com/badakbesi/zevrigo).
