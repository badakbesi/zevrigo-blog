---
judul: Running the Mobile Node
ringkasan: Download, install, and use Zevrigo Node Mobile Regtest on Android: a node and miner directly on your phone's CPU, reward address, block delay, and activity log.
---
> **Zevrigo Node Mobile Regtest 0.1.0 was released on 25 December 2026** for Android 6.0 (API 23) or newer, signed with the same regtest release key as Wallet and Explorer. This app runs a **node and miner directly on your phone's CPU** (not VPS control over SSH), for the regtest demo network restarted on 13 December 2026.

## Download

| File | SHA-256 | Download |
|---|---|---|
| `zevrigo-node-mobile-regtest-0.1.0-android.apk` (Android 6.0+, 4 ABIs: `arm64-v8a`, `armeabi-v7a`, `x86`, `x86_64`, 131,591,450 bytes) | `3aa86b89c3284d3a3d6426372431a88357e737a28164211c1c6206ccdd6dcf81` | [Download .apk](https://github.com/badakbesi/zevrigo-node-mobile-regtest/releases/download/node-mobile-regtest-v0.1.0/zevrigo-node-mobile-regtest-0.1.0-android.apk) |

Release page: [node-mobile-regtest-v0.1.0](https://github.com/badakbesi/zevrigo-node-mobile-regtest/releases/tag/node-mobile-regtest-v0.1.0). Official checksums: [SHA256SUMS-node-mobile-android-0.1.0.txt](https://github.com/badakbesi/zevrigo-node-mobile-regtest/releases/download/node-mobile-regtest-v0.1.0/SHA256SUMS-node-mobile-android-0.1.0.txt). See also [Basic Security Rules](/docs/aturan-keamanan/).

The APK is signed with the regtest release key, certificate fingerprint `44dc10a5991293f34f6621f8948430b915cdf2d23241568f9fc61fb68fc94767`, using signature schemes v2 + v3 and 16 KB zipalign. **Do not install a Zevrigo APK from any other source.** If you previously installed a test build of this app, update it directly with the file above (same signing key).

## 1. Verify the checksum

Before installing, compare the SHA-256 of the file you downloaded with the value above or in `SHA256SUMS-node-mobile-android-0.1.0.txt`:

```powershell
Get-FileHash .\zevrigo-node-mobile-regtest-0.1.0-android.apk -Algorithm SHA256
```

```bash
sha256sum zevrigo-node-mobile-regtest-0.1.0-android.apk
```

If the value does not match exactly, delete the file and do not install it.

## 2. Install

Open the `.apk` on your Android phone and allow installation from this source if prompted (Android asks for permission for the installer you use). The app appears as **Zevrigo Node Mobile Regtest**. No VPS, SSH, or extra account is needed.

## 3. Start the node

When opened, the app shows a notice that demo network coins have no value and that mining uses your phone's CPU and battery. Buttons at the top switch the language (Indonesian/English) and display theme (System/Light/Dark).

In the **Node** card:

1. Tap **Start node**. The status goes from **On** → **Connecting to network** → **Catching up chain** (with a progress percentage) → **Synced**.
2. The card shows **Local block height**, **Network height**, and **Connected peers**. The node connects on its own to the official seed `zevrigo-regtest-seed-p2p.zevrigo.online`; RPC stays inside this phone only.
3. To stop, tap **Stop node**. If the miner is running, the app asks for confirmation because stopping the node stops the miner first.

## 4. Start mining

In the **Mining** card:

1. Get a lowercase `rzvrg1...` regtest address from [Zevrigo Wallet](/docs/memasang-wallet/), then paste it into **Reward address** (using **Paste** or your usual paste gesture). The app checks the address format and network; the status must show **Valid address**.
2. Choose **Delay between blocks**: 1, 2, or 5 minutes. A 2-minute delay is recommended to be fair to other participants.
3. Tap **Start mining** — enabled only when the node is **Synced** and the reward address is valid. Miner status becomes **Mining a block...** or **Waiting for delay** with a countdown; tap **Stop** to stop it.
4. The card shows **Blocks found this session** and the **Last 5 blocks found**. Each block links to [the regtest explorer](/docs/memakai-explorer/) via **View in explorer**.

Block rewards can be spent after 100 blocks; check the balance in Zevrigo Wallet. Demo coins have no value and can disappear when the network is reset.

## 5. Activity log

The **Activity Log** card records events from the node, miner, and app. You can filter **All / Node / Miner**, use **Copy log** (for example for a bug report), **Report an issue**, or **Jump to latest**. The footer also links to the guide at `zevrigo.online` and the regtest explorer.

For a comparison with other ways to run a node, see [Running Your Own Node](/docs/menjalankan-node-sendiri/).
