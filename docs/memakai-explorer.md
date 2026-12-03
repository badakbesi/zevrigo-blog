---
judul: Memakai Explorer
ringkasan: Melihat blok, transaksi, dan pasokan koin lewat explorer web atau aplikasi explorer.
kategori: panduan
urutan: 6
---
[Explorer resmi](https://zevrigo-regtest-explorer.zevrigo.online) menampilkan data sistem jaringan demo: blok, ringkasan transaksi, dan pasokan koin. Explorer **tidak** menampilkan saldo atau alamat milik orang lain secara individual — hanya data agregat sistem.

## Lewat browser

Buka `https://zevrigo-regtest-explorer.zevrigo.online` langsung, atau tekan tombol **Explorer** di wallet pada entri riwayat transaksi manapun untuk membuka transaksi itu langsung.

## Lewat aplikasi Explorer

Aplikasi Explorer (Windows, Linux, Android) adalah jendela ke explorer resmi yang sama, tanpa menyimpan data sendiri, tanpa kuki, dan tanpa izin kamera. Cocok bila Anda tidak ingin membuka browser terpisah. Unduh dari [halaman Unduh](/unduh/).

## Memeriksa data secara langsung

Siapa pun bisa memeriksa data chain langsung lewat RPC, tanpa explorer. Misalnya memeriksa isi suatu alamat lewat `scan_utxos`:

```bash
curl -s https://zevrigo-regtest-gerbang-rpc.zevrigo.online \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"scan_utxos","params":{"payloads":["<payload-hex-64-karakter>"]}}'
```

Daftar lengkap metode RPC ada di [Dokumentasi RPC API](/docs/rpc-api/) pada bagian Dokumentasi Teknis.
