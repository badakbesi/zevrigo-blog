---
judul: Status Jaringan Regtest
ringkasan: Keadaan jaringan demo regtest sekarang: tanggal mulai, genesis, alamat seed, layanan, dan aplikasi yang sudah dirilis.
kategori: regtest
urutan: 1
---
> **Keadaan 14 Desember 2026.** Jaringan demo regtest dimulai ulang dari blok 0 pada 13 Desember 2026. Chain, saldo, dan wallet operator sebelumnya dihapus. Koin demo tidak bernilai, tidak bisa dijual, dan bisa hilang saat jaringan di-reset.

## Identitas jaringan

| Hal | Nilai |
|---|---|
| Dimulai | 13 Desember 2026 |
| Genesis (blok 0) | `8b9eb3187250bbdfe1577ebcb668c30003213a9ee6a4424427b08e38da364dab` |
| Upacara genesis (blok 100) | `22485e155a97a622fca06c136ff080d3b6ff797dbcc627b3c47ec8e22f40507b` |

Genesis regtest sama di setiap komputer, jadi jaringan demo resmi dikenali dari seed resminya:

```
/dns4/zevrigo-regtest-seed-p2p.zevrigo.online/tcp/443/tls/sni/zevrigo-regtest-seed-p2p.zevrigo.online/ws/p2p/12D3KooWScr7iS3F2o8Ffd5ffpSPkXcJ4Yz11Jezgrud2aXQZXZc
```

Node yang dibangun dari repo inti versi sekarang tersambung ke seed ini dengan `--seed-resmi`, tanpa perlu menyalin alamat di atas.

## Layanan

| Layanan | Alamat | Keadaan |
|---|---|---|
| Explorer | [zevrigo-regtest-explorer.zevrigo.online](https://zevrigo-regtest-explorer.zevrigo.online) | aktif |
| Gerbang RPC untuk wallet | `zevrigo-regtest-gerbang-rpc.zevrigo.online` | aktif |
| Faucet | [halaman faucet](https://zevrigo-regtest-explorer.zevrigo.online/faucet/) | aktif, diisi 50.000 ZVRG pada 13 Desember 2026 |
| Seed P2P | `zevrigo-regtest-seed-p2p.zevrigo.online` | aktif |

Alamat lama berawalan `demo-` sudah dimatikan.

## Aplikasi

| Aplikasi | Keadaan | Rilis |
|---|---|---|
| Zevrigo Wallet Regtest 0.1.0 (Windows, Linux, Android) | dirilis 14 Desember 2026 | [wallet-v0.1.0](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/tag/wallet-v0.1.0); unduh [Windows](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/download/wallet-v0.1.0/zevrigo-wallet-regtest-0.1.0-x64-setup.exe), [Linux](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/download/wallet-v0.1.0/zevrigo-wallet-regtest-0.1.0-x86_64.AppImage), [Android](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/download/wallet-v0.1.0/zevrigo-wallet-regtest-0.1.0-android.apk) |
| Zevrigo Explorer Regtest 0.1.0 (Windows, Linux, Android) | dirilis 14 Desember 2026 | [explorer-app-v0.1.0](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/tag/explorer-app-v0.1.0); unduh [Windows](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/download/explorer-app-v0.1.0/zevrigo-explorer-regtest-0.1.0-x64-setup.exe), [Linux](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/download/explorer-app-v0.1.0/zevrigo-explorer-regtest-0.1.0-x86_64.AppImage), [Android](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/download/explorer-app-v0.1.0/zevrigo-explorer-regtest-0.1.0-android.apk) |
| Zevrigo Node Mobile Regtest 0.1.0 (Android, node + penambang di HP) | dirilis 25 Desember 2026 | [node-mobile-regtest-v0.1.0](https://github.com/badakbesi/zevrigo-node-mobile-regtest/releases/tag/node-mobile-regtest-v0.1.0); unduh [Android APK](https://github.com/badakbesi/zevrigo-node-mobile-regtest/releases/download/node-mobile-regtest-v0.1.0/zevrigo-node-mobile-regtest-0.1.0-android.apk); [panduan](/docs/menjalankan-node-mobile/) |
| Zevrigo Node Regtest 0.1.0 (Windows, Linux, node + penambang di komputer) | dirilis 25 Desember 2026 | [node-desktop-regtest-v0.1.0](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases/tag/node-desktop-regtest-v0.1.0); unduh [Windows](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases/download/node-desktop-regtest-v0.1.0/zevrigo-node-desktop-regtest-0.1.0-x64-setup.exe), [Linux](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases/download/node-desktop-regtest-v0.1.0/zevrigo-node-desktop-regtest-0.1.0-x86_64.AppImage); [panduan](/docs/menjalankan-node-desktop/) |
| Zevrigo Node VPS Regtest 0.1.0 (Android, kendali VPS) | dirilis 26 Desember 2026 | [zevrigo-node-vps-remote-android](https://github.com/badakbesi/zevrigo-node-vps-remote-regtest/releases/tag/zevrigo-node-vps-remote-android); unduh [Android APK](https://github.com/badakbesi/zevrigo-node-vps-remote-regtest/releases/download/zevrigo-node-vps-remote-android/zevrigo-node-vps-remote-regtest-0.1.0-android.apk); [panduan](/docs/menjalankan-node-vps-remote/) |
| Paket VPS regtest (Linux x86_64, dipasang oleh aplikasi VPS) | dirilis 26 Desember 2026 | [zevrigo-regtest-vps](https://github.com/badakbesi/zevrigo-node-regtest/releases/tag/zevrigo-regtest-vps) |
| Paket peserta regtest (terminal, Windows/Linux) | dirilis 26 Desember 2026 | [zevrigo-regtest-peserta](https://github.com/badakbesi/zevrigo-node-regtest/releases/tag/zevrigo-regtest-peserta) |

APK regtest ditandatangani kunci rilis regtest dengan sidik sertifikat `44dc10a5991293f34f6621f8948430b915cdf2d23241568f9fc61fb68fc94767`. Daftar lengkap berkas dan SHA-256: [Unduhan Regtest](/docs/unduhan-regtest/).

## Risiko jaringan demo

Jaringan demo memakai Proof of Work regtest yang sangat murah: siapa pun yang menjalankan node dan penambang bisa membuat chain lebih panjang dan menulis ulang riwayatnya. Itu disengaja agar siapa pun bisa mencoba menambang tanpa alat khusus. Jangan menerima koin demo sebagai pembayaran apa pun.
