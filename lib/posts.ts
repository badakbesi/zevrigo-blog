/**
 * Artikel blog (TSK-M64): satu berkas Markdown per artikel di `posts/<slug>.md` (Indonesia, wajib), dengan pasangan
 * opsional `posts/<slug>.en.md` (English) untuk terjemahan (Q219 - UI situs sudah dua bahasa sejak Q218, isi artikel
 * menyusul per artikel). Dibaca saat `next build`. Menerbitkan artikel = commit berkas baru; tidak ada halaman admin
 * atau penyimpanan di server.
 *
 * Front matter di antara dua baris `---`, satu `kunci: nilai` per baris:
 * - Berkas `.md` (Indonesia, wajib): `judul`, `ringkasan`, `tanggal` (YYYY-MM-DD), `kategori`, `jaringan` (`umum`,
 *   `regtest`, `testnet`, atau `mainnet`), `penulis`, opsional
 *   `sampul` (`/sampul/<nama>.jpg`) dan `unggulan` (`ya`).
 * - Berkas `.en.md` (English, opsional): hanya `judul`, `ringkasan` (versi English). `tanggal`/`kategori`/`penulis`/
 *   `sampul`/`unggulan` TIDAK ditulis ulang di sana - itu data bersama, hanya ada di berkas `.md` Indonesia. Kalau
 *   berkas `.en.md` tidak ada, artikel itu tampil Indonesia saja di mode English juga (lihat postText() di postMeta.ts).
 *
 * Front matter yang tidak lengkap atau tidak sah menghentikan build.
 *
 * Tipe `Post`/`PostText`/`Category`, `postText()`, dan `formatDate` (tanpa node:fs) ada di lib/postMeta.ts (Q218),
 * diimpor ulang di sini agar kode lama yang mengimpor dari '@/lib/posts' tetap berjalan tanpa berubah.
 */
import fs from 'node:fs';
import path from 'node:path';
import { type Block, parseMarkdown, plainText } from './markdown';
import {
  CATEGORIES,
  DATE,
  NETWORKS,
  formatDate,
  postText,
  type Category,
  type Network,
  type Post,
  type PostText,
} from './postMeta';

export { CATEGORIES, NETWORKS, formatDate, postText, type Category, type Network, type Post, type PostText };

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const COVER = /^\/sampul\/[a-z0-9]+(-[a-z0-9]+)*\.jpg$/;
const SHARED_KEYS = ['judul', 'ringkasan', 'tanggal', 'kategori', 'jaringan', 'penulis', 'sampul', 'unggulan'];
const EN_KEYS = ['judul', 'ringkasan'];

/** Front matter `---` ... `---` di awal berkas dan badan sesudahnya. */
export function parseFrontMatter(source: string): { meta: Record<string, string>; body: string } {
  const text = source.replace(/\r\n?/g, '\n');
  if (!text.startsWith('---\n')) {
    throw new Error('front matter tidak ada (baris pertama harus ---)');
  }
  const end = text.indexOf('\n---\n', 4);
  if (end < 0) {
    throw new Error('front matter tidak ditutup ---');
  }
  const meta: Record<string, string> = {};
  for (const line of text.slice(4, end).split('\n')) {
    if (!line.trim()) continue;
    const colon = line.indexOf(':');
    if (colon <= 0) throw new Error(`baris front matter tidak sah: ${line}`);
    const key = line.slice(0, colon).trim();
    if (key in meta) throw new Error(`kunci front matter ganda: ${key}`);
    meta[key] = line.slice(colon + 1).trim();
  }
  return { meta, body: text.slice(end + 5) };
}

function parseBody(slug: string, body: string): { blocks: Block[]; readingMinutes: number } {
  const blocks = parseMarkdown(body);
  if (blocks.length === 0) throw new Error(`${slug}: badan artikel kosong`);
  const words = plainText(blocks).split(/\s+/).filter(Boolean).length;
  return { blocks, readingMinutes: Math.max(1, Math.ceil(words / 200)) };
}

/** Satu artikel dari isi berkas `posts/<slug>.md` (Indonesia, wajib data bersama + teks). */
export function parsePost(slug: string, source: string): Post {
  if (!SLUG.test(slug)) throw new Error(`nama berkas artikel tidak sah: ${slug}`);
  const { meta, body } = parseFrontMatter(source);
  for (const key of Object.keys(meta)) {
    if (!SHARED_KEYS.includes(key)) throw new Error(`kunci front matter tidak dikenal: ${key}`);
  }
  const need = (key: string): string => {
    const value = meta[key];
    if (!value) throw new Error(`${slug}: front matter ${key} wajib diisi`);
    return value;
  };
  const category = need('kategori');
  if (!(CATEGORIES as readonly string[]).includes(category)) {
    throw new Error(`${slug}: kategori tidak dikenal: ${category}`);
  }
  const network = need('jaringan');
  if (!(NETWORKS as readonly string[]).includes(network)) {
    throw new Error(`${slug}: jaringan tidak dikenal: ${network}`);
  }
  const date = need('tanggal');
  formatDate(date);
  const cover = meta.sampul ?? null;
  if (cover !== null && !COVER.test(cover)) throw new Error(`${slug}: sampul tidak sah: ${cover}`);
  const featured = meta.unggulan === undefined ? false : meta.unggulan === 'ya';
  if (meta.unggulan !== undefined && meta.unggulan !== 'ya') {
    throw new Error(`${slug}: unggulan hanya boleh ya`);
  }
  const { blocks, readingMinutes } = parseBody(slug, body);
  return {
    slug,
    date,
    category: category as Category,
    network: network as Network,
    author: need('penulis'),
    cover,
    featured,
    id: { title: need('judul'), summary: need('ringkasan'), blocks, readingMinutes },
    en: null,
  };
}

/** Teks English dari berkas pasangan `posts/<slug>.en.md`, hanya `judul`/`ringkasan` + badan. */
export function parsePostEn(slug: string, source: string): PostText {
  const { meta, body } = parseFrontMatter(source);
  for (const key of Object.keys(meta)) {
    if (!EN_KEYS.includes(key)) throw new Error(`${slug}.en: kunci front matter tidak dikenal: ${key}`);
  }
  const need = (key: string): string => {
    const value = meta[key];
    if (!value) throw new Error(`${slug}.en: front matter ${key} wajib diisi`);
    return value;
  };
  const { blocks, readingMinutes } = parseBody(`${slug}.en`, body);
  return { title: need('judul'), summary: need('ringkasan'), blocks, readingMinutes };
}

/** Semua artikel di `dir` (bawaan `posts/` di folder blog), terbaru dulu; tanggal sama diurutkan menurut slug. */
export function loadPosts(dir: string = path.join(process.cwd(), 'posts')): Post[] {
  const files = fs.readdirSync(dir).filter((name) => name.endsWith('.md') && !name.endsWith('.en.md'));
  const posts = files.map((name) => {
    const slug = name.slice(0, -3);
    const post = parsePost(slug, fs.readFileSync(path.join(dir, name), 'utf8'));
    const enPath = path.join(dir, `${slug}.en.md`);
    if (fs.existsSync(enPath)) {
      post.en = parsePostEn(slug, fs.readFileSync(enPath, 'utf8'));
    }
    return post;
  });
  return posts.sort((a, b) => (a.date === b.date ? a.slug.localeCompare(b.slug) : b.date.localeCompare(a.date)));
}

/** Artikel unggulan terbaru (atau artikel terbaru bila tidak ada yang unggulan) dan sisanya. */
export function splitFeatured(posts: Post[]): { featured: Post | null; rest: Post[] } {
  const featured = posts.find((post) => post.featured) ?? posts[0] ?? null;
  return { featured, rest: posts.filter((post) => post !== featured) };
}
