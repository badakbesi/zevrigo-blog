---
judul: Using the Explorer
ringkasan: View regtest blocks, transactions, and coin supply with the web explorer or the Explorer 0.1.0 app.
---
The [regtest explorer](https://zevrigo-regtest-explorer.zevrigo.online) shows the demo network's system data: blocks, transaction summaries, and coin supply. The explorer does **not** show other people's balances or addresses individually, only aggregate system data.

## In a browser

Open `https://zevrigo-regtest-explorer.zevrigo.online` directly. Available now.

## With the Explorer app (available)

The Explorer app is a window into the same explorer, storing no data of its own, with no cookies and no camera permission. Release: [explorer-app-v0.1.0](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/tag/explorer-app-v0.1.0) (14 December 2026). The 0.1.0 files from 3 December 2026 have been withdrawn and are no longer valid; if still installed, uninstall them first.

| File | Size | SHA-256 | Download |
|---|---|---|---|
| `zevrigo-explorer-regtest-0.1.0-x64-setup.exe` (Windows) | 1.9 MB | `de60670f75b45245a4340c1f9991c0255de6f88de730bade6953d0958713d8bb` | [Download .exe](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/download/explorer-app-v0.1.0/zevrigo-explorer-regtest-0.1.0-x64-setup.exe) |
| `zevrigo-explorer-regtest-0.1.0-android.apk` (Android) | 17.6 MB | `4e9f0efbbc81d4dc8ba7e40fe8ca8f9273277faff7016e8679bdebca286adc2f` | [Download .apk](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/download/explorer-app-v0.1.0/zevrigo-explorer-regtest-0.1.0-android.apk) |
| `zevrigo-explorer-regtest-0.1.0-x86_64.AppImage` (Linux x86_64) | 81.5 MB | `1ea56d91627b943787e7dc1f2e9201bfd0db7168cd582595a3566c32c89c36e9` | [Download .AppImage](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/download/explorer-app-v0.1.0/zevrigo-explorer-regtest-0.1.0-x86_64.AppImage) |

The Linux version (AppImage) was added on 15 December 2026. Compare the fingerprints above with this release's [SHA256SUMS.txt](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/download/explorer-app-v0.1.0/SHA256SUMS.txt) before installing. The APK is signed with the regtest release key, certificate fingerprint `44dc10a5991293f34f6621f8948430b915cdf2d23241568f9fc61fb68fc94767`. The Windows installer is not code-signed yet; checking and installing works the same as in [Installing the Wallet](/docs/memasang-wallet/).

## Checking data directly

Anyone can check chain data directly over RPC, without the explorer. For example, checking an address with `scan_utxos`:

```bash
curl -s https://zevrigo-regtest-gerbang-rpc.zevrigo.online \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"scan_utxos","params":{"payloads":["<64-character-payload-hex>"]}}'
```

The full list of RPC methods is in [RPC API](/docs/rpc-api/) in the Technical Documentation section.
