---
judul: Using the Explorer
ringkasan: View blocks, transactions, and coin supply via the web explorer or the explorer app.
---
The [official explorer](https://zevrigo-regtest-explorer.zevrigo.online) shows the demo network's system data: blocks, transaction summaries, and coin supply. The explorer does **not** show other people's individual balances or addresses — only aggregate system data.

## In a browser

Open `https://zevrigo-regtest-explorer.zevrigo.online` directly, or press the **Explorer** button on any history entry in your wallet to open that transaction directly.

## Via the Explorer app

The Explorer app (Windows, Linux, Android) is a window into the same official explorer, storing no data of its own, with no cookies and no camera permission. Handy if you don't want to open a separate browser. Download it from the [Download page](/unduh/).

## Checking data directly

Anyone can check chain data directly via RPC, without the explorer. For example, checking an address's holdings via `scan_utxos`:

```bash
curl -s https://zevrigo-regtest-gerbang-rpc.zevrigo.online \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"scan_utxos","params":{"payloads":["<payload-hex-64-chars>"]}}'
```

The full list of RPC methods is in the [RPC API documentation](/docs/rpc-api/) under Technical Documentation.
