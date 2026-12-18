---
judul: Memasang Wallet Testnet
ringkasan: Zevrigo Wallet untuk jaringan testnet publik: keadaan rilis, cara memeriksa sidik berkas, dan membuat wallet baru.
kategori: testnet
urutan: 2
---
> **Zevrigo Wallet Testnet 0.1.0 dirilis 18 Desember 2026** di [GitHub Releases zevrigo-wallet-testnet](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/tag/wallet-v0.1.0), bersamaan dengan peluncuran publik jaringan testnet. Windows, Android, dan Linux (AppImage) dirilis sekaligus.

| Berkas | SHA-256 | Unduh |
|---|---|---|
| `zevrigo-wallet-testnet-0.1.0-x64-setup.exe` (Windows 10/11, 64-bit) | `7d2b569ffda93660f553ac5a8e7de0e6cb3b2e8fa1674b33965c199e2da9fddc` | [Unduh .exe](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/download/wallet-v0.1.0/zevrigo-wallet-testnet-0.1.0-x64-setup.exe) |
| `zevrigo-wallet-testnet-0.1.0-android.apk` (Android 7.0 atau lebih baru) | `40eef5cb7f3bd5e39f39ae04b3b6fd3575179f0071acc0c3f665b9da98a7ab92` | [Unduh .apk](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/download/wallet-v0.1.0/zevrigo-wallet-testnet-0.1.0-android.apk) |
| `zevrigo-wallet-testnet-0.1.0-x86_64.AppImage` (Linux x86_64, glibc 2.35 atau lebih baru) | `8ea2a2c112f094470e5e03bae20e2f77ec3d7c425594bcc68200a26f6d75e319` | [Unduh .AppImage](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/download/wallet-v0.1.0/zevrigo-wallet-testnet-0.1.0-x86_64.AppImage) |

Daftar sidik resmi rilis ini: [SHA256SUMS.txt](https://github.com/badakbesi/zevrigo-wallet-testnet/releases/download/wallet-v0.1.0/SHA256SUMS.txt).

Wallet testnet memakai identitas aplikasi terpisah dari wallet regtest, jadi keduanya bisa terpasang bersamaan di perangkat yang sama tanpa masalah. Saldo dari genesis testnet percobaan sebelumnya (cap waktu 0) tidak berlaku lagi di genesis baru ini.

## 1. Unduh dan periksa sidik berkas

Unduh hanya dari tautan di atas, yang semuanya menuju GitHub Releases `badakbesi/zevrigo-wallet-testnet`. Baca juga [Aturan Keamanan Dasar](/docs/aturan-keamanan/). Setiap rilis menyertakan `SHA256SUMS.txt`. **Selalu periksa sidik berkas sebelum memasang.**

```powershell
Get-FileHash .\<nama-berkas>-x64-setup.exe -Algorithm SHA256
```

```bash
sha256sum <nama-berkas>-x86_64.AppImage
```

Kalau angka yang keluar tidak sama persis dengan baris di `SHA256SUMS.txt`, hapus berkasnya dan jangan dipasang.

## 2. Pasang

- **Windows**: installer belum ditandatangani kode, jadi SmartScreen menampilkan peringatan. Pilih **Info selengkapnya**, lalu **Tetap jalankan**, hanya sesudah sidik SHA-256 cocok.
- **Linux**: AppImage dijalankan langsung tanpa dipasang (`chmod +x` lalu jalankan). Butuh FUSE 2 (`libfuse2` di Ubuntu 22.04, `libfuse2t64` di Ubuntu 24.04 ke atas), atau tambahkan `--appimage-extract-and-run`.
- **Android**: APK testnet ditandatangani kunci rilis testnet sendiri dengan sidik sertifikat `c3a22e04583a61fe6f133a35c4315e22ef78f7dcfa7a4b798ce4ed715f196cf6` (beda dari kunci regtest). **Jangan memasang APK Zevrigo dari sumber lain.**

## 3. Buat wallet baru

1. Pilih **Wallet baru**, lalu **Buat frasa pemulihan**.
2. Tulis 24 kata yang muncul di atas kertas, berurutan. Jangan memotret layar atau menyimpannya di chat atau catatan digital.
3. Isi ulang beberapa kata yang diminta untuk konfirmasi, lalu buat password minimal 8 karakter.

24 kata itu adalah satu-satunya cadangan wallet Anda: siapa pun yang memegangnya bisa memakai koin Anda. Password hanya mengunci frasa di perangkat ini dan tidak bisa memulihkan wallet tanpa 24 kata itu.

Wallet testnet memakai gerbang resmi bawaan `testnet-gerbang-rpc.zevrigo.online`. Alamat testnet selalu diawali `tzvrg1q`. Koin testnet didapat lewat [faucet testnet](https://testnet-faucet.zevrigo.online), yang terisi sesudah koin genesis matang (100 blok). Lihat [Status Jaringan Testnet](/docs/status-jaringan-testnet/) untuk keadaan terkini.
