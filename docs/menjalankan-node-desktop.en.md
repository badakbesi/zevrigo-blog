---
judul: Running the Desktop Node
ringkasan: Download, install, and use Zevrigo Node Regtest 0.1.0 on Windows and Linux: a node + miner with a UI, reward address, block delay, SHA-256 checksums, and the Windows SmartScreen warning.
---
> **Zevrigo Node Regtest 0.1.0 was released on 25 December 2026** for Windows 10/11 x64 and Linux x86_64. This app runs a **node and miner on your own computer**, connecting on its own to the official seed of the regtest demo network restarted on 13 December 2026. The app neither creates nor stores private keys; RPC is bound to `127.0.0.1:28801` only.

## Download

| File | System | Size | SHA-256 | Download |
|---|---|---|---|---|
| `zevrigo-node-desktop-regtest-0.1.0-x64-setup.exe` | Windows 10/11 x64 (NSIS installer) | 6,268,705 bytes | `3704fe195fd256677f6c09774a1ac41d13d697a365558eaabfc29daa0ea74ef0` | [Download .exe](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases/download/node-desktop-regtest-v0.1.0/zevrigo-node-desktop-regtest-0.1.0-x64-setup.exe) |
| `zevrigo-node-desktop-regtest-0.1.0-x86_64.AppImage` | Linux x86_64 (AppImage) | 91,077,112 bytes | `052508e3ca0dfe4aab35eb5c512a648daf9102d0ccd612fdb7a0154e6dc61d73` | [Download .AppImage](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases/download/node-desktop-regtest-v0.1.0/zevrigo-node-desktop-regtest-0.1.0-x86_64.AppImage) |

Release page: [node-desktop-regtest-v0.1.0](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases/tag/node-desktop-regtest-v0.1.0). Official checksums: [SHA256SUMS.txt](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases/download/node-desktop-regtest-v0.1.0/SHA256SUMS.txt). See also [Basic Security Rules](/docs/aturan-keamanan/).

This build uses app commit `d98725d` and node + miner from core repo `badakbesi/zevrigo` commit `4401b8a` (including the mining round nonce fix).

## 1. Verify the checksum

Before installing, compare the SHA-256 of the file you downloaded with the value above or with `SHA256SUMS.txt`:

```powershell
Get-FileHash .\zevrigo-node-desktop-regtest-0.1.0-x64-setup.exe -Algorithm SHA256
```

```bash
sha256sum zevrigo-node-desktop-regtest-0.1.0-x86_64.AppImage
```

If the value does not match exactly, delete the file and do not run it.

## 2. Install

- **Windows:** run the `.exe` installer, then open **Zevrigo Node** from the Start menu. The installer is **not code-signed** (DEC-40), so Windows SmartScreen may show "Windows protected your PC". Once you have verified the SHA-256 against the value above, choose **More info → Run anyway**.
- **Linux:** make the AppImage executable and run it:

```bash
chmod +x zevrigo-node-desktop-regtest-0.1.0-x86_64.AppImage
./zevrigo-node-desktop-regtest-0.1.0-x86_64.AppImage
```

The AppImage needs FUSE 2: on Ubuntu/Debian `sudo apt install libfuse2`, on Ubuntu 24.04 `libfuse2t64`.

## 3. Start the node

In the **Node** card, click **Start node**. The status goes from **Starting** → **Connecting to network** → **Catching up chain** → **Synced**, along with **Local block height**, **Network height**, and **Connected peers**. The node connects on its own to the official seed `zevrigo-regtest-seed-p2p.zevrigo.online`; RPC on `127.0.0.1` serves only this computer and does not accept inbound connections from outside. **Open folder** takes you to the app's data folder.

To stop, click **Stop node**. If the miner is running, the app asks for confirmation because stopping the node stops the miner first; closing the window also stops the miner and then the node cleanly.

## 4. Start mining

In the **Mining** card:

1. Get a lowercase `rzvrg1...` regtest address from [Zevrigo Wallet](/docs/memasang-wallet/), then paste it into **Reward address**. The status must show **Valid address**.
2. Choose **Delay between blocks**: 1, 2, or 5 minutes. A 2-minute delay is recommended to be fair to other participants.
3. Click **Start mining** — enabled only when the node is **Synced** and the reward address is valid. Status becomes **Mining a block...** or **Waiting for delay**; click **Stop** to stop it.
4. The card shows **Blocks found this session** and the **Last 5 blocks found**, each with a **View in explorer** link to [the regtest explorer](/docs/memakai-explorer/).

Block rewards can be spent after 100 blocks; check the balance in Zevrigo Wallet. Demo coins have no value and can disappear when the network is reset.

## 5. Data, logs, and privacy

- The data folder is shared with the participant package: `%USERPROFILE%\.zevrigo` (Windows) or `~/.zevrigo` (Linux). **Do not run the desktop app and the participant package scripts at the same time** on the same data folder.
- The **Activity Log** card records node, miner, and app events, with filters (**All / Node / Miner**), **Copy log**, and **Report an issue**.
- The app never asks for private keys or wallet passwords and does not transmit credentials. The P2P seed and peers do see your IP address while connected. The privacy policy is in `PRIVASI-DAN-LISENSI.txt` inside the installer.

For a comparison with other ways to run a node, see [Running Your Own Node](/docs/menjalankan-node-sendiri/) and [Running the Mobile Node](/docs/menjalankan-node-mobile/).
