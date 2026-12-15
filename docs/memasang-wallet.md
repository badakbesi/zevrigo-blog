---
judul: Memasang Wallet
ringkasan: Zevrigo Wallet untuk jaringan regtest: keadaan rilis, cara memeriksa sidik berkas, dan membuat wallet baru.
kategori: regtest
urutan: 2
---
> **Zevrigo Wallet Regtest 0.1.0 dirilis 14 Desember 2026** di [GitHub Releases zevrigo-wallet-regtest](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/tag/wallet-v0.1.0), untuk jaringan regtest yang dimulai ulang 13 Desember 2026. Versi Linux (AppImage) ditambahkan 15 Desember 2026.

| Berkas | SHA-256 | Unduh |
|---|---|---|
| `zevrigo-wallet-regtest-0.1.0-x64-setup.exe` (Windows 10/11, 64-bit) | `34ff941650d85256c19fee1a27d3b6d7c8c501e19d8992557d6948a588212fc9` | [Unduh .exe](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/download/wallet-v0.1.0/zevrigo-wallet-regtest-0.1.0-x64-setup.exe) |
| `zevrigo-wallet-regtest-0.1.0-android.apk` (Android 7.0 atau lebih baru) | `470b0ef7e5ef9b2a5fa6291c2b04374b978530056e849a98b8c72e817f7e97be` | [Unduh .apk](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/download/wallet-v0.1.0/zevrigo-wallet-regtest-0.1.0-android.apk) |
| `zevrigo-wallet-regtest-0.1.0-x86_64.AppImage` (Linux x86_64, glibc 2.35 atau lebih baru) | `a7cb94108b44d5012f9df8e896e305aa09f3378c22711f0d947beb633f75ac01` | [Unduh .AppImage](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/download/wallet-v0.1.0/zevrigo-wallet-regtest-0.1.0-x86_64.AppImage) |

Daftar sidik resmi rilis ini: [SHA256SUMS.txt](https://github.com/badakbesi/zevrigo-wallet-regtest/releases/download/wallet-v0.1.0/SHA256SUMS.txt).

Bila Anda pernah memasang Zevrigo Wallet versi uji lama di HP, copot dulu sebelum memasang versi ini. Saldo dan alamat dari chain lama tidak berlaku lagi.

## 1. Unduh dan periksa sidik berkas

Unduh hanya dari tautan di atas, yang semuanya menuju GitHub Releases `badakbesi/zevrigo-wallet-regtest`. Baca juga [Aturan Keamanan Dasar](/docs/aturan-keamanan/). Setiap rilis menyertakan `SHA256SUMS.txt`. **Selalu periksa sidik berkas sebelum memasang.**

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
- **Android**: APK regtest ditandatangani kunci rilis regtest dengan sidik sertifikat `44dc10a5991293f34f6621f8948430b915cdf2d23241568f9fc61fb68fc94767`. **Jangan memasang APK Zevrigo dari sumber lain.**

## 3. Buat wallet baru

1. Pilih **Wallet baru**, lalu **Buat frasa pemulihan**.
2. Tulis 24 kata yang muncul di atas kertas, berurutan. Jangan memotret layar atau menyimpannya di chat atau catatan digital.
3. Isi ulang beberapa kata yang diminta untuk konfirmasi, lalu buat password minimal 8 karakter.

24 kata itu adalah satu-satunya cadangan wallet Anda: siapa pun yang memegangnya bisa memakai koin Anda. Password hanya mengunci frasa di perangkat ini dan tidak bisa memulihkan wallet tanpa 24 kata itu.

Wallet regtest memakai gerbang demo bawaan `zevrigo-regtest-gerbang-rpc.zevrigo.online`. Alamat regtest selalu diawali `rzvrg1q`. Lanjut ke [Mendapatkan Koin Demo](/docs/mendapatkan-koin-demo/).
