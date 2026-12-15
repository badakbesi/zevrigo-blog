---
judul: Memakai Explorer
ringkasan: Melihat blok, transaksi, dan pasokan koin regtest lewat explorer web atau aplikasi Explorer 0.1.0.
kategori: regtest
urutan: 6
---
[Explorer regtest](https://zevrigo-regtest-explorer.zevrigo.online) menampilkan data sistem jaringan demo: blok, ringkasan transaksi, dan pasokan koin. Explorer **tidak** menampilkan saldo atau alamat milik orang lain secara individual, hanya data agregat sistem.

## Lewat browser

Buka `https://zevrigo-regtest-explorer.zevrigo.online` langsung. Tersedia sekarang.

## Lewat aplikasi Explorer (tersedia)

Aplikasi Explorer adalah jendela ke explorer yang sama, tanpa menyimpan data sendiri, tanpa kuki, dan tanpa izin kamera. Rilis: [explorer-app-v0.1.0](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/tag/explorer-app-v0.1.0) (14 Desember 2026). Berkas 0.1.0 tanggal 3 Desember 2026 sudah ditarik dan tidak berlaku; bila masih terpasang, copot dulu.

| Berkas | Ukuran | SHA-256 | Unduh |
|---|---|---|---|
| `zevrigo-explorer-regtest-0.1.0-x64-setup.exe` (Windows) | 1,9 MB | `de60670f75b45245a4340c1f9991c0255de6f88de730bade6953d0958713d8bb` | [Unduh .exe](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/download/explorer-app-v0.1.0/zevrigo-explorer-regtest-0.1.0-x64-setup.exe) |
| `zevrigo-explorer-regtest-0.1.0-android.apk` (Android) | 17,6 MB | `4e9f0efbbc81d4dc8ba7e40fe8ca8f9273277faff7016e8679bdebca286adc2f` | [Unduh .apk](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/download/explorer-app-v0.1.0/zevrigo-explorer-regtest-0.1.0-android.apk) |
| `zevrigo-explorer-regtest-0.1.0-x86_64.AppImage` (Linux x86_64) | 81,5 MB | `1ea56d91627b943787e7dc1f2e9201bfd0db7168cd582595a3566c32c89c36e9` | [Unduh .AppImage](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/download/explorer-app-v0.1.0/zevrigo-explorer-regtest-0.1.0-x86_64.AppImage) |

Versi Linux (AppImage) ditambahkan 15 Desember 2026. Cocokkan sidik di atas dengan [SHA256SUMS.txt](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/download/explorer-app-v0.1.0/SHA256SUMS.txt) rilis ini sebelum memasang. APK ditandatangani kunci rilis regtest, sidik sertifikat `44dc10a5991293f34f6621f8948430b915cdf2d23241568f9fc61fb68fc94767`. Installer Windows belum ditandatangani kode; cara memeriksa dan memasang sama dengan [Memasang Wallet](/docs/memasang-wallet/).

## Memeriksa data secara langsung

Siapa pun bisa memeriksa data chain langsung lewat RPC, tanpa explorer. Misalnya memeriksa isi suatu alamat lewat `scan_utxos`:

```bash
curl -s https://zevrigo-regtest-gerbang-rpc.zevrigo.online \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"scan_utxos","params":{"payloads":["<payload-hex-64-karakter>"]}}'
```

Daftar lengkap metode RPC ada di [RPC API](/docs/rpc-api/) pada bagian Dokumentasi Teknis.
