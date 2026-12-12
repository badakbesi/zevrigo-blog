---
judul: Installing the Wallet
ringkasan: Zevrigo Wallet for the regtest network: release status, how to check the file fingerprint, and creating a new wallet.
---
> **Status on 12 December 2026: the Zevrigo Wallet app for regtest has not been released yet** since the project was split per network (1 December 2026). The release will appear on [GitHub Releases zevrigo-wallet-regtest](https://github.com/badakbesi/zevrigo-wallet-regtest/releases). The steps below apply once that release is published.

## 1. Download and check the file fingerprint

Download only from the GitHub release page above. Every release includes `SHA256SUMS.txt`. **Always check the file fingerprint before installing.**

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
