# AGENTS.md: Blog resmi Zevrigo (DEC-37)

Situs statis Next.js (static export) dengan artikel Markdown di `posts/`. Diterbitkan Cloudflare Pages dari cabang `main`
(TSK-M71), situs utama `zevrigo.online` dan `www.zevrigo.online` (DEC-42); push ke `main` = terbit (push hanya oleh pencipta). Bukan crate Rust.

## Hubungan dengan repo inti
Repo ini bagian dari **zevrigo_lab** (pemisahan repo 17 November 2026, AGENDA P1). Repo inti `zevrigo` di folder sebelah
(`../zevrigo`) adalah sumber kebenaran: parameter protokol, aturan konsensus, larangan mutlak, pembagian peran (DEC-16),
keputusan (`docs/decisions`), peta modul, dan penomoran DEC/MOD/TSK. **Baca `../zevrigo/AGENTS.md` dulu; semua aturannya
berlaku di sini.** Bila aturan di file ini dan di repo inti bertentangan, ikuti repo inti dan laporkan.

## Larangan mutlak (ringkas, rincian di repo inti)
- Tanpa `unsafe` dan tanpa floating point di kode proyek, termasuk test. `make check-forbidden` memeriksanya.
- Jumlah koin selalu `u128` quanta di Rust; di TypeScript `bigint` atau `string`, tidak pernah `number`.
- Aturan konsensus hanya di crate `zevrigo-consensus` repo inti. Repo ini tidak menulis aturan konsensus.
- Menambah atau mengubah versi dependensi wajib minta izin pencipta.

## Git
- Conventional Commits. Jangan `git push`, jangan force, jangan mengubah riwayat, remote, identitas, atau `git config`.
  Push dilakukan pencipta (DEC-32). Jangan memakai GitHub CLI atau akun online tanpa izin tertulis.
- Repo git `badakbesi/zevrigo-blog`, cabang `main`. Push ke `main` = terbit di `zevrigo.online` (Cloudflare Pages): pratinjau
  di PC dulu, push hanya oleh pencipta.

## Perintah
```bash
make blog-check   # npm ci, typecheck, vitest (uji artikel), next build ke out/
```

## Khusus repo ini
- Setiap artikel wajib `jaringan` (`umum`, `regtest`, `testnet`, `mainnet`); dokumentasi dikelompokkan per jaringan
  (`kategori`: `umum`, `regtest`, `testnet`, `teknis`). Mainnet gladi (privat) TIDAK pernah ditulis di blog.
- Isi artikel hanya dari fakta repo. Uji `lib/blog.spec.ts` menolak frasa klaim investasi dan penulis rekaan. Penulis: Badak Besi.
- Halaman unduh DIHAPUS (pencipta 12 Des 2026). Berkas aplikasi hanya di GitHub Releases repo tiap aplikasi; dokumentasi
  menautkan halaman Releases dan berkas rilisnya langsung (`.../releases/download/<tag>/<berkas>`, pencipta 14 Des 2026), dan menuliskan sidik SHA-256 dari `SHA256SUMS.txt` rilis yang sudah terbit, dengan status nyata.
- `scripts/headers.mjs` menulis `out/_headers` (kebijakan keamanan konten per halaman); jangan menulis `_headers` manual.
- Paket npm sama persis dengan antarmuka web explorer (package-lock identik kecuali nama dan versi).

## Berhenti dan tanya bila
- Ada parameter protokol yang tampak salah, atau tugas butuh dependensi baru, `sudo`, atau perubahan di luar repo ini.
- Perlu mengubah crate di repo inti `zevrigo` (itu tugas terpisah di repo inti).
