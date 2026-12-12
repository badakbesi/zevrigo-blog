---
judul: Using the Explorer
ringkasan: View regtest blocks, transactions, and coin supply with the web explorer or the Explorer 0.1.0 app.
---
The [regtest explorer](https://zevrigo-regtest-explorer.zevrigo.online) shows the demo network's system data: blocks, transaction summaries, and coin supply. The explorer does **not** show other people's balances or addresses individually, only aggregate system data.

## In a browser

Open `https://zevrigo-regtest-explorer.zevrigo.online` directly. Available now.

## With the Explorer app (available)

The Explorer app is a window into the same explorer, storing no data of its own, with no cookies and no camera permission. Published release: [explorer-app-v0.1.0](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/tag/explorer-app-v0.1.0) (3 December 2026).

| File | Size | SHA-256 |
|---|---|---|
| `zevrigo-explorer-regtest-0.1.0-x64-setup.exe` (Windows) | 1.9 MB | `cb04d08c09c1eb19c51db2d3d398f98dcdd16931c4069f9538498eae30ca2be1` |
| `zevrigo-explorer-regtest-0.1.0-x86_64.AppImage` (Linux) | 81.5 MB | `8e1c2dc0f7a63b41126b585f71deeb574deb2b408132f1d218b2b9579b7b2f7c` |
| `zevrigo-explorer-regtest-0.1.0-android.apk` (Android) | 17.6 MB | `b6f66140397d8ccb885ff6bfc409d0b625ea500e87145059f8e2727848a4b989` |

Compare the fingerprints above with `SHA256SUMS.txt` on the release page before installing. The APK is signed with the regtest release key, certificate fingerprint `44dc10a5991293f34f6621f8948430b915cdf2d23241568f9fc61fb68fc94767`. The Windows installer and AppImage are not code-signed yet; checking and installing works the same as in [Installing the Wallet](/docs/memasang-wallet/).

## Checking data directly

Anyone can check chain data directly over RPC, without the explorer. For example, checking an address with `scan_utxos`:

```bash
curl -s https://zevrigo-regtest-gerbang-rpc.zevrigo.online \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"scan_utxos","params":{"payloads":["<64-character-payload-hex>"]}}'
```

The full list of RPC methods is in [RPC API](/docs/rpc-api/) in the Technical Documentation section.
