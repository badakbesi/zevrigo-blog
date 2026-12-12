/**
 * Tiga jaringan Zevrigo untuk halaman unduh: ringkasan di `/unduh/` dan dropdown navigasi di kepala situs.
 * Regtest sudah aktif (`lib/unduhan.ts`); testnet dan mainnet belum ada rilis, halamannya menampilkan "Segera".
 *
 * Rute halaman memakai `mainet` (satu n), sama dengan nama folder proyek `zevrigo_lab/zevrigo-mainet/` -- bukan typo.
 */

export type JaringanKey = 'regtest' | 'testnet' | 'mainet';

export type Jaringan = {
  key: JaringanKey;
  href: string;
  status: 'tersedia' | 'segera';
};

export const JARINGAN: Jaringan[] = [
  { key: 'regtest', href: '/unduh/regtest/', status: 'tersedia' },
  { key: 'testnet', href: '/unduh/testnet/', status: 'segera' },
  { key: 'mainet', href: '/unduh/mainet/', status: 'segera' },
];
