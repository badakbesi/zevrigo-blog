---
judul: Memakai Explorer Testnet
ringkasan: Melihat blok, transaksi, dan pasokan koin testnet lewat explorer web atau aplikasi Explorer 0.1.0.
kategori: testnet
urutan: 6
---
[Explorer testnet](https://testnet-explorer.zevrigo.online) menampilkan data sistem jaringan testnet publik: blok, ringkasan transaksi, dan pasokan koin. Explorer **tidak** menampilkan saldo atau alamat milik orang lain secara individual, hanya data agregat sistem.

## Lewat browser

Buka `https://testnet-explorer.zevrigo.online` langsung. Tersedia sekarang.

## Lewat aplikasi Explorer (tersedia)

Aplikasi Explorer adalah jendela ke explorer yang sama, tanpa menyimpan data sendiri, tanpa kuki, dan tanpa izin kamera. Rilis: [explorer-app-v0.1.0](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/tag/explorer-app-v0.1.0) (18 Desember 2026).

| Berkas | Ukuran | SHA-256 | Unduh |
|---|---|---|---|
| `zevrigo-explorer-testnet-0.1.0-x64-setup.exe` (Windows) | 1,9 MB | `94166fc207db17c5977c7c051bc66b5fd17d1df0dc9064ead72827018c71b257` | [Unduh .exe](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/download/explorer-app-v0.1.0/zevrigo-explorer-testnet-0.1.0-x64-setup.exe) |
| `zevrigo-explorer-testnet-0.1.0-android.apk` (Android) | 17,6 MB | `d90753909b94226b838386eeba086960be9b2e000f73e78c1e11f68a3297bbc4` | [Unduh .apk](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/download/explorer-app-v0.1.0/zevrigo-explorer-testnet-0.1.0-android.apk) |
| `zevrigo-explorer-testnet-0.1.0-x86_64.AppImage` (Linux x86_64) | 81,5 MB | `0e331c03d184845c6be9dc56e59dda09ce7b98dd2de7399925bddc67fec81afa` | [Unduh .AppImage](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/download/explorer-app-v0.1.0/zevrigo-explorer-testnet-0.1.0-x86_64.AppImage) |

Windows, Android, dan Linux (AppImage) dirilis sekaligus 18 Desember 2026. Cocokkan sidik di atas dengan [SHA256SUMS.txt](https://github.com/badakbesi/zevrigo-explorer-testnet/releases/download/explorer-app-v0.1.0/SHA256SUMS.txt) rilis ini sebelum memasang. APK ditandatangani kunci rilis testnet sendiri, sidik sertifikat `c3a22e04583a61fe6f133a35c4315e22ef78f7dcfa7a4b798ce4ed715f196cf6`. Installer Windows belum ditandatangani kode; cara memeriksa dan memasang sama dengan [Memasang Wallet Testnet](/docs/memasang-wallet-testnet/).

## Memeriksa data secara langsung

Siapa pun bisa memeriksa data chain langsung lewat RPC, tanpa explorer. Misalnya memeriksa isi suatu alamat lewat `scan_utxos`:

```bash
curl -s https://testnet-gerbang-rpc.zevrigo.online \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"scan_utxos","params":{"payloads":["<payload-hex-64-karakter>"]}}'
```

Daftar lengkap metode RPC ada di [RPC API](/docs/rpc-api/) pada bagian Dokumentasi Teknis.
