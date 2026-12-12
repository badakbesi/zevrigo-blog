/**
 * Bagian dari posts.ts yang TIDAK memakai node:fs/node:path - aman diimpor komponen klien (Q218: components/site.tsx
 * memakai useSite(), sehingga menjadi Client Component; Turbopack menolak membundel modul yang mengimpor node:fs untuk
 * browser, walau fungsi itu sendiri tidak dipakai di sana). lib/posts.ts (baca berkas artikel) mengimpor dari sini.
 *
 * Q219: setiap artikel sekarang punya isi dua bahasa (Indonesia wajib, English opsional - `en: null` sampai
 * diterjemahkan). `postText()` memilih versi yang dipakai untuk bahasa aktif, dengan fallback ke Indonesia bila
 * terjemahan English belum ada. Field bersama (tanggal, kategori, penulis, sampul, unggulan) satu nilai untuk kedua
 * bahasa - diperiksa sama antara berkas id dan en saat parsing (lib/posts.ts), supaya tidak diam-diam berbeda.
 */

export const CATEGORIES = ['Pengumuman', 'Panduan', 'Protokol', 'Tokenomik'] as const;
export type Category = (typeof CATEGORIES)[number];

/** Jaringan yang dibahas artikel (front matter `jaringan`, wajib; susun ulang blog 12 Des 2026): `umum` untuk hal yang
 * berlaku di semua jaringan, atau satu jaringan. Ditampilkan sebagai label di kartu artikel dan dipakai filter beranda. */
export const NETWORKS = ['umum', 'regtest', 'testnet', 'mainnet'] as const;
export type Network = (typeof NETWORKS)[number];

/** Isi artikel dalam satu bahasa: judul, ringkasan, badan, dan menit baca (dihitung dari badan bahasa itu sendiri). */
export type PostText = {
  title: string;
  summary: string;
  blocks: import('./markdown').Block[];
  readingMinutes: number;
};

export type Post = {
  slug: string;
  date: string;
  category: Category;
  network: Network;
  author: string;
  cover: string | null;
  featured: boolean;
  id: PostText;
  en: PostText | null;
};

/** Isi artikel untuk bahasa `lang`; English jatuh balik ke Indonesia bila belum diterjemahkan. */
export function postText(post: Post, lang: 'id' | 'en'): PostText {
  if (lang === 'en' && post.en) {
    return post.en;
  }
  return post.id;
}

export const DATE = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

const MONTHS = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

/** Tanggal `YYYY-MM-DD` dalam bahasa Indonesia, misalnya `14 November 2026`. Tanggal selalu Indonesia (data bersama,
 * bukan bagian terjemahan); bahasa artikel hanya mengubah judul/ringkasan/badan lewat postText(). */
export function formatDate(iso: string): string {
  if (!DATE.test(iso)) throw new Error(`tanggal tidak sah: ${iso}`);
  const [year, month, day] = iso.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
