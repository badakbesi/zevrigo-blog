---
judul: Tokenomik
ringkasan: Pasokan tambang, rumus hadiah blok, hadiah ekor, dan alokasi genesis Zevrigo.
kategori: teknis
urutan: 9
---
Parameter pasokan Zevrigo adalah bagian dari aturan konsensus — setiap node memverifikasi sendiri jumlah koin di setiap blok. Tidak ada pihak yang bisa menerbitkan koin di luar aturan ini.

## Parameter

| Parameter | Nilai |
|---|---|
| Satuan | 1 ZVRG = 10^18 quanta (`u128`, tanpa bilangan pecahan) |
| Pasokan tambang (`S`) | 100.000.000 ZVRG |
| Alokasi genesis (`G`) | 10.000.000 ZVRG (`S` / 10), satu output di blok 0, di luar `S` |
| Konstanta peluruhan (`D`) | 2.274.842 |
| Hadiah ekor (`T`) | 2 ZVRG per blok, selamanya |
| Slow start | 10.080 blok pertama (±14 hari) |
| Kematangan coinbase | 100 blok (berlaku juga untuk `G`) |
| Biaya transaksi | 100% untuk penambang, tanpa pembakaran |

## Rumus hadiah blok

Dengan `M` = total hasil tambang sebelum blok yang dihitung (`G` tidak termasuk):

```
base(M) = max((S − M) / D, T)     // pembagian bulat, dibulatkan ke bawah
```

Untuk tinggi `1 ≤ h < 10.080`: `subsidy = base(M) × h / 10.080`. Untuk `h ≥ 10.080`: `subsidy = base(M)`. Hadiah blok penuh pertama sekitar 43,96 ZVRG, turun mulus setiap blok — tidak ada *halving* mendadak.

## Jadwal pasokan

| Akhir tahun | Hasil tambang | Total beredar (dengan `G`) |
|---|---|---|
| 1 | 10,71 jt | 20,71 jt |
| 2 | 20,45 jt | 30,45 jt |
| 5 | 43,75 jt | 53,75 jt |
| 10 | 68,43 jt | 78,43 jt |
| 20 | 90,06 jt | 100,06 jt |
| 50 | 107,66 jt | 117,66 jt |

Setengah `S` tertambang dalam sekitar 6 tahun. Hadiah ekor dimulai di blok 7.034.557 (±tahun 27).

## Mengapa ada hadiah ekor

Sesudah `(S − M) / D` turun ke 2 ZVRG, setiap blok tetap menerbitkan tepat 2 ZVRG selamanya — penambang tetap dibayar, sehingga keamanan chain tidak hanya bergantung pada biaya transaksi. Akibatnya pasokan total tidak punya batas keras, tetapi pertambahannya tetap konstan (525.600 ZVRG/tahun), sehingga persentasenya terus mengecil (±0,4% di tahun ke-50).

## Alokasi genesis

`G` adalah satu output ke kunci pencipta di blok 0. Konsensus **tidak** mengunci `G` secara otomatis — bisa dibelanjakan mulai blok 100 (kematangan coinbase biasa). Semua pendanaan awal (pre-seed, seed, private sale, kontributor genesis, likuiditas, operasional, bagian pencipta) diambil dari `G`, dengan jadwal kunci yang **ditegakkan lewat output jenis 1 berkunci waktu** di chain, bukan sekadar janji:

1. Bagian cair langsung → output jenis 0 biasa.
2. Setiap tahap vesting → satu output jenis 1 dengan `lock_height` tertentu.
3. Node menolak transaksi yang membelanjakan output terkunci sebelum `lock_height` tercapai.

Siapa pun bisa memeriksa jumlah dan tinggi buka setiap output terkunci langsung di chain lewat `scan_utxos` — lihat [RPC API](/docs/rpc-api/). Porsi tiap kategori penerima untuk mainnet belum diputuskan; delapan kantong yang dipakai di jaringan demo hanya contoh untuk menguji mekanismenya.

## Yang tidak ada

- Tidak ada koin pra-alokasi selain `G`. Publik mendapat ZVRG dengan menambang tanpa izin.
- Tidak ada harga yang ditetapkan untuk koin jaringan demo.
- Penawaran aset kripto kepada investor di Indonesia diawasi OJK; bentuk perjanjian apa pun diperiksa ahli hukum lebih dulu.
