---
judul: Jaringan demo regtest dimulai ulang 13 Desember 2026
ringkasan: Chain regtest baru dari blok 0, seed baru, faucet terisi lagi, dan Zevrigo Wallet serta Explorer Regtest 0.1.0 dirilis ulang.
tanggal: 2026-12-14
kategori: Pengumuman
jaringan: regtest
penulis: Badak Besi
sampul: /sampul/regtest-pengumuman.jpg
---
Pada 13 Desember 2026 jaringan demo regtest Zevrigo dimulai ulang dari blok 0. Chain lama, saldo, dan wallet operator dihapus. Penyebabnya: program jaringan sebelumnya dibangun dari salinan kode yang tidak tercatat di repo inti, sehingga tidak bisa dibangun ulang dari sumber resmi. Sekarang node, layanan, dan aplikasi regtest dibangun dari repo inti [badakbesi/zevrigo](https://github.com/badakbesi/zevrigo) yang sama.

## Yang berubah

- **Seed resmi baru.** Node dari repo inti versi sekarang tersambung otomatis dengan `--seed-resmi`.
- **Saldo dan alamat lama tidak berlaku.** Buat wallet baru; wallet uji lama boleh dihapus.
- **Faucet diisi lagi** dengan 50.000 ZVRG.
- **Rilis aplikasi lama ditarik.** Zevrigo Wallet Regtest 0.1.0 dan Zevrigo Explorer Regtest 0.1.0 dirilis ulang 14 Desember 2026 untuk Windows dan Android. APK tetap ditandatangani kunci rilis regtest yang sama, sidik sertifikat `44dc10a5991293f34f6621f8948430b915cdf2d23241568f9fc61fb68fc94767`. Copot versi lama dulu sebelum memasang.
- **Nama layanan** semuanya berawalan `zevrigo-regtest-`. Alamat lama berawalan `demo-` sudah dimatikan.

## Identitas jaringan

| Hal | Nilai |
|---|---|
| Genesis (blok 0) | `8b9eb3187250bbdfe1577ebcb668c30003213a9ee6a4424427b08e38da364dab` |
| Upacara genesis (blok 100) | `22485e155a97a622fca06c136ff080d3b6ff797dbcc627b3c47ec8e22f40507b` |
| Seed | `/dns4/zevrigo-regtest-seed-p2p.zevrigo.online/tcp/443/tls/sni/zevrigo-regtest-seed-p2p.zevrigo.online/ws/p2p/12D3KooWScr7iS3F2o8Ffd5ffpSPkXcJ4Yz11Jezgrud2aXQZXZc` |

## Mulai

1. [Memasang Wallet](/docs/memasang-wallet/): unduh dari GitHub Releases dan cocokkan SHA-256.
2. [Mendapatkan Koin Demo](/docs/mendapatkan-koin-demo/): 100 ZVRG per permintaan.
3. [Memakai Explorer](/docs/memakai-explorer/): lihat transaksi Anda masuk blok.

Aplikasi Zevrigo Node, paket peserta, dan paket VPS masih diuji dan dirilis menyusul. Keadaan terbaru selalu ada di [Status Jaringan Regtest](/docs/status-jaringan-regtest/).

## Tetap jaringan demo

Koin regtest tidak bernilai, tidak bisa dijual, dan bukan penawaran investasi apa pun. Chain demo bisa ditulis ulang siapa pun yang menambang lebih banyak, dan bisa di-reset lagi. Jangan menerima koin demo sebagai pembayaran.
