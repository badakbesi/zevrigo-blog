/**
 * Teks antarmuka situs dua bahasa (Indonesia bawaan, Inggris) dan tema terang/gelap, untuk bagian UI situs (kepala,
 * kaki, pita peringatan demo, beranda, dokumentasi, halaman tidak ditemukan). Halaman download dihapus 12 Des 2026. Isi artikel Markdown di posts/ TIDAK
 * ikut diterjemahkan di sini (keputusan pencipta: UI dulu, artikel menyusul terpisah). Pola sama dengan
 * zevrigo-wallet/src/lib/i18n.ts: kamus id/en berbagi satu tipe Dict (diperiksa TypeScript agar kunci selalu sama).
 */

import type { CategoryDocs } from './docsMeta';
import type { Category, Network } from './postMeta';

export type Lang = 'id' | 'en';
export type Theme = 'light' | 'dark';

export const LANG_STORAGE_KEY = 'zevrigo-blog-lang';
export const THEME_STORAGE_KEY = 'zevrigo-blog-theme';

const id = {
  header: {
    navLabel: 'Navigasi',
    navArtikel: 'Artikel',
    navDokumentasi: 'Dokumentasi',
    navExplorer: 'Explorer',
    navFaucet: 'Faucet',
    navGithub: 'GitHub',
    toggleLang: 'Ganti bahasa',
    toggleTheme: 'Ganti tema',
  },
  demoNotice: {
    label: 'Jaringan demo Regtest.',
    body:
      'Koin ZVRG di jaringan demo tidak memiliki nilai, tidak dijual, dan tidak dikonversi ke mainnet. Rantai demo dapat direset. Belum ada mainnet.',
  },
  footer: {
    brand: 'Zevrigo (ZVRG)',
    about:
      'Blockchain Proof-of-Work dengan model UTXO, ditulis dalam Rust. Kode sumber terbuka di GitHub dengan lisensi MIT atau Apache-2.0.',
    noTrack: 'Tanpa kuki, tanpa analitik, tanpa font atau skrip dari pihak lain.',
    docsLink: 'Dokumentasi',
    explorer: 'Explorer',
    faucetDemo: 'Faucet demo',
    sourceCode: 'Kode sumber',
  },
  category: {
    Pengumuman: 'Pengumuman',
    Panduan: 'Panduan',
    Protokol: 'Protokol',
    Tokenomik: 'Tokenomik',
  } as Record<Category, string>,
  postNetwork: {
    umum: 'Umum',
    regtest: 'Regtest',
    testnet: 'Testnet',
    mainnet: 'Mainnet',
  } as Record<Network, string>,
  kicker: {
    readingTime: (n: number) => `${n} menit baca`,
  },
  post: {
    readArticle: 'Baca artikel',
    read: 'Baca',
  },
  article: {
    trail: 'Jejak',
    by: 'Oleh',
    allArticles: 'Semua artikel',
  },
  docs: {
    category: {
      umum: 'Umum',
      regtest: 'Regtest (jaringan demo)',
      testnet: 'Testnet',
      teknis: 'Dokumentasi Teknis',
    } as Record<CategoryDocs, string>,
    categoryDesc: {
      umum: 'Mulai di sini: apa itu Zevrigo dan bedanya tiga jaringan.',
      regtest: 'Memakai wallet, koin demo, node, dan explorer di jaringan demo regtest.',
      testnet: 'Panduan testnet publik.',
      teknis: 'Arsitektur, tokenomik, format data, RPC, dan membangun dari kode sumber.',
    } as Record<CategoryDocs, string>,
    comingSoon: 'Segera: halaman ditambahkan saat testnet publik dibuka.',
    onThisPage: 'Di halaman ini',
    editOnGithub: 'Sunting di GitHub',
    prevPage: 'Sebelumnya',
    nextPage: 'Berikutnya',
    openSidebar: 'Buka daftar isi',
    indexTitle: 'Dokumentasi Zevrigo',
    indexIntro: 'Dokumentasi dikelompokkan per jaringan. Baru pertama kali? Mulai dari bagian Umum.',
  },
  home: {
    title: 'Catatan pengembangan Zevrigo',
    subtitle:
      'Zevrigo (ZVRG) adalah blockchain Proof-of-Work dengan model UTXO yang ditulis dalam Rust. Di sini kami menulis apa yang sudah berjalan, apa yang sedang diuji, dan angka yang bisa Anda periksa sendiri di chain.',
    otherArticles: 'Artikel lain',
    filterLabel: 'Saring artikel menurut jaringan',
    filterAll: 'Semua',
    empty: 'Belum ada artikel untuk jaringan ini.',
  },
  notFound: {
    code: 'HTTP 404',
    title: 'Halaman tidak ditemukan',
    body: 'Alamat ini tidak ada di blog Zevrigo.',
    back: 'Kembali ke semua artikel',
  },
  ui: {
    backToTop: 'Kembali ke atas',
  },
};

export type Dict = typeof id;

const en: Dict = {
  header: {
    navLabel: 'Navigation',
    navArtikel: 'Articles',
    navDokumentasi: 'Docs',
    navExplorer: 'Explorer',
    navFaucet: 'Faucet',
    navGithub: 'GitHub',
    toggleLang: 'Change language',
    toggleTheme: 'Change theme',
  },
  demoNotice: {
    label: 'Regtest demo network.',
    body: 'ZVRG coins on the demo network have no value, are not sold, and do not convert to mainnet. The demo chain can be reset. There is no mainnet yet.',
  },
  footer: {
    brand: 'Zevrigo (ZVRG)',
    about:
      'A Proof-of-Work blockchain with a UTXO model, written in Rust. Source code is open on GitHub under the MIT or Apache-2.0 license.',
    noTrack: 'No cookies, no analytics, no third-party fonts or scripts.',
    docsLink: 'Docs',
    explorer: 'Explorer',
    faucetDemo: 'Demo faucet',
    sourceCode: 'Source code',
  },
  category: {
    Pengumuman: 'Announcement',
    Panduan: 'Guide',
    Protokol: 'Protocol',
    Tokenomik: 'Tokenomics',
  } as Record<Category, string>,
  postNetwork: {
    umum: 'General',
    regtest: 'Regtest',
    testnet: 'Testnet',
    mainnet: 'Mainnet',
  } as Record<Network, string>,
  kicker: {
    readingTime: (n: number) => (n === 1 ? '1 min read' : `${n} min read`),
  },
  post: {
    readArticle: 'Read article',
    read: 'Read',
  },
  article: {
    trail: 'Trail',
    by: 'By',
    allArticles: 'All articles',
  },
  docs: {
    category: {
      umum: 'General',
      regtest: 'Regtest (demo network)',
      testnet: 'Testnet',
      teknis: 'Technical Documentation',
    } as Record<CategoryDocs, string>,
    categoryDesc: {
      umum: 'Start here: what Zevrigo is and how the three networks differ.',
      regtest: 'Using the wallet, demo coins, a node, and the explorer on the regtest demo network.',
      testnet: 'Guides for the public testnet.',
      teknis: 'Architecture, tokenomics, data formats, RPC, and building from source.',
    } as Record<CategoryDocs, string>,
    comingSoon: 'Coming soon: pages are added when the public testnet opens.',
    onThisPage: 'On this page',
    editOnGithub: 'Edit on GitHub',
    prevPage: 'Previous',
    nextPage: 'Next',
    openSidebar: 'Open table of contents',
    indexTitle: 'Zevrigo Documentation',
    indexIntro: 'The documentation is grouped by network. New here? Start with the General section.',
  },
  home: {
    title: 'Zevrigo development notes',
    subtitle:
      'Zevrigo (ZVRG) is a Proof-of-Work blockchain with a UTXO model, written in Rust. Here we write about what is already working, what is being tested, and numbers you can check yourself on the chain.',
    otherArticles: 'Other articles',
    filterLabel: 'Filter articles by network',
    filterAll: 'All',
    empty: 'No articles for this network yet.',
  },
  notFound: {
    code: 'HTTP 404',
    title: 'Page not found',
    body: 'This address does not exist on the Zevrigo blog.',
    back: 'Back to all articles',
  },
  ui: {
    backToTop: 'Back to top',
  },
};

export const TEXT: Record<Lang, Dict> = { id, en };

/** Bahasa awal: tersimpan di localStorage, lalu bahasa peramban berawalan en, lalu Indonesia. */
export function detectInitialLang(): Lang {
  if (typeof window === 'undefined') {
    return 'id';
  }
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'id' || saved === 'en') {
      return saved;
    }
  } catch {
    // localStorage tidak tersedia (mode privat ketat); lanjut ke deteksi peramban.
  }
  if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('en')) {
    return 'en';
  }
  return 'id';
}

/** Tema awal: tersimpan di localStorage, lalu preferensi sistem, lalu terang. */
export function detectInitialTheme(): Theme {
  if (typeof window === 'undefined') {
    return 'light';
  }
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // localStorage tidak tersedia; lanjut ke deteksi sistem.
  }
  if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

/** Pecah teks berisi `kode` (backtick) menjadi segmen teks biasa dan kode, untuk dirender dengan <code>. */
export function splitInlineCode(text: string): Array<{ code: boolean; text: string }> {
  return text.split('`').map((part, i) => ({ code: i % 2 === 1, text: part }));
}
