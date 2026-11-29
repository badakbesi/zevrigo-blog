---
judul: Android wallet update, first test APK passes testing
ringkasan: The Zevrigo wallet can now be built for Android with the same core as the desktop version. The first test APK passed testing on a developer phone; a signed release APK is being prepared.
---
The Zevrigo desktop wallet is built with Tauri 2, and the wallet's core is written in Rust. On 14 November 2026, that same core was successfully built for Android. The result is a first test APK for arm64 phones.

## What's the same as the desktop version

- Creating a new wallet with a 24-word recovery phrase, or restoring a wallet from the phrase.
- Receiving, sending, and viewing transaction history.
- The recovery phrase is locked with a password on the device, using Argon2id and XChaCha20-Poly1305.
- Uses the regtest demo network directly via the `demo-gerbang-rpc.zevrigo.online` gateway.

## What's specific to Android

- The wallet is stored in the app's own data folder. This folder is deleted along with the app if it is uninstalled, so the 24 words remain the only backup.
- The RPC gateway's HTTPS certificate is checked against Android's system root certificate list, the same as any other app on the phone.
- On the phone screen, the menu moves to the bottom with five large buttons.

## Status

This test APK was built in debug mode. On 15 November 2026 it passed its first test on a developer phone: creating a wallet, connecting to the RPC gateway over HTTPS, receiving coins from the faucet, and sending a transaction.

This test APK is **not being shared**. What will be shared is a release APK signed with the release key. That APK will appear on the [Download page](/unduh/) along with its SHA-256 fingerprint. Do not install a Zevrigo APK from any other source.

What's left to do before the APK is shared:

1. A release signing key, with the SHA-256 fingerprint announced alongside the file.
2. A faucet button directly in the app.
3. Demo Investor registration from the app, with a signed message.
4. A view for coins locked for vesting on the demo network.

In the meantime, the desktop wallet can already be tried via the [wallet and faucet guide](/artikel/panduan-wallet-dan-faucet/).
