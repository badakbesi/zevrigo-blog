---
judul: "Guide: trying the Zevrigo wallet and faucet"
ringkasan: Install the Zevrigo wallet on Windows or Android, save your 24-word recovery phrase, request 100 demo ZVRG from the faucet, and send your first transaction. About 10 minutes.
---
This guide is for anyone who wants to try Zevrigo without running their own node. All you need is a Windows computer or an Android phone, and an internet connection. Every coin in this guide is a regtest demo coin with no value.

## 1. Install the wallet

Open the [Download page](/unduh/), then download the Windows installer `zevrigo-wallet-0.3.2-x64-setup.exe` or the Android APK `zevrigo-wallet-0.3.2-android.apk`. The files are stored on the project's GitHub release page, along with their SHA-256 fingerprints. Before installing, check the file's fingerprint, for example in PowerShell:

```powershell
Get-FileHash .\zevrigo-wallet-0.3.2-x64-setup.exe -Algorithm SHA256
```

The number that comes out must match exactly the SHA-256 fingerprint on the Download page and on the release page. If it differs, do not install it.

The Windows installer is not code-signed yet, so Windows SmartScreen will show a warning. Choose **More info**, then **Run anyway**. Before installing, the installer shows its privacy policy and license. On Android, allow installation from the browser or file app you're using, just once.

## 2. Create a wallet and save the 24 words

1. Open Zevrigo Wallet, choose **New wallet**, then **Create recovery phrase**.
2. Write down the 24 words that appear on paper, in the correct order. Do not photograph the screen and do not save them in a chat.
3. Fill in a few of the requested words from your notes, then set a password at least 8 characters long.
4. Press **Save wallet**.

Those 24 words are your wallet's only backup. Whoever holds them can spend your coins. Never share them, including with anyone claiming to be from the Zevrigo team.

The password locks the phrase on this device, and is also used to unlock the wallet every time the app opens or after 1 minute in the background. This app lock can be turned off in **Settings**. If the password is forgotten, the wallet can be restored with the 24 words via **Restore from phrase**.

## 3. Make sure the wallet is connected

Wallet 0.3 uses the **Regtest** network directly, with the built-in demo gateway node `https://demo-gerbang-rpc.zevrigo.online` (wallet 0.3.1 no longer connects; install the latest version from the [Download page](/unduh/)). The status bar at the top should read **Connected** along with the block height. The yellow REGTEST banner is a reminder that this is a demo network.

## 4. Request demo coins from the faucet

1. Open the **Receive** menu, then copy your address or show its QR code. Regtest addresses always start with `rzvrg1q`.
2. Open the [faucet page](https://demo-explorer.zevrigo.online/faucet/), paste the address, then press **Send coins**.
3. Wait about 2 minutes for the transaction to land in a block. The balance in **Summary** will increase by 100 ZVRG.

Faucet limits: 100 ZVRG per request. One address can request once every 24 hours, and one visitor at most 5 times every 24 hours. Across all visitors combined, at most 100 requests per day, refilled every day at 00:00 UTC, or 07:00 WIB.

## 5. Send your first transaction

1. Open the **Send** menu, fill in the destination address (or press **Scan QR**) and the amount. The **All** button sends the entire spendable balance.
2. Press **Review and sign**. The confirmation screen shows the amount received, the fee, the total sent, and the change before the password is requested. The default fee is 1 quantum per byte, around 190 quanta for an ordinary transaction; that figure is very small, since 1 ZVRG equals 10^18 quanta.
3. Enter the password, then send.
4. The transaction lands in a block within about 2 minutes, and can be viewed in **History**. The **Explorer** button opens the transaction in the explorer.

## About privacy

The RPC gateway sees the addresses your wallet checks, since that's how the wallet reads balances. The gateway and faucet do not store IP addresses. The faucet stores the recipient address for 24 hours, to enforce the one-request-per-address limit. The wallet does not use analytics.

If you'd rather not depend on the gateway, you can run your own node and change the node address in **Settings**.

Details of the wallet 0.3.1 and explorer app release are in the [release article](/artikel/rilis-wallet-dan-explorer/).
