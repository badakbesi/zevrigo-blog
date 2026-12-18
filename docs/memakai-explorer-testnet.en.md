---
judul: Using the Testnet Explorer
ringkasan: View testnet blocks, transactions, and coin supply with the web explorer or the Explorer 0.1.0 app.
---
The [testnet explorer](https://testnet-explorer.zevrigo.online) shows the public testnet network's system data: blocks, transaction summaries, and coin supply. The explorer does **not** show other people's balances or addresses individually, only aggregate system data.

## In a browser

Open `https://testnet-explorer.zevrigo.online` directly. Available now.

## With the Explorer app (available)

The Explorer app is a window into the same explorer, storing no data of its own, with no cookies and no camera permission. Release: [explorer-app-v0.1.0](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/tag/explorer-app-v0.1.0) (18 December 2026).

| File | Size | SHA-256 | Download |
|---|---|---|---|
| `zevrigo-explorer-testnet-0.1.0-x64-setup.exe` (Windows) | 1.9 MB | `94166fc207db17c5977c7c051bc66b5fd17d1df0dc9064ead72827018c71b257` | [Download .exe](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/download/explorer-app-v0.1.0/zevrigo-explorer-testnet-0.1.0-x64-setup.exe) |
| `zevrigo-explorer-testnet-0.1.0-android.apk` (Android) | 17.6 MB | `d90753909b94226b838386eeba086960be9b2e000f73e78c1e11f68a3297bbc4` | [Download .apk](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/download/explorer-app-v0.1.0/zevrigo-explorer-testnet-0.1.0-android.apk) |
| `zevrigo-explorer-testnet-0.1.0-x86_64.AppImage` (Linux x86_64) | 81.5 MB | `0e331c03d184845c6be9dc56e59dda09ce7b98dd2de7399925bddc67fec81afa` | [Download .AppImage](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/download/explorer-app-v0.1.0/zevrigo-explorer-testnet-0.1.0-x86_64.AppImage) |

Windows, Android, and Linux (AppImage) were released at the same time on 18 December 2026. Compare the fingerprints above with this release's [SHA256SUMS.txt](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/download/explorer-app-v0.1.0/SHA256SUMS.txt) before installing. The APK is signed with testnet's own release key, certificate fingerprint `c3a22e04583a61fe6f133a35c4315e22ef78f7dcfa7a4b798ce4ed715f196cf6`. The Windows installer is not code-signed yet; checking and installing works the same as in [Installing the Testnet Wallet](/docs/memasang-wallet-testnet/).

## Checking data directly

Anyone can check chain data directly over RPC, without the explorer. For example, checking an address with `scan_utxos`:

```bash
curl -s https://testnet-gerbang-rpc.zevrigo.online \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"scan_utxos","params":{"payloads":["<64-character-payload-hex>"]}}'
```

The full list of RPC methods is in [RPC API](/docs/rpc-api/) in the Technical Documentation section.
