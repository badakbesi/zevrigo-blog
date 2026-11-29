---
judul: Format Alamat dan Transaksi
ringkasan: Struktur alamat bech32m, dua jenis output, dan encoding biner kanonis transaksi Zevrigo.
kategori: teknis
urutan: 12
---
## Alamat

Alamat Zevrigo adalah `bech32m(HRP, [kind] ‖ payload)`, dengan HRP berbeda per jaringan:

| Jaringan | HRP | Contoh |
|---|---|---|
| Regtest | `rzvrg` | `rzvrg1qtfhjsfflxh307x4skzrt3jrlwvg4jes32ljmut9fsxyrd939mseq59qlxg` |
| Testnet | `tzvrg` | `tzvrg1qtfhjsfflxh307x4skzrt3jrlwvg4jes32ljmut9fsxyrd939mseq4f4dkt` |
| Mainnet | `zvrg` | belum diluncurkan |

Node dan wallet menolak alamat ber-HRP jaringan lain. Kunci diturunkan dari frasa BIP39 lewat BIP32 dengan jalur `m/44'/1'/0'/branch/index` (`branch` 0 = penerimaan, 1 = kembalian; `coin` `1` dipakai untuk regtest dan testnet sesuai konvensi SLIP-44 "testnet semua koin").

## Dua jenis output

```
Output {
  amount:  varint<128>   // jumlah dalam quanta, ≥ 1
  kind:    u8            // 0 atau 1
  payload: bytes32
}
```

| `kind` | Nama | `payload` | Cara membelanjakan |
|---|---|---|---|
| 0 | Kunci tunggal | Kunci publik x-only BIP340 (32 byte) | Satu tanda tangan Schnorr |
| 1 | Kondisi | Hash dari struktur kondisi (m-dari-n kunci + kunci waktu) | Ungkapkan kondisi + m tanda tangan, kunci waktu terpenuhi |

Output jenis 1 dipakai untuk multi-tanda tangan (MuSig2) dan/atau kunci waktu (`lock_height`) — misalnya alokasi investor yang terkunci sampai tinggi blok tertentu, dijelaskan di [Tokenomik](/docs/tokenomik/) bagian alokasi genesis.

## Transaksi

Setiap transaksi punya **badan** (masuk ke txid) dan **witness** (tanda tangan, tidak masuk ke txid — tanda tangan tidak pernah memengaruhi txid):

```
TxBody {
  version: u8        // = 1
  tx_kind: u8         // 0 biasa, 1 coinbase
  inputs:  vec<Input>     // (transaksi biasa saja)
  outputs: vec<Output>
}

Input {
  prev_txid:  bytes32
  prev_index: varint<32>
}
```

- `txid = BLAKE3-derive_key("zevrigo 2026-10-28 txid", encode(TxBody))`.
- `wtxid` ikut menghitung witness; dipakai untuk Merkle root header, sehingga blok tetap mencakup tanda tangan.
- Transaksi coinbase memuat `height` di badannya — mustahil dua coinbase punya txid sama.

## Prinsip encoding

1. **Satu nilai, satu encoding** — setiap struktur hanya punya satu representasi byte yang sah; encoding lain untuk nilai sama ditolak.
2. **Tanpa bilangan pecahan** — semua angka bilangan bulat tak bertanda.
3. Angka memakai `varint` LEB128 wajib minimal (byte terakhir tidak boleh nol kecuali nilainya 0).
4. Hash memakai BLAKE3 mode `derive_key` dengan string konteks berbeda per kegunaan (txid, wtxid, Merkle, ID blok, dll.), sehingga hash untuk keperluan berbeda tidak pernah bisa tertukar.

Spesifikasi lengkap (termasuk tabel offset byte dan vektor uji) ada di `docs/reference/spesifikasi-format-v0.1.md` pada [repositori inti Zevrigo](https://github.com/badakbesi/zevrigo).
