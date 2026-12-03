---
judul: RPC API
ringkasan: Sembilan metode JSON-RPC node Zevrigo, aturan encoding nilai, dan contoh pemanggilan lewat curl.
kategori: teknis
urutan: 10
---
Node Zevrigo menyediakan JSON-RPC 2.0 lewat HTTP `POST /`. RPC **bukan bagian dari konsensus** — perubahannya tidak memecah chain.

## Transpor

| Hal | Nilai |
|---|---|
| Protokol | JSON-RPC 2.0 lewat HTTP `POST /`, `Content-Type: application/json` |
| Alamat bawaan | `127.0.0.1`, hanya lokal (node tidak menerima sambungan RPC dari luar) |
| Port bawaan | regtest 28801 · testnet 18801 · mainnet 8801 |
| Ukuran request maksimum | 1 MiB |
| Autentikasi | Regtest: tanpa autentikasi (hanya lokal). Testnet/mainnet publik: lewat gerbang RPC resmi (`zevrigo-regtest-gerbang-rpc.zevrigo.online` untuk demo), bukan langsung ke node |

Gerbang RPC demo publik menerima `https://` lewat Cloudflare; node sendiri tetap HTTP tanpa TLS di `127.0.0.1`.

## Encoding nilai

- **Jumlah koin selalu string desimal dalam quanta**, tanpa nol di depan, tanpa titik — tidak pernah angka JSON, karena `u128` quanta melebihi presisi angka JavaScript (2^53).
- Hash 32 byte (txid, block_id, payload) ditulis sebagai string hex huruf kecil, tepat 64 karakter.
- Tinggi, cap waktu, dan ukuran adalah angka JSON bilangan bulat biasa.

## Metode

| Metode | Parameter | Kegunaan |
|---|---|---|
| `get_chain_info` | tidak ada | Tinggi, chainwork, target berikutnya, pasokan total, jumlah mempool |
| `get_block_hash` | `height` | ID blok di chain aktif pada tinggi tertentu |
| `get_block` | `block_id` | Header, ukuran, daftar txid, dan encoding lengkap satu blok |
| `get_block_template` | `payout_kind`, `payout_payload` | Template blok siap ditambang, termasuk target dan kunci RandomX |
| `submit_block` | `hex` | Mengirim blok yang sudah ditambang; hasil `accepted`/`duplicate`/`orphan`/`invalid` |
| `send_raw_transaction` | `hex` | Mengirim transaksi yang sudah ditandatangani; hasil `txid` |
| `get_mempool` | tidak ada | Daftar txid di mempool |
| `scan_utxos` | `payloads` (1–64 hash) | UTXO yang belum dibelanjakan untuk sekumpulan alamat |
| `scan_mempool` | `payloads` (1–64 hash) | UTXO yang sedang dibelanjakan dan output tertunda di mempool |

### Contoh: memeriksa saldo sebuah alamat

```bash
curl -s https://zevrigo-regtest-gerbang-rpc.zevrigo.online \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"scan_utxos","params":{"payloads":["<payload-hex-64-karakter>"]}}'
```

`payloads` adalah kunci publik x-only di dalam alamat (bukan string alamat `rzvrg1q...` itu sendiri) — lihat [Format Alamat & Transaksi](/docs/format-alamat-dan-transaksi/) untuk cara menguraikannya dari alamat bech32m.

### Contoh: melihat info chain

```bash
curl -s https://zevrigo-regtest-gerbang-rpc.zevrigo.online \
  -H 'Content-Type: application/json' \
  -d '{"jsonrpc":"2.0","id":1,"method":"get_chain_info","params":{}}'
```

## Kode error

| Kode | Arti |
|---|---|
| `-32700`, `-32600`, `-32601`, `-32602`, `-32603` | Standar JSON-RPC: JSON rusak, request tidak sah, metode tidak ada, parameter tidak sah, galat internal |
| `1001` | Tidak ditemukan |
| `1002` | Transaksi tidak sah (`data.reason` berisi aturan validasi yang dilanggar) |
| `1003` | Hex atau encoding kanonis tidak sah |

Spesifikasi lengkap (termasuk field setiap hasil) ada di `docs/reference/spesifikasi-rpc-v0.1.md` pada [repositori inti Zevrigo](https://github.com/badakbesi/zevrigo).
