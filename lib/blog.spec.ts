import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { isSafeHref, parseInline, parseMarkdown, plainText, slugify } from './markdown';
import { CATEGORIES_DOCS, loadDocs } from './docs';
import {
  CATEGORIES,
  NETWORKS,
  formatDate,
  loadPosts,
  parseFrontMatter,
  parsePost,
  parsePostEn,
  postText,
  splitFeatured,
} from './posts';

const POST = `---
judul: Contoh: judul dengan titik dua
ringkasan: Ringkasan contoh.
tanggal: 2026-11-15
kategori: Panduan
jaringan: regtest
penulis: Badak Besi
---
Paragraf pertama
berlanjut di baris kedua.

## Judul Bagian
`;

describe('markdown', () => {
  it('parses headings, paragraphs, lists, code, quotes, tables, and rules', () => {
    const blocks = parseMarkdown(
      [
        '## Bagian Satu',
        'Baris satu',
        'baris dua dengan `kode` dan **tebal**.',
        '',
        '- satu',
        '- dua',
        '1. pertama',
        '2. kedua',
        '```bash',
        'echo hai',
        '  indentasi tetap',
        '```',
        '> kutipan',
        '> berlanjut',
        '| A | B |',
        '|---|---|',
        '| `x` | 2 |',
        '---',
        '### Bagian Satu',
        '## Bagian Satu',
      ].join('\n')
    );
    expect(blocks.map((block) => block.kind)).toEqual([
      'heading',
      'paragraph',
      'list',
      'list',
      'code',
      'quote',
      'table',
      'rule',
      'heading',
      'heading',
    ]);
    expect(blocks[0]).toEqual({ kind: 'heading', level: 2, id: 'bagian-satu', text: 'Bagian Satu' });
    expect(blocks[8]).toMatchObject({ level: 3, id: 'bagian-satu-2' });
    expect(blocks[9]).toMatchObject({ level: 2, id: 'bagian-satu-3' });
    expect(blocks[1]).toEqual({
      kind: 'paragraph',
      inline: [
        { kind: 'text', text: 'Baris satu baris dua dengan ' },
        { kind: 'code', text: 'kode' },
        { kind: 'text', text: ' dan ' },
        { kind: 'strong', text: 'tebal' },
        { kind: 'text', text: '.' },
      ],
    });
    expect(blocks[3]).toMatchObject({ kind: 'list', ordered: true });
    expect(blocks[4]).toEqual({ kind: 'code', language: 'bash', code: 'echo hai\n  indentasi tetap' });
    expect(blocks[5]).toEqual({ kind: 'quote', inline: [{ kind: 'text', text: 'kutipan berlanjut' }] });
    expect(blocks[6]).toEqual({
      kind: 'table',
      header: [[{ kind: 'text', text: 'A' }], [{ kind: 'text', text: 'B' }]],
      rows: [[[{ kind: 'code', text: 'x' }], [{ kind: 'text', text: '2' }]]],
    });
    expect(plainText(blocks)).toContain('kutipan berlanjut');
  });

  it('only renders safe links', () => {
    expect(parseInline('lihat [explorer](https://demo-explorer.zevrigo.online) atau [panduan](/artikel/a/)')).toEqual([
      { kind: 'text', text: 'lihat ' },
      { kind: 'link', href: 'https://demo-explorer.zevrigo.online', text: 'explorer' },
      { kind: 'text', text: ' atau ' },
      { kind: 'link', href: '/artikel/a/', text: 'panduan' },
    ]);
    for (const href of ['javascript:alert', 'http://contoh.test', '//contoh.test', 'data:text/html,x']) {
      expect(isSafeHref(href)).toBe(false);
      expect(parseInline(`[x](${href})`)).toEqual([{ kind: 'text', text: 'x' }]);
    }
    expect(isSafeHref('#bagian-satu')).toBe(true);
    expect(slugify('Mengapa RandomX? Él & UTXO')).toBe('mengapa-randomx-el-utxo');
  });
});

describe('posts', () => {
  it('parses front matter and validates posts', () => {
    const post = parsePost('contoh-artikel', POST);
    expect(post).toMatchObject({
      slug: 'contoh-artikel',
      date: '2026-11-15',
      category: 'Panduan',
      network: 'regtest',
      author: 'Badak Besi',
      cover: null,
      featured: false,
      en: null,
    });
    expect(post.id.title).toBe('Contoh: judul dengan titik dua');
    expect(post.id.readingMinutes).toBe(1);
    expect(post.id.blocks[0]).toEqual({
      kind: 'paragraph',
      inline: [{ kind: 'text', text: 'Paragraf pertama berlanjut di baris kedua.' }],
    });
    expect(parseFrontMatter('---\njudul: a\n---\nisi').body).toBe('isi');
    expect(formatDate('2026-11-05')).toBe('5 November 2026');
    const bad: [string, string][] = [
      ['Bukan-Slug', POST],
      ['a', 'tanpa front matter'],
      ['a', POST.replace('kategori: Panduan', 'kategori: Lain')],
      ['a', POST.replace('jaringan: regtest', 'jaringan: mainet')],
      ['a', POST.replace('jaringan: regtest\n', '')],
      ['a', POST.replace('tanggal: 2026-11-15', 'tanggal: 15-11-2026')],
      ['a', POST.replace('penulis: Badak Besi\n', '')],
      ['a', POST.replace('penulis: Badak Besi', 'penulis: Badak Besi\nharga: 1')],
      ['a', POST.replace('penulis: Badak Besi', 'penulis: Badak Besi\nsampul: https://contoh.test/a.jpg')],
      ['a', POST.replace('penulis: Badak Besi', 'penulis: Badak Besi\nunggulan: tidak')],
    ];
    for (const [slug, source] of bad) {
      expect(() => parsePost(slug, source)).toThrow();
    }
  });

  it('parses the English pairing file and falls back to Indonesian when absent', () => {
    const en = parsePostEn('contoh-artikel', '---\njudul: Example: title with a colon\nringkasan: Example summary.\n---\nFirst paragraph.\n');
    expect(en).toMatchObject({ title: 'Example: title with a colon', summary: 'Example summary.', readingMinutes: 1 });
    const post = parsePost('contoh-artikel', POST);
    expect(postText(post, 'id')).toBe(post.id);
    expect(postText(post, 'en')).toBe(post.id); // en: null -> jatuh balik ke Indonesia
    post.en = en;
    expect(postText(post, 'en')).toBe(en);
    const badEn: [string, string][] = [
      ['a', 'tanpa front matter'],
      ['a', '---\njudul: a\n---\nisi'], // ringkasan wajib
      ['a', '---\nringkasan: a\n---\nisi'], // judul wajib
      ['a', '---\njudul: a\nringkasan: b\nkategori: Panduan\n---\nisi'], // kunci tidak dikenal untuk berkas .en
    ];
    for (const [slug, source] of badEn) {
      expect(() => parsePostEn(slug, source)).toThrow();
    }
  });

  it('loads the published articles', () => {
    // Susun ulang 12 Des 2026: 9 artikel regtest November dihapus (keputusan pencipta), satu artikel umum baru.
    // 14 Des 2026 (Q306): artikel regtest dimulai ulang 13 Desember 2026.
    const posts = loadPosts();
    expect(posts.map((post) => post.slug)).toEqual(['regtest-dimulai-ulang-13-desember-2026', 'tiga-jaringan-zevrigo']);
    expect(posts.filter((post) => post.featured).map((post) => post.slug)).toEqual(['tiga-jaringan-zevrigo']);
    expect(splitFeatured(posts).featured?.slug).toBe('tiga-jaringan-zevrigo');
    const docSlugs = loadDocs().map((doc) => doc.slug);
    const pages = ['/', '/docs/'];
    for (const post of posts) {
      expect(CATEGORIES).toContain(post.category);
      expect(NETWORKS).toContain(post.network);
      expect(post.author).toBe('Badak Besi');
      if (post.cover) {
        expect(fs.existsSync(path.join(process.cwd(), 'public', post.cover))).toBe(true);
      }
      for (const text of [post.id, ...(post.en ? [post.en] : [])]) {
        for (const block of text.blocks) {
          const inline =
            block.kind === 'paragraph' || block.kind === 'quote'
              ? [block.inline]
              : block.kind === 'list'
                ? block.items
                : block.kind === 'table'
                  ? [...block.header, ...block.rows.flat()]
                  : [];
          for (const items of inline) {
            for (const item of items) {
              if (item.kind !== 'link' || !item.href.startsWith('/')) continue;
              if (item.href.startsWith('/artikel/')) {
                const target = item.href.replace(/^\/artikel\//, '').replace(/\/$/, '');
                expect(posts.map((other) => other.slug)).toContain(target);
              } else if (/^\/docs\/[a-z0-9-]+\/$/.test(item.href)) {
                expect(docSlugs).toContain(item.href.slice(6, -1));
              } else {
                expect(pages, `${post.slug}: ${item.href}`).toContain(item.href);
              }
            }
          }
        }
      }
    }
  });

  it('groups the docs by network: General first, every page in a known section', () => {
    const docs = loadDocs();
    const slugs = docs.map((doc) => doc.slug);
    // Halaman unduh dihapus 12 Des 2026: tidak ada tautan /unduh/ di dokumentasi, dan mainnet punya halaman Umum sendiri.
    expect(slugs.slice(0, 2)).toEqual(['memulai', 'mainnet']);
    for (const doc of docs) {
      for (const text of [doc.id, ...(doc.en ? [doc.en] : [])]) {
        const body = JSON.stringify(text.blocks);
        expect(body.includes('/unduh/'), `${doc.slug}: /unduh/`).toBe(false);
        expect(body.toLowerCase().includes('gladi'), `${doc.slug}: gladi`).toBe(false);
      }
    }
    expect(CATEGORIES_DOCS).toEqual(['umum', 'regtest', 'testnet', 'teknis']);
    expect(docs[0]?.slug).toBe('memulai');
    expect(docs[0]?.category).toBe('umum');
    for (const doc of docs) {
      expect(CATEGORIES_DOCS).toContain(doc.category);
    }
    const order = docs.map((doc) => CATEGORIES_DOCS.indexOf(doc.category));
    expect(order).toEqual([...order].sort((x, y) => x - y));
  });

  it('keeps articles free of investment claims', () => {
    const forbidden = [
      'imbal hasil',
      'pasti untung',
      'keuntungan',
      'dijamin',
      'jaminan aset',
      'didukung aset',
      'harga zvrg',
      'apy',
      'investasi aman',
      'lindqvist',
      'vance-sterling',
    ];
    for (const post of loadPosts()) {
      const en = post.en;
      const text = `${post.id.title} ${post.id.summary} ${plainText(post.id.blocks)} ${en ? `${en.title} ${en.summary} ${plainText(en.blocks)}` : ''}`.toLowerCase();
      for (const word of forbidden) {
        expect(text.includes(word), `${post.slug}: ${word}`).toBe(false);
      }
    }
  });
});
