---
judul: Memasang Wallet
ringkasan: Zevrigo Wallet untuk jaringan regtest: keadaan rilis, cara memeriksa sidik berkas, dan membuat wallet baru.
kategori: regtest
urutan: 2
---
> **Keadaan 12 Desember 2026: aplikasi Zevrigo Wallet untuk regtest belum dirilis** sejak proyek dipisah per jaringan (1 Desember 2026). Rilisnya akan muncul di [GitHub Releases zevrigo-wallet-regtest](https://github.com/badakbesi/zevrigo-wallet-regtest/releases). Langkah di bawah berlaku begitu rilis itu terbit.

## 1. Unduh dan periksa sidik berkas

Unduh hanya dari halaman rilis GitHub di atas. Setiap rilis menyertakan `SHA256SUMS.txt`. **Selalu periksa sidik berkas sebelum memasang.**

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
