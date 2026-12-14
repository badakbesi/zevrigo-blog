---
judul: Menjalankan Node dari Sumber
ringkasan: Build node, miner, dan CLI dari kode sumber, lalu jalankan regtest sendiri atau tersambung ke jaringan demo.
kategori: teknis
urutan: 11
---
Bagian ini untuk developer yang ingin menjalankan node langsung dari kode sumber, bukan dari berkas rilis.

## Prasyarat

- Linux atau WSL2 pada filesystem Linux asli (bukan `/mnt/c`).
- Rust 1.99.0 lewat `rustup` (dikunci otomatis lewat `rust-toolchain.toml`, termasuk `rustfmt` dan `clippy`).
- Perangkat sistem: `make`, `bash`, `git`, `cmake`, dan `g++` (wajib sejak Proof-of-Work RandomX). Di Ubuntu: `sudo apt-get install -y cmake g++`.

## Verifikasi penuh

```bash
make check-all
```
Menjalankan pemeriksaan format, lint `clippy`, larangan `unsafe`/bilangan pecahan, dan seluruh test dalam satu perintah.

## Menjalankan node regtest

```bash
cargo run -p zevrigo-node -- --regtest --datadir ~/.zevrigo
```

Node membuat chain di `~/.zevrigo/regtest/chain.redb` dan mencetak alamat JSON-RPC (bawaan `http://127.0.0.1:28801`). Node juga mendengar P2P di `127.0.0.1:28800` dan mencetak PeerId-nya. Hentikan dengan Ctrl-C.

## Menyambungkan node kedua

```bash
cargo run -p zevrigo-node -- --regtest --datadir ~/.zevrigo-2 --rpc-port 28811 --p2p-port 28810 \
  --connect /ip4/127.0.0.1/tcp/28800/p2p/<PeerId>
```

Dengan `--p2p-ws-port <port>`, node juga mendengar P2P lewat WebSocket — dipakai seed di belakang proxy TLS seperti Cloudflare Tunnel. `--connect` juga menerima nama domain, misalnya `/dns4/<nama>/tcp/443/tls/sni/<nama>/ws/p2p/<PeerId>`.

## Tersambung ke jaringan demo resmi

```bash
cargo run -p zevrigo-node -- --regtest --datadir ~/.zevrigo --seed-resmi
```

`--seed-resmi` memakai seed bawaan node (sudah dikunci di kode), tanpa perlu menulis alamat seed secara manual.

## Menambang

```bash
cargo run -p zevrigo-miner -- --payout <kunci x-only hex 64 karakter> --blocks 10
```

Miner mengambil template dari node, mencari nonce, dan mengirim blok. Hadiah coinbase bisa dibelanjakan sesudah 100 blok. `--blocks 0` (bawaan) menambang terus sampai Ctrl-C. Untuk node `--testnet`, tambahkan `--testnet`: miner memakai RandomX mode cepat (±2,5 GB RAM) kecuali ditambahkan `--light` (256 MB, lebih lambat).

## Wallet CLI

```bash
cargo run -p zevrigo-cli -- --datadir ~/.zevrigo wallet-create
cargo run -p zevrigo-cli -- --datadir ~/.zevrigo address
cargo run -p zevrigo-cli -- --datadir ~/.zevrigo balance
cargo run -p zevrigo-cli -- --datadir ~/.zevrigo send --to <alamat rzvrg1...> --amount 1.5
```

Wallet CLI tersimpan di `~/.zevrigo/regtest/wallet.json` (izin `0600`), dikunci password sama seperti wallet desktop. `address` juga mencetak payload hex untuk dipakai `--payout` miner. Untuk skrip otomatis, password boleh diberikan lewat variabel lingkungan `ZEVRIGO_WALLET_PASSWORD`.

## Repo aplikasi

Kode inti (konsensus, P2P, RPC) ada di [zevrigo](https://github.com/badakbesi/zevrigo). Aplikasi punya repo sendiri yang bergantung pada crate inti lewat `../zevrigo`:

| Repo | Isi |
|---|---|
| [zevrigo-wallet-regtest](https://github.com/badakbesi/zevrigo-wallet-regtest) | Wallet desktop Windows dan Android |
| [zevrigo-explorer-regtest](https://github.com/badakbesi/zevrigo-explorer-regtest) | Explorer: indexer, API JSON, antarmuka web |
| [zevrigo-node-regtest](https://github.com/badakbesi/zevrigo-node-regtest) | Layanan jaringan demo, paket Docker, paket peserta, dan paket VPS |
| [zevrigo-node-desktop-regtest](https://github.com/badakbesi/zevrigo-node-desktop-regtest) | Zevrigo Node untuk Windows dan Linux (node dan penambang di komputer sendiri) |
| [zevrigo-node-vps-remote-regtest](https://github.com/badakbesi/zevrigo-node-vps-remote-regtest) | Zevrigo Node untuk Android (kendali node di VPS milik Anda lewat SSH) |
| [zevrigo-blog](https://github.com/badakbesi/zevrigo-blog) | Blog resmi dan dokumentasi ini |
