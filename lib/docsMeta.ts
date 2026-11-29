/**
 * Dokumentasi (Q220): bagian /docs/ terpisah dari blog artikel, terstruktur seperti dokumentasi developer
 * (sidebar dengan kategori, bukan linear seperti artikel). Dua kategori: "panduan" (Panduan Pengguna, untuk siapa
 * saja yang memakai aplikasi Zevrigo) dan "teknis" (Dokumentasi Teknis, untuk developer/peserta teknis: arsitektur,
 * RPC, format data). Setiap halaman dua bahasa sejak awal (Post.id/Post.en, pola sama dengan artikel blog Q219),
 * dengan "urutan" eksplisit di front matter (bukan tanggal - urutan dokumentasi tidak kronologis).
 */

export const CATEGORIES_DOCS = ['panduan', 'teknis'] as const;
export type CategoryDocs = (typeof CATEGORIES_DOCS)[number];

/** Isi satu halaman dokumentasi dalam satu bahasa. */
export type DocText = {
  title: string;
  summary: string;
  blocks: import('./markdown').Block[];
};

export type Doc = {
  slug: string;
  category: CategoryDocs;
  /** Urutan tampil di sidebar, dalam kategori yang sama; bukan tanggal. */
  order: number;
  id: DocText;
  en: DocText | null;
};

/** Isi halaman untuk bahasa `lang`; English jatuh balik ke Indonesia bila belum diterjemahkan. */
export function docText(doc: Doc, lang: 'id' | 'en'): DocText {
  if (lang === 'en' && doc.en) {
    return doc.en;
  }
  return doc.id;
}

/** Halaman per kategori, dalam urutan CATEGORIES_DOCS. Tanpa node:fs - aman diimpor komponen klien. */
export function groupDocs(docs: Doc[]): { category: CategoryDocs; items: Doc[] }[] {
  return CATEGORIES_DOCS.map((category) => ({ category, items: docs.filter((doc) => doc.category === category) }));
}
