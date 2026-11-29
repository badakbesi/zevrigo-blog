---
judul: Menjalankan Node Sendiri
ringkasan: Dua cara menjalankan node dan penambang sendiri tanpa bergantung pada gerbang demo bawaan.
kategori: panduan
urutan: 5
---
Menjalankan node sendiri membuat wallet Anda tidak bergantung pada gerbang RPC demo bawaan, dan bisa ikut menambang. Ada dua cara, tergantung preferensi Anda.

## Opsi A — Zevrigo Node (aplikasi dengan tampilan)

Aplikasi dengan tombol-tombol: **Nyalakan node**, lihat status **Sinkron**, tempel alamat wallet Anda, lalu **Mulai menambang** satu blok setiap 1, 2, atau 5 menit. Tersedia untuk Windows (installer) dan Linux (AppImage) di [halaman Unduh](/unduh/).

Versi Android bekerja berbeda: aplikasi memasang dan mengendalikan node di **VPS milik Anda sendiri** lewat SSH (bukan di HP), sehingga node tetap berjalan walau HP mati. Syarat VPS: Linux x86_64, Ubuntu 22.04 atau lebih baru (atau Debian 12 ke atas), akses root/sudo, minimal 1 vCPU dan 1 GB RAM.

## Opsi B — Paket peserta (terminal, tanpa tampilan)

Satu arsip berisi node, penambang, dan CLI wallet, dengan skrip awal (`peserta-demo-zevrigo.sh` untuk Linux, `.cmd` untuk Windows) yang otomatis:

1. Menyalakan node, tersambung ke seed resmi (`--seed-resmi`).
2. Membuat wallet baru bila belum ada (catat 24 kata yang muncul!).
3. Menambang satu blok setiap 2 menit, hadiah ke wallet itu.

Cocok untuk WSL karena murni baris perintah, tanpa kebutuhan tampilan grafis. Unduh dari [halaman Unduh](/unduh/), bagian paket peserta.

```bash
tar xzf peserta-demo-zevrigo-linux-x86_64.tar.gz
cd peserta-demo-zevrigo
./peserta-demo-zevrigo.sh
```

Hentikan dengan Ctrl-C; node ikut berhenti dengan rapi. Data disimpan di `~/.zevrigo` (Linux) atau `%USERPROFILE%\.zevrigo` (Windows).

## Mana yang dipilih?

| Kebutuhan | Pilih |
|---|---|
| Ingin tombol dan tampilan, biasa | Zevrigo Node (aplikasi) |
| WSL, server tanpa tampilan, atau suka terminal | Paket peserta |
| Node ingin berjalan 24 jam tanpa komputer menyala | Zevrigo Node Android (kendali VPS) |

Developer yang ingin membangun dan menjalankan node dari kode sumber langsung bisa membaca [Menjalankan Node dari Sumber](/docs/menjalankan-node-dari-sumber/) di bagian Dokumentasi Teknis.
