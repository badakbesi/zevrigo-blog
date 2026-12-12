---
judul: Sending and Receiving
ringkasan: How receiving with a QR code works, sending with a fee preview, and sending the full balance.
---
> **Status on 12 December 2026:** this page describes the regtest Zevrigo Wallet app, which has not been released yet (see [Installing the Wallet](/docs/memasang-wallet/)).

## Receiving

The **Receive** menu shows your wallet address as text and as a QR code, plus a `zevrigo:` payment URI that can be pasted directly into the sender's Send screen.

## Sending

1. Open the **Send** menu, fill in the destination address (or press **Scan QR**) and the amount. The **All** button sends the entire spendable balance, with the fee deducted from that amount (no change).
2. Press **Review and sign**. The confirmation screen shows the amount received, the fee, the total sent, and the change — all before the password is requested.
3. Enter the password, then send.

The default fee is 1 quantum per byte, around 190 quanta for an ordinary transaction — very small, since 1 ZVRG equals 10^18 quanta. If the balance changes between the preview and sending (for example the same coin was used by another transaction), the wallet does not sign and shows the new figures instead.

## Viewing history

Transactions land in a block within about 2 minutes and appear in the **History** menu. The **Explorer** button on each entry opens that transaction directly in the [official explorer](https://zevrigo-regtest-explorer.zevrigo.online).

## App lock

The wallet locks with a password every time the app opens, and automatically locks again after 1 minute in the background. This can be turned off in the **Settings** menu if not needed.
