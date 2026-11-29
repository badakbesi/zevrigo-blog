/**
 * Halaman dokumentasi (Q220): satu berkas Markdown per halaman di `docs/<slug>.md` (Indonesia, wajib), dengan
 * pasangan opsional `docs/<slug>.en.md` (English). Front matter: `judul`, `ringkasan`, `kategori` (`panduan` atau
 * `teknis`), `urutan` (bilangan bulat, urutan tampil di sidebar dalam kategori yang sama). Berkas `.en.md` hanya
 * `judul`+`ringkasan` (data lain dari berkas Indonesia). Pola sama dengan lib/posts.ts (Q219).
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseMarkdown, plainText } from './markdown';
import { CATEGORIES_DOCS, docText, groupDocs, type CategoryDocs, type Doc, type DocText } from './docsMeta';

export { CATEGORIES_DOCS, docText, groupDocs, type CategoryDocs, type Doc, type DocText };

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const SHARED_KEYS = ['judul', 'ringkasan', 'kategori', 'urutan'];
const EN_KEYS = ['judul', 'ringkasan'];

/** Front matter `---` ... `---` di awal berkas dan badan sesudahnya (sama dengan lib/posts.ts). */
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

function parseBody(slug: string, body: string) {
  const blocks = parseMarkdown(body);
  if (blocks.length === 0) throw new Error(`${slug}: badan halaman kosong`);
  const words = plainText(blocks).split(/\s+/).filter(Boolean).length;
  return { blocks, readingMinutes: Math.max(1, Math.ceil(words / 200)) };
}

/** Satu halaman dari isi berkas `docs/<slug>.md` (Indonesia, wajib data bersama + teks). */
export function parseDoc(slug: string, source: string): Doc {
  if (!SLUG.test(slug)) throw new Error(`nama berkas dokumentasi tidak sah: ${slug}`);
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
  if (!(CATEGORIES_DOCS as readonly string[]).includes(category)) {
    throw new Error(`${slug}: kategori tidak dikenal: ${category}`);
  }
  const orderStr = need('urutan');
  if (!/^\d+$/.test(orderStr)) throw new Error(`${slug}: urutan harus bilangan bulat non-negatif`);
  const { blocks } = parseBody(slug, body);
  return {
    slug,
    category: category as CategoryDocs,
    order: Number(orderStr),
    id: { title: need('judul'), summary: need('ringkasan'), blocks },
    en: null,
  };
}

/** Teks English dari berkas pasangan `docs/<slug>.en.md`, hanya `judul`+`ringkasan`+badan. */
export function parseDocEn(slug: string, source: string): DocText {
  const { meta, body } = parseFrontMatter(source);
  for (const key of Object.keys(meta)) {
    if (!EN_KEYS.includes(key)) throw new Error(`${slug}.en: kunci front matter tidak dikenal: ${key}`);
  }
  const need = (key: string): string => {
    const value = meta[key];
    if (!value) throw new Error(`${slug}.en: front matter ${key} wajib diisi`);
    return value;
  };
  const { blocks } = parseBody(`${slug}.en`, body);
  return { title: need('judul'), summary: need('ringkasan'), blocks };
}

/** Semua halaman di `dir` (bawaan `docs/` di folder blog), urut kategori lalu `urutan`. */
export function loadDocs(dir: string = path.join(process.cwd(), 'docs')): Doc[] {
  const files = fs.readdirSync(dir).filter((name) => name.endsWith('.md') && !name.endsWith('.en.md'));
  const docs = files.map((name) => {
    const slug = name.slice(0, -3);
    const doc = parseDoc(slug, fs.readFileSync(path.join(dir, name), 'utf8'));
    const enPath = path.join(dir, `${slug}.en.md`);
    if (fs.existsSync(enPath)) {
      doc.en = parseDocEn(slug, fs.readFileSync(enPath, 'utf8'));
    }
    return doc;
  });
  return docs.sort((a, b) =>
    a.category === b.category ? a.order - b.order : CATEGORIES_DOCS.indexOf(a.category) - CATEGORIES_DOCS.indexOf(b.category)
  );
}
