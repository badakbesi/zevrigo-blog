---
judul: Menjalankan Node Desktop
ringkasan: Unduh, pasang, dan pakai Zevrigo Node Regtest 0.1.0 di Windows dan Linux: node + penambang dengan tampilan, alamat hadiah, jeda blok, sidik SHA-256, dan peringatan Windows SmartScreen.
kategori: regtest
urutan: 5
---
> **Zevrigo Node Regtest 0.1.0 dirilis 25 Desember 2026** untuk Windows 10/11 x64 dan Linux x86_64. Aplikasi ini menjalankan **node dan penambang di komputer Anda sendiri**, tersambung sendiri ke seed resmi jaringan demo regtest yang dimulai ulang 13 Desember 2026. Aplikasi tidak membuat dan tidak menyimpan kunci rahasia; RPC hanya dibuka di `127.0.0.1:28801`.

## Unduh

| Berkas | Sistem | Ukuran | SHA-256 | Unduh |
|---|---|---|---|---|
| `zevrigo-node-desktop-regtest-0.1.0-x64-setup.exe` | Windows 10/11 x64 (installer NSIS) | 6.268.705 byte | `3704fe195fd256677f6c09774a1ac41d13d697a365558eaabfc29daa0ea74ef0` | [Unduh .exe](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases/download/node-desktop-regtest-v0.1.0/zevrigo-node-desktop-regtest-0.1.0-x64-setup.exe) |
| `zevrigo-node-desktop-regtest-0.1.0-x86_64.AppImage` | Linux x86_64 (AppImage) | 91.077.112 byte | `052508e3ca0dfe4aab35eb5c512a648daf9102d0ccd612fdb7a0154e6dc61d73` | [Unduh .AppImage](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases/download/node-desktop-regtest-v0.1.0/zevrigo-node-desktop-regtest-0.1.0-x86_64.AppImage) |

Halaman rilis: [node-desktop-regtest-v0.1.0](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases/tag/node-desktop-regtest-v0.1.0). Daftar sidik resmi: [SHA256SUMS.txt](https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases/download/node-desktop-regtest-v0.1.0/SHA256SUMS.txt). Baca juga [Aturan Keamanan Dasar](/docs/aturan-keamanan/).

Build ini memakai kode aplikasi commit `d98725d` dan node + miner dari repo inti `badakbesi/zevrigo` commit `4401b8a` (termasuk perbaikan nonce putaran penambang).

## 1. Periksa sidik berkas

Sebelum memasang, cocokkan SHA-256 berkas yang Anda unduh dengan angka di atas atau dengan `SHA256SUMS.txt`:

```powershell
Get-FileHash .\zevrigo-node-desktop-regtest-0.1.0-x64-setup.exe -Algorithm SHA256
```

```bash
sha256sum zevrigo-node-desktop-regtest-0.1.0-x86_64.AppImage
```

Kalau angkanya tidak sama persis, hapus berkasnya dan jangan dijalankan.

## 2. Pasang

- **Windows:** jalankan installer `.exe`, lalu buka **Zevrigo Node** dari menu Start. Installer **belum ditandatangani kode** (DEC-40), jadi Windows SmartScreen bisa menampilkan "Windows melindungi PC Anda". Bila Anda yakin SHA-256 sudah cocok dengan angka di atas, pilih **Info selengkapnya → Tetap jalankan**.
- **Linux:** beri izin jalankan lalu buka AppImage:

```bash
chmod +x zevrigo-node-desktop-regtest-0.1.0-x86_64.AppImage
./zevrigo-node-desktop-regtest-0.1.0-x86_64.AppImage
```

AppImage membutuhkan FUSE 2: di Ubuntu/Debian `sudo apt install libfuse2`, di Ubuntu 24.04 `libfuse2t64`.

## 3. Nyalakan node

Di kartu **Node**, tekan **Nyalakan node**. Status berjalan dari **Menyalakan** → **Menyambung ke jaringan** → **Mengejar chain** → **Sinkron**, dengan **Tinggi blok lokal**, **Tinggi jaringan**, dan **Rekan tersambung**. Node tersambung sendiri ke seed resmi `zevrigo-regtest-seed-p2p.zevrigo.online`; RPC di `127.0.0.1` hanya melayani komputer ini dan tidak menerima sambungan masuk dari luar. Tombol **Buka folder** menuju folder data aplikasi.

Untuk mematikan, tekan **Hentikan node**. Bila penambang berjalan, aplikasi meminta konfirmasi karena node akan menghentikan penambang lebih dulu; menutup jendela juga menghentikan penambang lalu node dengan rapi.

## 4. Mulai menambang

Di kartu **Menambang**:

1. Siapkan alamat regtest `rzvrg1...` huruf kecil dari [Zevrigo Wallet](/docs/memasang-wallet/), lalu tempel ke kolom **Alamat hadiah**. Status harus **Alamat sah**.
2. Pilih **Jeda antar blok**: 1, 2, atau 5 menit. Jeda 2 menit disarankan agar adil bagi peserta lain.
3. Tekan **Mulai menambang** — aktif hanya bila node **Sinkron** dan alamat hadiah sah. Status menjadi **Menambang blok...** atau **Menunggu jeda**; tekan **Berhenti** untuk menghentikannya.
4. Kartu menampilkan **Blok ditemukan sesi ini** dan **5 blok terakhir yang ditemukan**, masing-masing dengan tautan **Lihat di explorer** ke [explorer regtest](/docs/memakai-explorer/).

Hadiah blok bisa dipakai sesudah 100 blok; saldo diperiksa di Zevrigo Wallet. Koin demo tidak bernilai dan bisa hilang saat jaringan di-reset.

## 5. Data, log, dan privasi

- Folder data sama dengan paket peserta: `%USERPROFILE%\.zevrigo` (Windows) atau `~/.zevrigo` (Linux). **Jangan menjalankan aplikasi desktop dan skrip paket peserta bersamaan** pada folder data yang sama.
- Kartu **Log Aktivitas** mencatat kejadian node, penambang, dan aplikasi, bisa disaring (**Semua / Node / Penambang**), disalin (**Salin log**), atau dilaporkan (**Laporkan masalah**).
- Aplikasi tidak meminta kunci rahasia atau kata sandi wallet, dan tidak mengirimkan kredensial. Seed dan rekan P2P tetap melihat alamat IP Anda saat tersambung. Kebijakan privasi ada di `PRIVASI-DAN-LISENSI.txt` di dalam installer.

Perbandingan dengan cara menjalankan node lain ada di [Menjalankan Node Sendiri](/docs/menjalankan-node-sendiri/) dan [Menjalankan Node Mobile](/docs/menjalankan-node-mobile/).
