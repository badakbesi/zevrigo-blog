---
judul: Menjalankan Node VPS Regtest (Android)
ringkasan: Pasang Zevrigo Node VPS Regtest di Android untuk memasang dan mengendalikan node + penambang regtest di VPS Anda sendiri lewat SSH: syarat VPS, pemasangan, keamanan kunci SSH, dan kendali jarak jauh.
kategori: regtest
urutan: 6
---
> **Zevrigo Node VPS Regtest 0.1.0 dirilis 26 Desember 2026** untuk Android 6.0 (API 23) atau lebih baru. Aplikasi ini **bukan** node yang berjalan di HP: ia memasang dan mengendalikan node + penambang di **VPS Linux milik Anda sendiri** lewat SSH. Node tetap berjalan di VPS walau HP mati atau aplikasi ditutup. Tidak ada kunci rahasia node/wallet yang disimpan di VPS.

## Unduh

| Berkas | SHA-256 | Unduh |
|---|---|---|
| `zevrigo-node-vps-remote-regtest-0.1.0-android.apk` (Android 6.0+, 26.073.544 byte) | `e2393709b0844b3296f1bd760fc5bd67038cde8da26952d244f6eeb37f8f4cc9` | [Unduh .apk](https://github.com/badakbesi/zevrigo-node-vps-remote-regtest/releases/download/zevrigo-node-vps-remote-android/zevrigo-node-vps-remote-regtest-0.1.0-android.apk) |

Halaman rilis: [zevrigo-node-vps-remote-android](https://github.com/badakbesi/zevrigo-node-vps-remote-regtest/releases/tag/zevrigo-node-vps-remote-android). Daftar sidik resmi: [SHA256SUMS.txt](https://github.com/badakbesi/zevrigo-node-vps-remote-regtest/releases/download/zevrigo-node-vps-remote-android/SHA256SUMS.txt). Baca juga [Aturan Keamanan Dasar](/docs/aturan-keamanan/).

APK ditandatangani kunci rilis regtest dengan sidik sertifikat `44dc10a5991293f34f6621f8948430b915cdf2d23241568f9fc61fb68fc94767`, skema v2 + v3. **Jangan memasang APK Zevrigo dari sumber lain.**

## Apa yang aplikasi ini lakukan

- Menyambung ke VPS Anda lewat SSH (IP, port, nama pengguna, password VPS dari penyedia) hanya untuk pemasangan awal.
- Mengunduh **paket VPS resmi** `zevrigo-regtest-vps` dari rilis GitHub Zevrigo, memeriksa SHA-256 paket yang tertanam di aplikasi, lalu memasangnya sebagai layanan `zevrigo-regtest-node`.
- Membuat kunci SSH aplikasi dan token pengendali; password VPS tidak disimpan. Sesudah kunci SSH terpasang, aplikasi dapat mematikan login password SSH (pilihan yang disarankan).
- Mengendalikan node/penambang lewat RPC pengendali lokal VPS (`127.0.0.1:28808`) melalui terowongan SSH. Tidak ada perintah shell bebas dari antarmuka.

Paket VPS yang dipasang aplikasi ini: [zevrigo-regtest-vps](https://github.com/badakbesi/zevrigo-node-regtest/releases/tag/zevrigo-regtest-vps) (`zevrigo-regtest-vps-linux-x86_64.tar.gz`, SHA-256 `8cfb97426bf957d5e22cae2255e811884adf80cda2a05379cc5e52d1d6953747`).

## Syarat VPS

- Linux **x86_64**, Ubuntu 22.04 atau lebih baru / Debian 12 atau lebih baru, dengan `systemd`.
- Akses `root` atau `sudo`.
- Minimal 1 vCPU dan 1 GB RAM, ruang disk bebas cukup.
- `curl` atau `wget`, dan daftar sertifikat CA (`ca-certificates`).
- Alamat IP, port SSH, nama pengguna, dan password VPS dari penyedia VPS.

## 1. Periksa sidik berkas

Sebelum memasang, cocokkan SHA-256 berkas yang Anda unduh dengan angka di atas atau dengan `SHA256SUMS.txt`:

```powershell
Get-FileHash .\zevrigo-node-vps-remote-regtest-0.1.0-android.apk -Algorithm SHA256
```

```bash
sha256sum zevrigo-node-vps-remote-regtest-0.1.0-android.apk
```

Kalau angkanya tidak sama persis, hapus berkasnya dan jangan dipasang.

## 2. Pasang dan buat kata sandi aplikasi

Buka APK di HP Android lalu izinkan pemasangan dari sumber ini bila diminta. Aplikasi muncul sebagai **Zevrigo Node VPS Regtest**.

Saat pertama dibuka, buat **kata sandi aplikasi** (bukan password VPS). Kata sandi ini mengunci aplikasi dan mengenkripsi kunci SSH VPS di HP. Bila kata sandi ini lupa, kunci SSH di HP tidak bisa dibuka; node di VPS tetap berjalan, tetapi Anda perlu konsol web penyedia VPS untuk menyalakan login password SSH lalu menyambung ulang.

## 3. Sambungkan dan pasang node di VPS

1. Isi **alamat IP/nama VPS**, **port SSH**, **nama pengguna**, dan **password VPS**. Password hanya dipakai untuk pemasangan awal.
2. Aplikasi memeriksa VPS (arsitektur, OS, systemd, sudo, disk/RAM, alat unduh, CA) dan menampilkan sidik kunci host SSH. Sidik dipercaya pada sambungan pertama dan disimpan; bila berubah nanti, aplikasi menolak tersambung.
3. Tekan **Pasang Zevrigo Node**. Aplikasi mengunduh paket resmi, mencocokkan SHA-256, memasang layanan, lalu memverifikasi pengendali menjawab.
4. (Disarankan) Izinkan aplikasi **mematikan login password SSH** di VPS. Simpan akses konsol web penyedia VPS sebagai jalan darurat.

## 4. Kendalikan node dan menambang

Setelah siap, aplikasi menampilkan kartu **Node**, **Menambang**, **Saldo**, **VPS**, dan **Log Aktivitas**:

- **Node**: nyalakan/hentikan node, lihat status sinkron, tinggi blok, dan rekan.
- **Menambang**: tempel alamat hadiah regtest `rzvrg1...` dari [Zevrigo Wallet](/docs/memasang-wallet/), pilih jeda (1/2/5 menit, 2 menit disarankan), lalu mulai/berhenti. Hadiah blok matang setelah 100 blok.
- **VPS**: status layanan, CPU/beban/RAM/disk, versi paket, batas CPU, mode node publik, ganti token, perbarui paket, restart VPS, cabut akses, atau copot.

Node menambang di VPS, jadi baterai HP tidak dipakai untuk menambang. Menutup aplikasi tidak menghentikan node di VPS.

## 5. Keamanan dan pemulihan

- **Sidik SSH berubah**: aplikasi menolak tersambung. Ini bisa berarti VPS dipasang ulang atau ada gangguan jaringan; periksa lewat penyedia VPS sebelum melanjutkan.
- **HP hilang / kata sandi aplikasi lupa**: cabut baris kunci `zevrigo-node-android` dari `~/.ssh/authorized_keys` lewat konsol web VPS, atau hapus data VPS dari HP dan sambung ulang. Node/chain di VPS tidak ikut terhapus kecuali Anda memilih copot dengan hapus data.
- **Tidak ada kunci wallet di VPS**. Hadiah hanya dikirim ke alamat yang Anda tempel; saldo diperiksa di Zevrigo Wallet.
- Koin demo tidak bernilai dan bisa hilang saat jaringan di-reset.

Perbandingan dengan cara lain: [Menjalankan Node Sendiri](/docs/menjalankan-node-sendiri/), [Menjalankan Node Mobile](/docs/menjalankan-node-mobile/), [Menjalankan Node Desktop](/docs/menjalankan-node-desktop/).
