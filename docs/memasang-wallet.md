---
judul: Memasang Wallet
ringkasan: Unduh Zevrigo Wallet untuk Windows, Linux, atau Android, periksa sidik berkasnya, lalu buat wallet baru.
kategori: panduan
urutan: 2
---
Zevrigo Wallet tersedia untuk Windows, Linux (AppImage), dan Android, semuanya dari [halaman Unduh](/unduh/) di blog ini, dengan berkas yang sama disimpan di GitHub Releases proyek.

## 1. Unduh dan periksa sidik berkas

Setiap berkas punya sidik SHA-256 yang dicantumkan di halaman Unduh dan di halaman rilis GitHub. **Selalu periksa sidik ini sebelum memasang.**

```powershell
Get-FileHash .\zevrigo-wallet-0.3.2-x64-setup.exe -Algorithm SHA256
```

```bash
sha256sum zevrigo-wallet-0.3.2-x86_64.AppImage
```

Kalau angka yang keluar tidak sama persis dengan yang tercantum di halaman Unduh, hapus berkasnya dan jangan dipasang.

## 2. Pasang

- **Windows**: installer belum ditandatangani kode, jadi SmartScreen menampilkan peringatan. Pilih **Info selengkapnya**, lalu **Tetap jalankan** — hanya setelah sidik SHA-256 cocok.
- **Linux**: AppImage dijalankan langsung tanpa dipasang (`chmod +x` lalu jalankan). Butuh FUSE 2 (`libfuse2` di Ubuntu 22.04, `libfuse2t64` di Ubuntu 24.04 ke atas), atau tambahkan `--appimage-extract-and-run`.
- **Android**: APK ditandatangani kunci rilis resmi Zevrigo. Android meminta izin memasang dari sumber ini sekali. **Jangan memasang APK Zevrigo dari sumber lain.**

## 3. Buat wallet baru

1. Pilih **Wallet baru**, lalu **Buat frasa pemulihan**.
2. Tulis 24 kata yang muncul di atas kertas, berurutan. Jangan memotret layar atau menyimpannya di chat/catatan digital.
3. Isi ulang beberapa kata yang diminta untuk konfirmasi, lalu buat password minimal 8 karakter.

24 kata itu adalah satu-satunya cadangan wallet Anda — siapa pun yang memegangnya bisa memakai koin Anda. Password hanya mengunci frasa di perangkat ini dan tidak bisa memulihkan wallet tanpa 24 kata itu.

Wallet 0.3 langsung memakai jaringan **Regtest** lewat gerbang demo bawaan `zevrigo-regtest-gerbang-rpc.zevrigo.online`. Lanjut ke [Mendapatkan Koin Demo](/docs/mendapatkan-koin-demo/).
