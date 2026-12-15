---
judul: Installing the Wallet
ringkasan: Zevrigo Wallet for the regtest network: release status, how to check the file fingerprint, and creating a new wallet.
---
> **Zevrigo Wallet Regtest 0.1.0 was released on 14 December 2026** on [GitHub Releases zevrigo-wallet-regtest](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/tag/wallet-v0.1.0), for the regtest network restarted on 13 December 2026. The Linux version (AppImage) was added on 15 December 2026.

| File | SHA-256 | Download |
|---|---|---|
| `zevrigo-wallet-regtest-0.1.0-x64-setup.exe` (Windows 10/11, 64-bit) | `34ff941650d85256c19fee1a27d3b6d7c8c501e19d8992557d6948a588212fc9` | [Download .exe](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/download/wallet-v0.1.0/zevrigo-wallet-regtest-0.1.0-x64-setup.exe) |
| `zevrigo-wallet-regtest-0.1.0-android.apk` (Android 7.0 or newer) | `470b0ef7e5ef9b2a5fa6291c2b04374b978530056e849a98b8c72e817f7e97be` | [Download .apk](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/download/wallet-v0.1.0/zevrigo-wallet-regtest-0.1.0-android.apk) |
| `zevrigo-wallet-regtest-0.1.0-x86_64.AppImage` (Linux x86_64, glibc 2.35 or newer) | `a7cb94108b44d5012f9df8e896e305aa09f3378c22711f0d947beb633f75ac01` | [Download .AppImage](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/download/wallet-v0.1.0/zevrigo-wallet-regtest-0.1.0-x86_64.AppImage) |

Official fingerprint list for this release: [SHA256SUMS.txt](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/download/wallet-v0.1.0/SHA256SUMS.txt).

If you installed an older test version of Zevrigo Wallet on your phone, uninstall it before installing this version. Balances and addresses from the old chain are no longer valid.

## 1. Download and check the file fingerprint

Download only from the links above, which all point to GitHub Releases `badakbesi/zevrigo-wallet-regtest`. See also [Basic Security Rules](/docs/aturan-keamanan/). Every release includes `SHA256SUMS.txt`. **Always check the file fingerprint before installing.**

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
- **Android**: regtest APKs are signed with the regtest release key, certificate fingerprint `44dc10a5991293f34f6621f8948430b915cdf2d23241568f9fc61fb68fc94767`. **Do not install Zevrigo APKs from any other source.**

## 3. Create a new wallet

1. Choose **New wallet**, then **Create recovery phrase**.
2. Write the 24 words that appear on paper, in order. Do not take a screenshot or store them in a chat or digital note.
3. Re-enter the words you are asked for to confirm, then create a password of at least 8 characters.

Those 24 words are the only backup of your wallet: anyone who holds them can spend your coins. The password only locks the phrase on this device and cannot recover the wallet without the 24 words.

The regtest wallet uses the built-in demo gateway `zevrigo-regtest-gerbang-rpc.zevrigo.online`. Regtest addresses always start with `rzvrg1q`. Continue to [Getting Demo Coins](/docs/mendapatkan-koin-demo/).
