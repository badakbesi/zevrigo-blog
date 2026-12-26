---
judul: Menjalankan Node Sendiri
ringkasan: Cara menjalankan node dan penambang regtest sendiri tanpa bergantung pada gerbang demo bawaan, dan keadaan rilisnya.
kategori: regtest
urutan: 6
---
Menjalankan node sendiri membuat wallet Anda tidak bergantung pada gerbang RPC demo bawaan, dan Anda bisa ikut menambang.

## Keadaan rilis (26 Desember 2026)

| Cara | Keadaan | Rilis |
|---|---|---|
| Zevrigo Node Mobile Regtest (Android, node + penambang di HP) | dirilis 25 Desember 2026 | [node-mobile-regtest-v0.1.0](https://github.com/badakbesi/zevrigo-node-mobile-regtest/releases/tag/node-mobile-regtest-v0.1.0); [panduan](/docs/menjalankan-node-mobile/) |
| Zevrigo Node Regtest 0.1.0 (aplikasi Windows/Linux, node + penambang di komputer) | dirilis 25 Desember 2026 | [node-desktop-regtest-v0.1.0](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases/tag/node-desktop-regtest-v0.1.0); [panduan](/docs/menjalankan-node-desktop/) |
| Zevrigo Node VPS Regtest 0.1.0 (Android, kendali VPS) | dirilis 26 Desember 2026 | [zevrigo-node-vps-remote-android](https://github.com/badakbesi/zevrigo-node-vps-remote-regtest/releases/tag/zevrigo-node-vps-remote-android); [panduan](/docs/menjalankan-node-vps-remote/) |
| Paket peserta regtest (terminal, Windows/Linux) | dirilis 26 Desember 2026 | [zevrigo-regtest-peserta](https://github.com/badakbesi/zevrigo-node-regtest/releases/tag/zevrigo-regtest-peserta); [unduhan](/docs/unduhan-regtest/) |
| Dari kode sumber | bisa sekarang | [Menjalankan Node dari Sumber](/docs/menjalankan-node-dari-sumber/) |

Untuk Android, **Zevrigo Node Mobile Regtest** dan **Zevrigo Node VPS Regtest 0.1.0** (kendali VPS), serta untuk Windows/Linux **Zevrigo Node Regtest 0.1.0**, sudah bisa dipakai sekarang (lihat [Menjalankan Node Mobile](/docs/menjalankan-node-mobile/), [Menjalankan Node Desktop](/docs/menjalankan-node-desktop/), dan [Menjalankan Node VPS Regtest](/docs/menjalankan-node-vps-remote/)). Untuk paket terminal, lihat [Unduhan Regtest](/docs/unduhan-regtest/) atau bangun dari kode sumber.

## Zevrigo Node (aplikasi dengan tampilan)

Aplikasi dengan tombol: **Nyalakan node**, lihat status **Sinkron**, tempel alamat wallet Anda, lalu **Mulai menambang** satu blok setiap 1, 2, atau 5 menit.

**Zevrigo Node Mobile Regtest** menjalankan node dan penambang **langsung di CPU HP**, tersambung sendiri ke seed resmi, dengan RPC hanya di dalam HP. Menambang memakai CPU dan baterai HP; bila aplikasi ditutup atau node dimatikan, penambang ikut berhenti.

**Zevrigo Node Regtest 0.1.0** melakukan hal yang sama di **Windows dan Linux** dengan tampilan desktop: node dan penambang berjalan di komputer sendiri, RPC di `127.0.0.1:28801`, dan tidak menyimpan kunci rahasia. Lihat [Menjalankan Node Desktop](/docs/menjalankan-node-desktop/) untuk unduhan, sidik SHA-256, dan petunjuk pemasangan (termasuk peringatan SmartScreen karena installer belum ditandatangani).

**Zevrigo Node VPS Regtest 0.1.0** bekerja berbeda: aplikasi memasang dan mengendalikan node di **VPS milik Anda sendiri** lewat SSH (bukan di HP), sehingga node tetap berjalan walau HP mati. Syarat VPS: Linux x86_64, Ubuntu 22.04 atau lebih baru (atau Debian 12 ke atas), akses root/sudo, minimal 1 vCPU dan 1 GB RAM. Lihat [Menjalankan Node VPS Regtest](/docs/menjalankan-node-vps-remote/).

## Paket peserta (terminal, tanpa tampilan)

Satu arsip berisi node, penambang, dan CLI wallet, dengan skrip awal yang menyalakan node (tersambung ke seed resmi), membuat wallet baru bila belum ada (catat 24 kata yang muncul), lalu menambang satu blok setiap 2 menit dengan hadiah ke wallet itu. Cocok untuk WSL atau server tanpa tampilan.

## Mana yang dipilih?

| Kebutuhan | Pilih |
|---|---|
| Ingin tombol dan tampilan, node + penambang langsung di HP Android | Zevrigo Node Mobile Regtest |
| Ingin tombol dan tampilan di Windows/Linux | Zevrigo Node Regtest 0.1.0 |
| Node berjalan 24 jam di VPS (HP hanya untuk kendali) | Zevrigo Node VPS Regtest 0.1.0 |
| WSL, server tanpa tampilan, atau suka terminal | Paket peserta, atau dari kode sumber |
