---
judul: Running a Node from Source
ringkasan: Build the node, miner, and CLI from source, then run your own regtest or connect to the demo network.
---
This section is for developers who want to run a node directly from source, rather than from a release build.

## Prerequisites

- Linux or WSL2 on a native Linux filesystem (not `/mnt/c`).
- Rust 1.99.0 via `rustup` (automatically pinned via `rust-toolchain.toml`, including `rustfmt` and `clippy`).
- System tools: `make`, `bash`, `git`, `cmake`, and `g++` (required since RandomX Proof-of-Work). On Ubuntu: `sudo apt-get install -y cmake g++`.

## Full verification

```bash
make check-all
```
Runs format checks, `clippy` lint, a ban on `unsafe`/floating point, and the entire test suite in one command.

## Running a regtest node

```bash
cargo run -p zevrigo-node -- --regtest --datadir ~/.zevrigo
```

The node creates its chain at `~/.zevrigo/regtest/chain.redb` and prints its JSON-RPC address (default `http://127.0.0.1:28801`). It also listens for P2P on `127.0.0.1:28800` and prints its PeerId. Stop with Ctrl-C.

## Connecting a second node

```bash
cargo run -p zevrigo-node -- --regtest --datadir ~/.zevrigo-2 --rpc-port 28811 --p2p-port 28810 \
  --connect /ip4/127.0.0.1/tcp/28800/p2p/<PeerId>
```

With `--p2p-ws-port <port>`, the node also listens for P2P over WebSocket — used by seeds behind a TLS proxy like Cloudflare Tunnel. `--connect` also accepts a domain name, for example `/dns4/<name>/tcp/443/tls/sni/<name>/ws/p2p/<PeerId>`.

## Connecting to the official demo network

```bash
cargo run -p zevrigo-node -- --regtest --datadir ~/.zevrigo --seed-resmi
```

`--seed-resmi` uses the node's built-in seed (already pinned in the code), with no need to type a seed address manually.

## Mining

```bash
cargo run -p zevrigo-miner -- --payout <x-only key, 64 hex chars> --blocks 10
```

The miner fetches a template from the node, searches for a nonce, and submits the block. The coinbase reward can be spent after 100 blocks. `--blocks 0` (default) mines continuously until Ctrl-C. For a `--testnet` node, add `--testnet`: the miner uses RandomX fast mode (~2.5 GB RAM) unless `--light` is added (256 MB, much slower).

## Wallet CLI

```bash
cargo run -p zevrigo-cli -- --datadir ~/.zevrigo wallet-create
cargo run -p zevrigo-cli -- --datadir ~/.zevrigo address
cargo run -p zevrigo-cli -- --datadir ~/.zevrigo balance
cargo run -p zevrigo-cli -- --datadir ~/.zevrigo send --to <address rzvrg1...> --amount 1.5
```

The CLI wallet is stored at `~/.zevrigo/regtest/wallet.json` (permissions `0600`), locked with a password just like the desktop wallet. `address` also prints the hex payload to use with the miner's `--payout`. For automated scripts, the password can be supplied via the `ZEVRIGO_WALLET_PASSWORD` environment variable.

## App repositories

The core code (consensus, P2P, RPC) lives in [zevrigo](https://github.com/badakbesi/zevrigo). The apps each have their own repo that depends on the core crate via `../zevrigo`:

| Repo | Contents |
|---|---|
| [zevrigo-wallet-regtest](https://github.com/badakbesi/zevrigo-wallet-regtest) | Desktop wallet for Windows and Android |
| [zevrigo-explorer-regtest](https://github.com/badakbesi/zevrigo-explorer-regtest) | Explorer: indexer, JSON API, web interface |
| [zevrigo-node-regtest](https://github.com/badakbesi/zevrigo-node-regtest) | Demo network services, Docker packages, participant package, and VPS package |
| [zevrigo-node-desktop-regtest](https://github.com/badakbesi/zevrigo-node-desktop-regtest) | Zevrigo Node for Windows and Linux (node and miner on your own computer) |
| [zevrigo-node-vps-remote-regtest](https://github.com/badakbesi/zevrigo-node-vps-remote-regtest) | Zevrigo Node for Android (control a node on your own VPS over SSH) |
| [zevrigo-blog](https://github.com/badakbesi/zevrigo-blog) | Official blog and this documentation |
