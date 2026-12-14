---
judul: Menjalankan Node Sendiri
ringkasan: Cara menjalankan node dan penambang regtest sendiri tanpa bergantung pada gerbang demo bawaan, dan keadaan rilisnya.
kategori: regtest
urutan: 5
---
Menjalankan node sendiri membuat wallet Anda tidak bergantung pada gerbang RPC demo bawaan, dan Anda bisa ikut menambang.

## Keadaan rilis (14 Desember 2026)

| Cara | Keadaan | Rilis |
|---|---|---|
| Zevrigo Node Regtest (aplikasi Windows/Linux) | belum dirilis, sedang diuji | [zevrigo-node-desktop-regtest](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases) |
| Zevrigo Node VPS Regtest (Android, kendali VPS) | belum dirilis, sedang diuji | [zevrigo-node-vps-remote-regtest](https://github.com/badakbesi/zevrigo-node-vps-remote-regtest/releases) |
| Paket peserta (terminal) | belum dirilis, sedang diuji | [zevrigo-node-regtest](https://github.com/badakbesi/zevrigo-node-regtest/releases) |
| Dari kode sumber | bisa sekarang | [Menjalankan Node dari Sumber](/docs/menjalankan-node-dari-sumber/) |

Sampai aplikasi dan paket di atas dirilis, satu-satunya cara adalah membangun dari kode sumber.

## Zevrigo Node (aplikasi dengan tampilan)

Aplikasi dengan tombol: **Nyalakan node**, lihat status **Sinkron**, tempel alamat wallet Anda, lalu **Mulai menambang** satu blok setiap 1, 2, atau 5 menit.

Versi Android bekerja berbeda: aplikasi memasang dan mengendalikan node di **VPS milik Anda sendiri** lewat SSH (bukan di HP), sehingga node tetap berjalan walau HP mati. Syarat VPS: Linux x86_64, Ubuntu 22.04 atau lebih baru (atau Debian 12 ke atas), akses root/sudo, minimal 1 vCPU dan 1 GB RAM.

## Paket peserta (terminal, tanpa tampilan)

Satu arsip berisi node, penambang, dan CLI wallet, dengan skrip awal yang menyalakan node (tersambung ke seed resmi), membuat wallet baru bila belum ada (catat 24 kata yang muncul), lalu menambang satu blok setiap 2 menit dengan hadiah ke wallet itu. Cocok untuk WSL atau server tanpa tampilan.

## Mana yang dipilih?

| Kebutuhan | Pilih |
|---|---|
| Ingin tombol dan tampilan | Zevrigo Node (aplikasi) |
| WSL, server tanpa tampilan, atau suka terminal | Paket peserta, atau dari kode sumber |
| Node berjalan 24 jam tanpa komputer menyala | Zevrigo Node Android (kendali VPS) |
