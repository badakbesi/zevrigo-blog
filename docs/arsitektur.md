---
judul: Arsitektur
ringkasan: Model UTXO, Proof-of-Work RandomX, dan parameter protokol inti Zevrigo.
kategori: teknis
urutan: 8
---
Zevrigo ditulis dari nol dalam Rust, dengan fokus pada kebenaran konsensus, determinisme penuh, dan tanpa hak istimewa. Lapisan dasarnya sengaja minimal: model UTXO, tanpa *virtual machine* serbaguna, hanya mendukung transfer, multi-tanda tangan (MuSig2), dan kunci waktu.

## Parameter dasar

| Hal | Aturan |
|---|---|
| Model transaksi | UTXO: koin berupa output yang dibelanjakan utuh, dengan kembalian ke output baru |
| Waktu blok target | 120 detik |
| Penyesuaian kesulitan | ASERT di setiap blok, waktu paruh 720 blok |
| Pemilihan chain | Chain sah dengan kerja kumulatif terbanyak, tanpa checkpoint |
| Ukuran blok maksimum | 100.000 byte |
| Hash umum | BLAKE3 (mode `derive_key` dengan pemisah domain per kegunaan) |
| Tanda tangan | Schnorr BIP340 di kurva secp256k1 |
| Alamat | bech32m, `rzvrg1q…` (regtest), `tzvrg1q…` (testnet), `zvrg1q…` (mainnet) |

## Mengapa RandomX

RandomX dipilih karena dirancang untuk prosesor komputer biasa — setiap percobaan hash menjalankan program acak dan memakai sekitar 2 GB memori saat menambang, sehingga keunggulan perangkat khusus (ASIC) jauh lebih kecil dibanding algoritma seperti SHA256d.

Zevrigo memakai kode C++ resmi RandomX lewat pustaka `randomx-rs`, dengan satu perubahan: garam (salt) Argon2 di dalam RandomX diganti menjadi `RandomZVRG\x01`, sehingga hash Zevrigo berbeda dari jaringan lain yang memakai RandomX standar.

- Kunci RandomX berganti setiap 2.048 blok, memakai blok yang sudah tertimbun 64 blok.
- Node memeriksa blok dalam mode ringan (cache ~256 MiB); penambang memakai mode cepat (~2 GB).

RandomX dipakai di **testnet dan mainnet**. Jaringan demo regtest memakai fungsi Proof-of-Work pengembangan yang sangat ringan, supaya pengujian bisa berjalan cepat di satu komputer.

## Batas yang diterima

RandomX tidak membuat jaringan kebal terhadap penambang besar — CPU/server sewaan yang biasa menambang Monero bisa pindah ke Zevrigo dengan mudah, dan perubahan salt hanya penghalang kecil. Ini risiko yang diterima untuk chain kecil mana pun yang memakai algoritma populer.

## Kode tanpa `unsafe`

Kode Zevrigo sendiri ditulis tanpa `unsafe` dan tanpa bilangan pecahan (float) — semua perhitungan konsensus memakai bilangan bulat. Satu-satunya pengecualian ada di dalam pustaka RandomX resmi pihak ketiga, yang memang membutuhkannya untuk performa.

Untuk detail encoding biner, struktur transaksi, dan blok, lihat [Format Alamat & Transaksi](/docs/format-alamat-dan-transaksi/). Untuk aturan pasokan koin, lihat [Tokenomik](/docs/tokenomik/).
