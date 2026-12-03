---
judul: Installing the Wallet
ringkasan: Download Zevrigo Wallet for Windows, Linux, or Android, verify its fingerprint, then create a new wallet.
---
Zevrigo Wallet is available for Windows, Linux (AppImage), and Android, all from the [Download page](/unduh/) on this blog, with the same files also stored in the project's GitHub Releases.

## 1. Download and verify the file fingerprint

Every file has a SHA-256 fingerprint listed on the Download page and on the GitHub release page. **Always verify this fingerprint before installing.**

```powershell
Get-FileHash .\zevrigo-wallet-0.3.2-x64-setup.exe -Algorithm SHA256
```

```bash
sha256sum zevrigo-wallet-0.3.2-x86_64.AppImage
```

If the number that comes out doesn't match exactly what's listed on the Download page, delete the file and do not install it.

## 2. Install

- **Windows**: the installer isn't code-signed yet, so SmartScreen shows a warning. Choose **More info**, then **Run anyway** — only after the SHA-256 matches.
- **Linux**: the AppImage runs directly without installing (`chmod +x`, then run it). It needs FUSE 2 (`libfuse2` on Ubuntu 22.04, `libfuse2t64` on Ubuntu 24.04 and newer), or add `--appimage-extract-and-run`.
- **Android**: the APK is signed with Zevrigo's official release key. Android asks for permission to install from this source once. **Do not install a Zevrigo APK from any other source.**

## 3. Create a new wallet

1. Choose **New wallet**, then **Create recovery phrase**.
2. Write the 24 words that appear on paper, in order. Do not photograph the screen or save them in a chat or digital note.
3. Re-enter a few of the requested words to confirm, then set a password at least 8 characters long.

Those 24 words are your wallet's only backup — whoever holds them can spend your coins. The password only locks the phrase on this device and cannot restore the wallet without those 24 words.

Wallet 0.3 uses the **Regtest** network directly, via the built-in demo gateway `zevrigo-regtest-gerbang-rpc.zevrigo.online`. Continue to [Getting Demo Coins](/docs/mendapatkan-koin-demo/).
