---
judul: Mendapatkan Koin Demo
ringkasan: Minta koin ZVRG demo regtest dari faucet: keadaan faucet, langkah, dan batas permintaan.
kategori: regtest
urutan: 3
---
Faucet demo membagikan ZVRG regtest tanpa nilai untuk mencoba wallet dan node, tanpa perlu menambang sendiri.

> **Keadaan 12 Desember 2026: faucet hidup, tetapi saldonya sedang kosong** dan menunggu diisi ulang. Selama kosong, permintaan koin belum bisa dipenuhi. Halaman faucet menampilkan saldo dan sisa jatah hari ini secara langsung.

## Langkah

1. Buka wallet Anda, pilih menu **Terima**, lalu salin alamat atau tunjukkan kode QR-nya. Alamat regtest selalu diawali `rzvrg1q`.
2. Buka [halaman faucet](https://zevrigo-regtest-explorer.zevrigo.online/faucet/), tempel alamat itu, lalu tekan **Kirim koin**.
3. Tunggu sekitar 2 menit sampai transaksinya masuk blok (waktu blok target 120 detik). Saldo di wallet bertambah 100 ZVRG.

## Batas faucet

| Batas | Nilai |
|---|---|
| Per permintaan | 100 ZVRG |
| Per alamat | 1 kali setiap 24 jam |
| Per pengunjung | 5 kali setiap 24 jam |
| Seluruh pengunjung bersama | 100 permintaan per hari |
| Isi ulang jatah harian | 00.00 UTC (07.00 WIB) |

## Dari mana faucet diisi

Faucet tidak memegang seluruh kantong Faucet sekaligus: kantong itu tetap di wallet treasury, dan faucet diisi bertahap dari sana.

Sesudah mendapat koin, Anda bisa melihat transaksinya di [explorer regtest](/docs/memakai-explorer/).
