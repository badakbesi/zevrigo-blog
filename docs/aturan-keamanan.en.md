---
judul: Basic Security Rules
ringkasan: Rules that apply to every Zevrigo network and app: recovery phrase, password, and official download sources.
---
These rules apply on every Zevrigo network (regtest, testnet, and mainnet later) and in every Zevrigo app.

## Recovery phrase and password

- **The 24-word recovery phrase and password are never requested by anyone**, including the Zevrigo team. Anyone asking for them is not from the Zevrigo team.
- Write the 24 words on paper, in order. Do not take a screenshot, and do not store them in a chat, email, or digital note.
- The recovery phrase, password, and secret keys are **never sent** anywhere by the Zevrigo apps. The wallet file is locked with a password and stays only on your device.

## Download sources

- Download apps only from the GitHub Releases of the official repos listed in [SUMBER_RESMI.md](https://github.com/badakbesi/zevrigo/blob/main/SUMBER_RESMI.md).
- Before installing, compare the file's SHA-256 with `SHA256SUMS.txt` on the release page. If it differs, delete the file.
- Android APKs for each network are signed with that network's release key; the certificate fingerprint is listed on the release page and in that network's documentation. An APK with a different certificate is not an official release.

## Test coins

Regtest and testnet coins have no value and are not an investment offer of any kind. Do not buy or sell test coins, and do not accept them as payment.
