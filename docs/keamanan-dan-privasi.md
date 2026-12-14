---
judul: Keamanan dan Privasi
ringkasan: Data yang dikirim aplikasi Zevrigo, siapa yang bisa melihatnya, dan cara mematikan gerbang demo bawaan.
kategori: regtest
urutan: 7
---
Aturan yang berlaku di semua jaringan (frasa pemulihan, password, sumber unduhan) ada di [Aturan Keamanan Dasar](/docs/aturan-keamanan/). Halaman ini menjelaskan data apa saja yang dilihat layanan regtest. Aplikasi Zevrigo (Wallet, Explorer, Node) tidak mengirim analitik, telemetri, atau laporan galat.

## Data yang dilihat gerbang demo

Untuk menampilkan saldo dan mengirim koin, wallet menghubungi satu node — bawaan adalah gerbang demo publik `zevrigo-regtest-gerbang-rpc.zevrigo.online`, dijalankan di belakang Cloudflare. Gerbang itu bisa melihat:

- alamat mana yang dicek wallet Anda;
- alamat IP Anda, lewat Cloudflare.

Gerbang tidak menyimpan alamat IP dan tidak mencatat isi permintaan. Cloudflare memproses lalu lintas menurut [kebijakan privasinya sendiri](https://www.cloudflare.com/privacypolicy/).

Faucet menyimpan alamat penerima selama 24 jam, hanya untuk menegakkan batas satu permintaan per alamat per hari.

## Kamera (wallet)

Kamera hanya dipakai saat Anda menekan **Scan QR** di layar Kirim. Gambar diproses di perangkat untuk membaca kode QR, tidak disimpan, dan tidak dikirim ke mana pun.

## Cara memakai node sendiri (tanpa gerbang bawaan)

Buka **Pengaturan**, bagian Node, lalu isi alamat node Anda sendiri — misalnya `http://127.0.0.1:28801` untuk node regtest lokal. Sesudah itu wallet hanya menghubungi node itu. Tombol **Pakai bawaan** mengembalikan ke gerbang demo. Lihat [Menjalankan Node Sendiri](/docs/menjalankan-node-sendiri/) untuk cara memasang node.

## Lisensi

Seluruh aplikasi Zevrigo dilisensikan MIT atau Apache-2.0, sesuai pilihan Anda, dan disediakan "apa adanya" tanpa jaminan apa pun. Teks lengkap kebijakan privasi dan lisensi ditampilkan saat instalasi tiap aplikasi.
