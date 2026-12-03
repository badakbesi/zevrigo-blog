---
judul: Security and Privacy
ringkasan: What data Zevrigo apps send, who can see it, and how to turn off the built-in demo gateway.
---
## Basic rules

- **The 24-word recovery phrase and password are never requested by anyone**, including the Zevrigo team. Anyone asking for them is not from the Zevrigo team.
- The recovery phrase, password, and secret keys are **never sent** anywhere. The wallet file is locked with a password and stays only on your device.
- The Zevrigo apps (Wallet, Explorer, Node) send no analytics, telemetry, or error reports.

## What the demo gateway sees

To show the balance and send coins, the wallet contacts one node — by default the public demo gateway `zevrigo-regtest-gerbang-rpc.zevrigo.online`, run behind Cloudflare. That gateway can see:

- which addresses your wallet checks;
- your IP address, through Cloudflare.

The gateway does not store IP addresses and does not log request contents. Cloudflare processes traffic under its own [privacy policy](https://www.cloudflare.com/privacypolicy/).

The faucet stores the recipient address for 24 hours, only to enforce the one-request-per-address-per-day limit.

## Camera (wallet)

The camera is used only when you press **Scan QR** on the Send screen. Images are processed on the device to read the QR code, are not stored, and are not sent anywhere.

## Using your own node (without the built-in gateway)

Open **Settings**, Node section, then enter your own node's address — for example `http://127.0.0.1:28801` for a local regtest node. After that the wallet only contacts that node. The **Use default** button switches back to the demo gateway. See [Running Your Own Node](/docs/menjalankan-node-sendiri/) for how to set up a node.

## License

Every Zevrigo app is licensed under MIT or Apache-2.0, at your option, and provided "as is" without warranty of any kind. The full privacy policy and license text is shown during installation of each app.
