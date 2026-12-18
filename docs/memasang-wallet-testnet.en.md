---
judul: Installing the Testnet Wallet
ringkasan: Zevrigo Wallet for the public testnet network: release status, how to check the file fingerprint, and creating a new wallet.
---
> **Zevrigo Wallet Testnet 0.1.0 was released on 18 December 2026** on [GitHub Releases zevrigo-wallet-testnet](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/tag/wallet-v0.1.0), alongside the public launch of the testnet network. Windows, Android, and Linux (AppImage) were released at the same time.

| File | SHA-256 | Download |
|---|---|---|
| `zevrigo-wallet-testnet-0.1.0-x64-setup.exe` (Windows 10/11, 64-bit) | `7d2b569ffda93660f553ac5a8e7de0e6cb3b2e8fa1674b33965c199e2da9fddc` | [Download .exe](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/download/wallet-v0.1.0/zevrigo-wallet-testnet-0.1.0-x64-setup.exe) |
| `zevrigo-wallet-testnet-0.1.0-android.apk` (Android 7.0 or newer) | `40eef5cb7f3bd5e39f39ae04b3b6fd3575179f0071acc0c3f665b9da98a7ab92` | [Download .apk](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/download/wallet-v0.1.0/zevrigo-wallet-testnet-0.1.0-android.apk) |
| `zevrigo-wallet-testnet-0.1.0-x86_64.AppImage` (Linux x86_64, glibc 2.35 or newer) | `8ea2a2c112f094470e5e03bae20e2f77ec3d7c425594bcc68200a26f6d75e319` | [Download .AppImage](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/download/wallet-v0.1.0/zevrigo-wallet-testnet-0.1.0-x86_64.AppImage) |

Official fingerprint list for this release: [SHA256SUMS.txt](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/download/wallet-v0.1.0/SHA256SUMS.txt).

The testnet wallet uses a separate app identity from the regtest wallet, so both can be installed on the same device without conflict. Balances from the previous trial testnet genesis (timestamp 0) are no longer valid on this new genesis.

## 1. Download and check the file fingerprint

Download only from the links above, which all point to GitHub Releases `badakbesi/zevrigo-wallet-testnet`. See also [Basic Security Rules](/docs/aturan-keamanan/). Every release includes `SHA256SUMS.txt`. **Always check the file fingerprint before installing.**

```powershell
Get-FileHash .\<file-name>-x64-setup.exe -Algorithm SHA256
```

```bash
sha256sum <file-name>-x86_64.AppImage
```

If the number does not match the line in `SHA256SUMS.txt` exactly, delete the file and do not install it.

## 2. Install

- **Windows**: the installer is not code-signed yet, so SmartScreen shows a warning. Choose **More info**, then **Run anyway**, only after the SHA-256 fingerprint matches.
- **Linux**: the AppImage runs directly without installing (`chmod +x`, then run it). It needs FUSE 2 (`libfuse2` on Ubuntu 22.04, `libfuse2t64` on Ubuntu 24.04 and newer), or add `--appimage-extract-and-run`.
- **Android**: testnet APKs are signed with testnet's own release key, certificate fingerprint `c3a22e04583a61fe6f133a35c4315e22ef78f7dcfa7a4b798ce4ed715f196cf6` (different from the regtest key). **Do not install Zevrigo APKs from any other source.**

## 3. Create a new wallet

1. Choose **New wallet**, then **Create recovery phrase**.
2. Write the 24 words that appear on paper, in order. Do not take a screenshot or store them in a chat or digital note.
3. Re-enter the words you are asked for to confirm, then create a password of at least 8 characters.

Those 24 words are the only backup of your wallet: anyone who holds them can spend your coins. The password only locks the phrase on this device and cannot recover the wallet without the 24 words.

The testnet wallet uses the built-in official gateway `testnet-gerbang-rpc.zevrigo.online`. Testnet addresses always start with `tzvrg1q`. Testnet coins come from the [testnet faucet](https://testnet-faucet.zevrigo.online), funded once the genesis coins mature (100 blocks). See [Testnet Network Status](/docs/status-jaringan-testnet/) for the current state.
