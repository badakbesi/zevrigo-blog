---
judul: Menjalankan Node Mobile
ringkasan: Unduh, pasang, dan pakai Zevrigo Node Mobile Regtest di HP Android: node dan penambang langsung di CPU HP, alamat hadiah, jeda blok, dan log aktivitas.
kategori: regtest
urutan: 4
---
> **Zevrigo Node Mobile Regtest 0.1.0 dirilis 25 Desember 2026** untuk Android 6.0 (API 23) atau lebih baru, memakai kunci rilis regtest yang sama dengan Wallet dan Explorer. Ini adalah aplikasi **node + penambang yang berjalan langsung di CPU HP sendiri** (bukan kendali VPS lewat SSH), untuk jaringan demo regtest yang dimulai ulang 13 Desember 2026.

## Unduh

| Berkas | SHA-256 | Unduh |
|---|---|---|
| `zevrigo-node-mobile-regtest-0.1.0-android.apk` (Android 6.0+, 4 ABI: `arm64-v8a`, `armeabi-v7a`, `x86`, `x86_64`, 131.591.450 byte) | `3aa86b89c3284d3a3d6426372431a88357e737a28164211c1c6206ccdd6dcf81` | [Unduh .apk](https://github.com/badakbesi/zevrigo-node-mobile-regtest/releases/download/node-mobile-regtest-v0.1.0/zevrigo-node-mobile-regtest-0.1.0-android.apk) |

Halaman rilis: [node-mobile-regtest-v0.1.0](https://github.com/badakbesi/zevrigo-node-mobile-regtest/releases/tag/node-mobile-regtest-v0.1.0). Daftar sidik resmi: [SHA256SUMS-node-mobile-android-0.1.0.txt](https://github.com/badakbesi/zevrigo-node-mobile-regtest/releases/download/node-mobile-regtest-v0.1.0/SHA256SUMS-node-mobile-android-0.1.0.txt). Baca juga [Aturan Keamanan Dasar](/docs/aturan-keamanan/).

APK ditandatangani kunci rilis regtest dengan sidik sertifikat `44dc10a5991293f34f6621f8948430b915cdf2d23241568f9fc61fb68fc94767`, skema v2 + v3, dan zipalign 16 KB. **Jangan memasang APK Zevrigo dari sumber lain.** Bila Anda pernah memasang versi uji aplikasi ini, perbarui langsung dengan berkas di atas (kunci tanda tangan sama).

## 1. Periksa sidik berkas

Sebelum memasang, cocokkan SHA-256 berkas yang Anda unduh dengan angka di atas atau di `SHA256SUMS-node-mobile-android-0.1.0.txt`:

```powershell
Get-FileHash .\zevrigo-node-mobile-regtest-0.1.0-android.apk -Algorithm SHA256
```

```bash
sha256sum zevrigo-node-mobile-regtest-0.1.0-android.apk
```

Kalau angkanya tidak sama persis, hapus berkasnya dan jangan dipasang.

## 2. Pasang

Buka berkas `.apk` di HP Android, lalu izinkan pemasangan dari sumber ini bila diminta (Android akan menanyakan izin untuk installer yang dipakai). Aplikasi muncul dengan nama **Zevrigo Node Mobile Regtest**. Tidak memerlukan VPS, SSH, atau akun tambahan.

## 3. Nyalakan node

Saat dibuka, aplikasi menampilkan pemberitahuan bahwa koin jaringan demo tidak bernilai dan menambang memakai CPU serta baterai HP. Tombol di bagian atas menyediakan ganti bahasa (Indonesia/Inggris) dan tema (Sistem/Terang/Gelap).

Di kartu **Node**:

1. Tekan **Nyalakan node**. Status berjalan dari **Menyala** → **Menyambung ke jaringan** → **Mengejar chain** (dengan persentase kemajuan) → **Sinkron**.
2. Kartu menampilkan **Tinggi blok lokal**, **Tinggi jaringan**, dan **Rekan tersambung**. Node tersambung sendiri ke seed resmi `zevrigo-regtest-seed-p2p.zevrigo.online`; RPC hanya berada di dalam HP ini.
3. Untuk mematikan, tekan **Hentikan node**. Bila penambang sedang berjalan, aplikasi meminta konfirmasi karena menghentikan node akan menghentikan penambang lebih dulu.

## 4. Mulai menambang

Di kartu **Menambang**:

1. Siapkan alamat regtest `rzvrg1...` huruf kecil dari [Zevrigo Wallet](/docs/memasang-wallet/), lalu tempel ke kolom **Alamat hadiah** (tombol **Tempel** atau tempel langsung). Aplikasi memeriksa format dan jaringan alamat; status harus **Alamat sah**.
2. Pilih **Jeda antar blok**: 1, 2, atau 5 menit. Jeda 2 menit disarankan agar adil bagi peserta lain.
3. Tekan **Mulai menambang** — tombol ini aktif hanya bila status node **Sinkron** dan alamat hadiah sah. Status penambang menjadi **Menambang blok...** atau **Menunggu jeda** dengan hitung mundur; tekan **Berhenti** untuk menghentikannya.
4. Kartu menampilkan **Blok ditemukan sesi ini** dan daftar **5 blok terakhir** yang ditemukan. Tiap blok punya tautan **Lihat di explorer** ke [explorer regtest](/docs/memakai-explorer/).

Hadiah blok bisa dipakai sesudah 100 blok; saldo diperiksa di Zevrigo Wallet. Koin demo tidak bernilai dan bisa hilang saat jaringan di-reset.

## 5. Log aktivitas

Kartu **Log Aktivitas** mencatat kejadian node, penambang, dan aplikasi. Anda bisa menyaring **Semua / Node / Penambang**, menekan **Salin log** (misalnya untuk laporan masalah), **Laporkan masalah**, atau **Ke baris terbaru**. Bagian bawah aplikasi juga menyediakan tautan ke panduan `zevrigo.online` dan explorer regtest.

Perbandingan dengan cara menjalankan node lain ada di [Menjalankan Node Sendiri](/docs/menjalankan-node-sendiri/).
