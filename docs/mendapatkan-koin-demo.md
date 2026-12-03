---
judul: Mendapatkan Koin Demo
ringkasan: Minta koin ZVRG demo dari faucet, termasuk batas permintaan dan cara faucet diisi ulang.
kategori: panduan
urutan: 3
---
Faucet demo membagikan ZVRG tanpa nilai untuk mencoba wallet dan node, tanpa perlu menambang sendiri.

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
| Isi ulang | 00.00 UTC (07.00 WIB) |

## Dari mana faucet diisi

Faucet tidak memegang seluruh kantong Faucet sekaligus — kantong itu tetap di wallet treasury dan faucet diisi bertahap. Pembagian delapan kantong genesis (termasuk kantong Faucet) tercatat di artikel pengumuman tiap kali jaringan dimulai ulang dari genesis; lihat artikel terbaru di [halaman utama blog](/).

Sesudah mendapat koin, lanjut ke [Mengirim & Menerima](/docs/mengirim-dan-menerima/).
