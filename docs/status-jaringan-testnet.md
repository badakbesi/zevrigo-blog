---
judul: Status Jaringan Testnet
ringkasan: Keadaan jaringan testnet publik sekarang: tanggal mulai, genesis, alamat seed, layanan, dan aplikasi yang sudah dirilis.
kategori: testnet
urutan: 1
---
> **Keadaan 18 Desember 2026.** Jaringan testnet publik dimulai dari blok 0 pada 18 Desember 2026 pukul 12.00 WIB. Genesis percobaan sebelumnya (cap waktu 0) dihentikan dan tidak berlaku lagi. Koin testnet tidak bernilai, tidak bisa dijual, dan bisa hilang bila chain direset sebelum mainnet diluncurkan.

## Identitas jaringan

| Hal | Nilai |
|---|---|
| Dimulai | 18 Desember 2026, pukul 12.00 WIB |
| Genesis (blok 0) | `d2742fa63b84119390a3d3cbbb2c0eb07ebc78fa6fd812193c832c82d7ddce4f` |

Genesis testnet sama di setiap komputer, jadi jaringan testnet resmi dikenali dari seed resminya:

```
/dns4/testnet-seed-p2p.zevrigo.online/tcp/443/tls/sni/testnet-seed-p2p.zevrigo.online/ws/p2p/12D3KooWJoBdaV8kawi8uGwX5EeZbFYqfNuGvVM2y6tam6hDwZri
```

Node yang dibangun dari repo inti versi sekarang tersambung ke seed ini secara otomatis (bawaan aktif untuk testnet), tanpa perlu menyalin alamat di atas atau memakai `--seed-resmi` seperti regtest.

## Layanan

| Layanan | Alamat | Keadaan |
|---|---|---|
| Explorer | [testnet-explorer.zevrigo.online](https://testnet-explorer.zevrigo.online) | aktif |
| Gerbang RPC untuk wallet | `testnet-gerbang-rpc.zevrigo.online` | aktif |
| Faucet | [testnet-faucet.zevrigo.online](https://testnet-faucet.zevrigo.online) | aktif, menunggu koin genesis matang (100 blok, perkiraan sekitar 19 Desember 2026) sebelum bisa mengirim |
| Seed P2P | `testnet-seed-p2p.zevrigo.online` | aktif |

## Aplikasi

| Aplikasi | Keadaan | Rilis |
|---|---|---|
| Zevrigo Wallet Testnet 0.1.0 (Windows, Linux, Android) | dirilis 18 Desember 2026 | [wallet-v0.1.0](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/tag/wallet-v0.1.0); unduh [Windows](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/download/wallet-v0.1.0/zevrigo-wallet-testnet-0.1.0-x64-setup.exe), [Linux](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/download/wallet-v0.1.0/zevrigo-wallet-testnet-0.1.0-x86_64.AppImage), [Android](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/download/wallet-v0.1.0/zevrigo-wallet-testnet-0.1.0-android.apk) |
| Zevrigo Explorer Testnet 0.1.0 (Windows, Linux, Android) | dirilis 18 Desember 2026 | [explorer-app-v0.1.0](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/tag/explorer-app-v0.1.0); unduh [Windows](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/download/explorer-app-v0.1.0/zevrigo-explorer-testnet-0.1.0-x64-setup.exe), [Linux](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/download/explorer-app-v0.1.0/zevrigo-explorer-testnet-0.1.0-x86_64.AppImage), [Android](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/download/explorer-app-v0.1.0/zevrigo-explorer-testnet-0.1.0-android.apk) |
| Zevrigo Node Testnet (Windows, Linux) | belum dirilis, sedang diuji | [zevrigo-node-desktop-testnet](https://github.com/badakbesi/zevrigo-node-desktop-testnet/releases) |
| Zevrigo Node VPS Testnet (Android) | belum dirilis, sedang diuji | [zevrigo-node-vps-remote-testnet](https://github.com/badakbesi/zevrigo-node-vps-remote-testnet/releases) |
| Paket peserta dan paket VPS | belum dirilis, sedang diuji | [zevrigo-node-testnet](https://github.com/badakbesi/zevrigo-node-testnet/releases) |

APK testnet ditandatangani kunci rilis testnet sendiri dengan sidik sertifikat `c3a22e04583a61fe6f133a35c4315e22ef78f7dcfa7a4b798ce4ed715f196cf6` (beda dari kunci regtest).

## Risiko jaringan testnet

Jaringan testnet dipakai untuk menguji sebelum mainnet diluncurkan. Chain bisa direset lagi tanpa pemberitahuan sebelumnya bila ditemukan cacat serius (seperti yang terjadi pada genesis percobaan sebelumnya). Jangan menerima koin testnet sebagai pembayaran apa pun.
