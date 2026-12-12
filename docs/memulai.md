---
judul: Memulai
ringkasan: Apa itu Zevrigo, bedanya tiga jaringan (regtest, testnet, mainnet), dan apa yang perlu Anda ketahui sebelum mencoba.
kategori: umum
urutan: 1
---
Zevrigo (ZVRG) adalah blockchain Proof-of-Work dengan model UTXO, ditulis dari nol dalam Rust. Dokumentasi ini dikelompokkan per jaringan: **Umum** (halaman ini), **Regtest**, **Testnet**, dan **Dokumentasi Teknis** untuk developer atau peserta yang ingin memahami protokolnya lebih dalam.

## Tiga jaringan terpisah

Sejak 1 Desember 2026 setiap jaringan Zevrigo punya aplikasi dan repo sendiri. Berkas aplikasi hanya dirilis di GitHub Releases repo masing-masing.

| Jaringan | Untuk apa | Koin | Keadaan |
|---|---|---|---|
| Regtest | belajar dan mencoba aplikasi | tidak bernilai, chain bisa di-reset | aktif |
| Testnet | menguji ketahanan dan keamanan jaringan sebelum mainnet | tidak bernilai, chain bisa dimulai ulang | sedang disiapkan |
| Mainnet | jaringan utama | belum ada | belum diluncurkan |

Koin regtest dan testnet bukan penawaran investasi apa pun dan tidak dipindahkan ke mainnet. Mainnet baru diluncurkan sesudah testnet publik berjalan stabil dan lolos serangkaian uji; lihat [Mainnet](/docs/mainnet/).

## Apa yang bisa Anda coba sekarang (regtest)

| Yang bisa dicoba | Keadaan 12 Desember 2026 | Halaman |
|---|---|---|
| Melihat jaringan lewat explorer web atau aplikasi Explorer | tersedia | [Memakai Explorer](/docs/memakai-explorer/) |
| Memasang wallet | aplikasi wallet regtest belum dirilis | [Memasang Wallet](/docs/memasang-wallet/) |
| Mendapatkan koin demo | faucet hidup, saldonya sedang kosong | [Mendapatkan Koin Demo](/docs/mendapatkan-koin-demo/) |
| Menjalankan node sendiri | Zevrigo Node dan paket peserta belum dirilis; bisa dibangun dari kode sumber | [Menjalankan Node Sendiri](/docs/menjalankan-node-sendiri/) |

Bagian Testnet diisi saat testnet publik dibuka.

## Sumber resmi

Repo, rilis, dan domain resmi Zevrigo tercantum di [SUMBER_RESMI.md](https://github.com/badakbesi/zevrigo/blob/main/SUMBER_RESMI.md) di repo inti. Kode sumber seluruh proyek berlisensi MIT atau Apache-2.0, sesuai pilihan Anda.
