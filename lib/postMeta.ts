/**
 * Bagian dari posts.ts yang TIDAK memakai node:fs/node:path - aman diimpor komponen klien (Q218: components/site.tsx
 * memakai useSite(), sehingga menjadi Client Component; Turbopack menolak membundel modul yang mengimpor node:fs untuk
 * browser, walau fungsi itu sendiri tidak dipakai di sana). lib/posts.ts (baca berkas artikel) mengimpor dari sini.
 */

export const CATEGORIES = ['Pengumuman', 'Panduan', 'Protokol', 'Tokenomik'] as const;
export type Category = (typeof CATEGORIES)[number];

export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  category: Category;
  author: string;
  cover: string | null;
  featured: boolean;
  blocks: import('./markdown').Block[];
  readingMinutes: number;
};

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

/** Tanggal `YYYY-MM-DD` dalam bahasa Indonesia, misalnya `14 November 2026`. */
export function formatDate(iso: string): string {
  if (!DATE.test(iso)) throw new Error(`tanggal tidak sah: ${iso}`);
  const [year, month, day] = iso.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
