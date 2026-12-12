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

Aplikasi Explorer adalah jendela ke explorer yang sama, tanpa menyimpan data sendiri, tanpa kuki, dan tanpa izin kamera. Rilis yang sudah terbit: [explorer-app-v0.1.0](https://github.com/badakbesi/zevrigo-explorer-regtest/releases/tag/explorer-app-v0.1.0) (3 Desember 2026).

| Berkas | Ukuran | SHA-256 |
|---|---|---|
| `zevrigo-explorer-regtest-0.1.0-x64-setup.exe` (Windows) | 1,9 MB | `cb04d08c09c1eb19c51db2d3d398f98dcdd16931c4069f9538498eae30ca2be1` |
| `zevrigo-explorer-regtest-0.1.0-x86_64.AppImage` (Linux) | 81,5 MB | `8e1c2dc0f7a63b41126b585f71deeb574deb2b408132f1d218b2b9579b7b2f7c` |
| `zevrigo-explorer-regtest-0.1.0-android.apk` (Android) | 17,6 MB | `b6f66140397d8ccb885ff6bfc409d0b625ea500e87145059f8e2727848a4b989` |

Cocokkan sidik di atas dengan `SHA256SUMS.txt` di halaman rilis sebelum memasang. APK ditandatangani kunci rilis regtest, sidik sertifikat `44dc10a5991293f34f6621f8948430b915cdf2d23241568f9fc61fb68fc94767`. Installer Windows dan AppImage belum ditandatangani kode; cara memeriksa dan memasang sama dengan [Memasang Wallet](/docs/memasang-wallet/).

## Memeriksa data secara langsung

Siapa pun bisa memeriksa data chain langsung lewat RPC, tanpa explorer. Misalnya memeriksa isi suatu alamat lewat `scan_utxos`:

```bash
curl -s https://zevrigo-regtest-gerbang-rpc.zevrigo.online \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"scan_utxos","params":{"payloads":["<payload-hex-64-karakter>"]}}'
```

Daftar lengkap metode RPC ada di [RPC API](/docs/rpc-api/) pada bagian Dokumentasi Teknis.
