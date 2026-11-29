---
judul: Zevrigo Wallet 0.3.1 and Explorer app 0.1.0 for Windows and Android
ringkasan: The first public release of Zevrigo apps for the regtest demo network. A wallet with QR scanning, fee preview, send-all, and app lock, plus an explorer app, each for Windows and Android.
---
> Note, 28 November 2026: wallet 0.3.1 and the Explorer app 0.1.0 no longer connect to the demo network. Install the latest version from the [Download page](/unduh/).

On 21 November 2026 we published the first public release of the Zevrigo apps: **wallet 0.3.1** and the **Explorer app 0.1.0**, each for Windows and Android. All of them are for the regtest demo network. Demo coins have no value, cannot be sold, and can be lost when the network is reset.

The files and their SHA-256 fingerprints are on the [Download page](/unduh/).

## Wallet 0.3.1

The wallet release was held back until seven basic features were done. All of them have been tested on a developer's phone and computer:

- **QR code scanning** on the Send screen, using the phone's camera or a webcam. The address and amount fill in automatically.
- **`zevrigo:` payment URIs** created by the Receive screen can be pasted into the Send screen.
- **Fee preview**: the amount received, the fee, the total sent, and the change are shown before the password is requested. If the balance changes between the preview and sending, the wallet does not sign and shows the new figures instead.
- **Send all**: the All button sends the entire spendable balance, with the fee deducted from that amount, leaving no change.
- An **Explorer button** opens the transaction in the official explorer.
- **Full error messages** with technical details that can be copied for reporting.
- **App lock** with the wallet's password: when the app opens and after 1 minute in the background. It can be turned off in Settings.

Version 0.3.1 also fixed a "Request rejected 429" error on newly installed wallets. The wallet reads history from the first block, and the demo RPC gateway limits the number of requests per second. The wallet now waits and retries when rate-limited, saves its history-reading progress every 100 blocks, and still shows the balance even if history hasn't finished loading.

The Android APK runs on 64-bit and 32-bit phones with Android 7.0 or newer, and is signed with the Zevrigo release key. Its certificate fingerprint is listed on the Download page. Do not install a Zevrigo APK from any other source.

## Explorer app 0.1.0

The Explorer app opens the [official explorer](https://demo-explorer.zevrigo.online) in its own window: blocks, transactions, and the demo network's faucet. This app does not store or send any data of its own, does not request camera permission, and only opens the official explorer pages. Because its content comes from the public explorer, the app needs an internet connection.

## What's still missing

- The Windows installer is not code-signed yet, so Windows SmartScreen still shows a warning. Check the SHA-256 before installing.
- There's no address book, full transaction details, per-address balances, or incoming-coin notifications yet. Those features are planned after this release.
- The demo network runs on one VPS and one mining computer, so it may occasionally pause briefly.

Haven't tried it yet? Follow the [wallet and faucet guide](/artikel/panduan-wallet-dan-faucet/).
