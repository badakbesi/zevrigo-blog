---
judul: Join testing the Zevrigo regtest network, wave 1
ringkasan: We're inviting 5 to 10 people to try the Zevrigo wallet on Windows or Android for a week — grab demo coins from the faucet, send them to each other, and tell us what doesn't work.
---
We're opening wave 1 testing of the Zevrigo regtest network to 5 to 10 directly invited people, for one week from
when the invitation is sent. The goal is simple: see whether someone who has never used Zevrigo can install the wallet, get
demo coins, and send a transaction without help, and find problems that aren't visible from our own devices.

## This is a demo network

This network uses **regtest** mode. The ZVRG coins here are demo coins: they have no value, are not sold, and will not convert
to testnet or mainnet. The demo chain can be reset, and because regtest Proof of Work is very cheap, anyone who mines can
rewrite its history. Do not accept demo coins as payment for anything. This test is not an investment and there are no rewards.

## What we're asking you to try

1. Install wallet 0.3.2 from the [Download page](/unduh/), for Windows or Android, and verify its SHA-256 fingerprint.
2. Create a new wallet and write the 24-word recovery phrase on paper.
3. Request 100 demo ZVRG from the [faucet](https://demo-explorer.zevrigo.online/faucet/).
4. Send some coins to another participant, by pasting the address or scanning a QR code. Also try the **All** button.
5. Open the transaction in the explorer, in a browser, in the Explorer app, or on your phone.
6. Try the app lock: leave the wallet in the background for more than 1 minute, then reopen it with the password.

Full steps are in the [wallet and faucet guide](/artikel/panduan-wallet-dan-faucet/). Running your own node and
mining are not part of this wave; both are planned for the next wave.

## Faucet limits

100 ZVRG per request. One address can request once every 24 hours, and one visitor at most 5 times every 24 hours.
Across all visitors combined, at most 100 requests per day, refilled at 00:00 UTC (07:00 WIB).

## Security

- Download the wallet only from this blog's Download page or the GitHub release page for `badakbesi/zevrigo-wallet`. The official APK is signed
  with a certificate whose SHA-256 fingerprint is `1575be5a086d9242ec0661108cba4fd71276d0e94a40bca33749f991e9e30c1a`.
- The Windows installer is not code-signed yet, so Windows SmartScreen shows a warning. Only run it if the SHA-256
  matches.
- The 24-word recovery phrase and password are never requested by anyone, including us. Anyone asking for them is not from the
  Zevrigo team.

## How to report issues

There are two channels:

- **The participants' chat group**, for questions and stories. The link is in the invitation message.
- **[GitHub Issues](https://github.com/badakbesi/zevrigo/issues)**, for issues that need fixing. Choose the
  **Demo network test report** template. Reports there are public. If you don't have a GitHub account, just write in the group; we'll
  move it over.

What helps most in a report:

- your device and system version (e.g. Windows 11, or Android 14 on which phone brand);
- the wallet version (see **Settings**);
- what you did, step by step;
- what happened, and what you expected;
- screenshots, **without** the 24 words and without the password.

Small things help too: confusing text, a button that's hard to find, or a display that's cut off on a phone.

## What's not there yet

An address book, full transaction details, per-address balances, and incoming-coin notifications are not yet in wallet 0.3.2. Those features are
planned after this release.

## Privacy

The RPC gateway sees the addresses your wallet checks, since that's how the wallet reads balances. The gateway and faucet do not store
IP addresses. The faucet stores the recipient address for 24 hours to enforce the one-request-per-address limit. The wallet does not use analytics.

Once this wave is done, we'll write a summary of the findings and fixes on this blog.
