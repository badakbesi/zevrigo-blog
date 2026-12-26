---
judul: Running the VPS Node (Android)
ringkasan: Install Zevrigo Node VPS Regtest on Android to set up and control a regtest node + miner on your own VPS over SSH: VPS requirements, installation, SSH key security, and remote control.
---
> **Zevrigo Node VPS Regtest 0.1.0 was released on 26 December 2026** for Android 6.0 (API 23) or newer. This app is **not** a node running on your phone: it installs and controls a node + miner on **your own Linux VPS** over SSH. The node keeps running on the VPS even when your phone is off or the app is closed. No node/wallet private keys are stored on the VPS.

## Download

| File | SHA-256 | Download |
|---|---|---|
| `zevrigo-node-vps-remote-regtest-0.1.0-android.apk` (Android 6.0+, 26,073,544 bytes) | `e2393709b0844b3296f1bd760fc5bd67038cde8da26952d244f6eeb37f8f4cc9` | [Download .apk](https://github.com/badakbesi/zevrigo-node-vps-remote-regtest/releases/download/zevrigo-node-vps-remote-android/zevrigo-node-vps-remote-regtest-0.1.0-android.apk) |

Release page: [zevrigo-node-vps-remote-android](https://github.com/badakbesi/zevrigo-node-vps-remote-regtest/releases/tag/zevrigo-node-vps-remote-android). Official checksums: [SHA256SUMS.txt](https://github.com/badakbesi/zevrigo-node-vps-remote-regtest/releases/download/zevrigo-node-vps-remote-android/SHA256SUMS.txt). See also [Basic Security Rules](/docs/aturan-keamanan/).

The APK is signed with the regtest release key, certificate fingerprint `44dc10a5991293f34f6621f8948430b915cdf2d23241568f9fc61fb68fc94767`, using signature schemes v2 + v3. **Do not install a Zevrigo APK from any other source.**

## What this app does

- Connects to your VPS over SSH (IP, port, username, VPS password from your provider) only for initial setup.
- Downloads the official **VPS package** `zevrigo-regtest-vps` from Zevrigo's GitHub release, verifies the package SHA-256 embedded in the app, then installs it as the `zevrigo-regtest-node` service.
- Creates an app SSH key and a controller token; the VPS password is not stored. After the SSH key is installed, the app can turn off SSH password login (recommended).
- Controls the node/miner via the VPS local controller RPC (`127.0.0.1:28808`) through an SSH tunnel. No free-form shell commands come from the UI.

The VPS package installed by this app: [zevrigo-regtest-vps](https://github.com/badakbesi/zevrigo-node-regtest/releases/tag/zevrigo-regtest-vps) (`zevrigo-regtest-vps-linux-x86_64.tar.gz`, SHA-256 `8cfb97426bf957d5e22cae2255e811884adf80cda2a05379cc5e52d1d6953747`).

## VPS requirements

- Linux **x86_64**, Ubuntu 22.04 or newer / Debian 12 or newer, with `systemd`.
- `root` or `sudo` access.
- At least 1 vCPU and 1 GB RAM, with enough free disk space.
- `curl` or `wget`, and a CA certificate bundle (`ca-certificates`).
- VPS IP address, SSH port, username, and password from your VPS provider.

## 1. Verify the checksum

Before installing, compare the SHA-256 of the file you downloaded with the value above or with `SHA256SUMS.txt`:

```powershell
Get-FileHash .\zevrigo-node-vps-remote-regtest-0.1.0-android.apk -Algorithm SHA256
```

```bash
sha256sum zevrigo-node-vps-remote-regtest-0.1.0-android.apk
```

If the value does not match exactly, delete the file and do not install it.

## 2. Install and create an app password

Open the APK on your Android phone and allow installation from this source if prompted. The app appears as **Zevrigo Node VPS Regtest**.

On first launch, create an **app password** (not the VPS password). This password locks the app and encrypts the VPS SSH key on your phone. If you forget it, the SSH key on the phone cannot be unlocked; the node on the VPS keeps running, but you will need the VPS provider's web console to re-enable SSH password login and reconnect.

## 3. Connect and install the node on the VPS

1. Enter the **VPS IP/hostname**, **SSH port**, **username**, and **VPS password**. The password is used only for initial setup.
2. The app checks the VPS (architecture, OS, systemd, sudo, disk/RAM, download tool, CA) and shows the SSH host key fingerprint. The fingerprint is trusted on first connection and saved; if it changes later, the app refuses to connect.
3. Tap **Install Zevrigo Node**. The app downloads the official package, verifies its SHA-256, installs the service, then verifies the controller responds.
4. (Recommended) Let the app **turn off SSH password login** on the VPS. Keep your VPS provider's web console access as an emergency path.

## 4. Control the node and mining

Once ready, the app shows **Node**, **Mining**, **Balance**, **VPS**, and **Activity Log** cards:

- **Node**: start/stop the node, see sync status, block height, and peers.
- **Mining**: paste a `rzvrg1...` regtest reward address from [Zevrigo Wallet](/docs/memasang-wallet/), choose a delay (1/2/5 minutes, 2 minutes recommended), then start/stop. Block rewards mature after 100 blocks.
- **VPS**: service status, CPU/load/RAM/disk, package version, CPU limit, public-node mode, token rotation, package update, VPS restart, revoke access, or uninstall.

Mining runs on the VPS, so your phone battery is not used for mining. Closing the app does not stop the node on the VPS.

## 5. Security and recovery

- **SSH fingerprint changed**: the app refuses to connect. This can mean the VPS was reinstalled or there is a network issue; check with your VPS provider before continuing.
- **Lost phone / forgotten app password**: remove the `zevrigo-node-android` key line from `~/.ssh/authorized_keys` via the VPS web console, or remove VPS data from the phone and reconnect. Node/chain data on the VPS is not deleted unless you choose uninstall with data removal.
- **No wallet keys on the VPS**. Rewards are only sent to the address you paste; check balance in Zevrigo Wallet.
- Demo coins have no value and can disappear when the network is reset.

Comparison with other options: [Running Your Own Node](/docs/menjalankan-node-sendiri/), [Running the Mobile Node](/docs/menjalankan-node-mobile/), [Running the Desktop Node](/docs/menjalankan-node-desktop/).
