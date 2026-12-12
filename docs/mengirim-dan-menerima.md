---
judul: Mengirim dan Menerima
ringkasan: Cara kerja menerima dengan kode QR, mengirim dengan pratinjau biaya, dan kirim semua saldo.
kategori: regtest
urutan: 4
---
> **Keadaan 12 Desember 2026:** halaman ini menjelaskan aplikasi Zevrigo Wallet regtest, yang belum dirilis (lihat [Memasang Wallet](/docs/memasang-wallet/)).

## Menerima

Menu **Terima** menampilkan alamat wallet Anda sebagai teks dan kode QR, plus URI pembayaran `zevrigo:` yang bisa ditempel langsung di layar Kirim pengirim.

## Mengirim

1. Buka menu **Kirim**, isi alamat tujuan (atau tekan **Scan QR**) dan jumlah. Tombol **Semua** mengirim seluruh saldo yang bisa dipakai, dengan biaya dipotong dari jumlah itu (tanpa kembalian).
2. Tekan **Periksa dan tanda tangani**. Layar konfirmasi menampilkan jumlah yang diterima, biaya, total keluar, dan kembalian — semua sebelum password diminta.
3. Masukkan password, lalu kirim.

Biaya bawaan 1 quanta per byte, sekitar 190 quanta untuk transaksi biasa — sangat kecil, karena 1 ZVRG sama dengan 10^18 quanta. Kalau saldo berubah di antara pratinjau dan pengiriman (misalnya koin yang sama dipakai transaksi lain), wallet tidak menandatangani dan menampilkan angka baru.

## Melihat riwayat

Transaksi masuk blok dalam sekitar 2 menit dan muncul di menu **Riwayat**. Tombol **Explorer** pada setiap entri membuka transaksi itu langsung di [explorer resmi](https://zevrigo-regtest-explorer.zevrigo.online).

## Kunci aplikasi

Wallet terkunci password setiap kali aplikasi dibuka, dan otomatis terkunci lagi sesudah 1 menit di latar belakang. Pengaturan ini bisa dimatikan di menu **Pengaturan** bila tidak diperlukan.
