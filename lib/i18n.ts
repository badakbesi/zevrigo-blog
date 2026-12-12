/**
 * Teks antarmuka situs dua bahasa (Indonesia bawaan, Inggris) dan tema terang/gelap, untuk bagian UI situs (kepala,
 * kaki, pita peringatan demo, beranda, halaman unduh, halaman tidak ditemukan). Isi artikel Markdown di posts/ TIDAK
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
    navUnduh: 'Unduh',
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
    downloadWallet: 'Unduh wallet',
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
  unduh: {
    title: 'Unduh aplikasi Zevrigo',
    introPre: 'Aplikasi untuk jaringan demo regtest. Berkasnya disimpan di GitHub Releases proyek Zevrigo (',
    introWalletLink: 'wallet',
    introMid1: ' dan ',
    introExplorerLink: 'explorer',
    introMid2: ', ',
    introNodeLink: 'Zevrigo Node dan paket peserta',
    introPost: ') dan dibangun dari kode sumber yang terbuka. Unduh hanya dari halaman ini atau dari GitHub badakbesi.',
    groupWalletTitle: 'Wallet',
    groupWalletDesc:
      'Simpan, terima, dan kirim ZVRG demo. Scan kode QR, pratinjau biaya sebelum password, kirim semua saldo, dan kunci aplikasi.',
    groupExplorerTitle: 'Explorer',
    groupExplorerDesc: 'Lihat blok, transaksi, dan faucet jaringan demo dari aplikasi, tanpa membuka browser.',
    groupNodeTitle: 'Zevrigo Node',
    groupNodeDesc:
      'Ikut menjalankan jaringan demo dengan aplikasi, tanpa terminal: nyalakan node (tersambung sendiri ke seed resmi), lihat status sinkron, lalu tambang satu blok setiap 1, 2, atau 5 menit dengan hadiah ke alamat Zevrigo Wallet Anda. Versi Android memasang dan mengendalikan node di VPS milik Anda, sehingga node tetap berjalan walau HP mati. Koin jaringan demo tidak bernilai.',
    participantTitle: 'Node dan penambang (paket peserta)',
    participantDesc:
      'Ikut menjalankan jaringan demo dari komputer sendiri. Satu arsip berisi node, penambang, dan CLI wallet, dengan skrip awal yang menyalakan node (tersambung sendiri ke seed resmi), membuat wallet bila belum ada, lalu menambang satu blok setiap 2 menit dengan hadiah ke wallet itu. Catat 24 kata wallet di kertas; jangan dibagikan ke siapa pun. Koin jaringan demo tidak bernilai.',
    tersedia: 'Tersedia',
    segera: 'Segera',
    unduhTombol: (nama: string, ukuran: string) => `Unduh ${nama} (${ukuran})`,
    sha256Label: 'Sidik SHA-256',
    checkLinuxTitle: 'Periksa berkas sebelum menjalankan (terminal Linux)',
    checkWindowsTitle: 'Periksa berkas sebelum memasang (PowerShell di komputer)',
    checkNote: 'Angka yang keluar harus sama persis. Kalau berbeda, hapus berkasnya dan jangan dipasang.',
    checkAndroidExtra:
      ' Di HP, pakai aplikasi pemeriksa sidik berkas, atau unduh di komputer dulu lalu salin ke HP.',
    runTitle: 'Jalankan',
    fuseNote:
      'AppImage butuh FUSE 2. Di Ubuntu 22.04 pasang `libfuse2`, di Ubuntu 24.04 ke atas `libfuse2t64` (`sudo apt install` nama paketnya). Tanpa FUSE, jalankan dengan tambahan `--appimage-extract-and-run`.',
    androidCertTitle: 'Sidik sertifikat tanda tangan APK',
    androidCertNote: 'Semua APK Zevrigo resmi ditandatangani sertifikat ini.',
    releasePage: 'Halaman rilis di GitHub',
    paketCheckLinuxTitle: 'Periksa berkas (terminal Linux)',
    paketCheckWindowsTitle: 'Periksa berkas (PowerShell)',
    paketCheckNote: 'Angka yang keluar harus sama persis. Kalau berbeda, hapus berkasnya.',
    startTitle: 'Mulai',
    firstTimePre: 'Baru pertama kali? Ikuti ',
    firstTimeGuideLink: 'panduan memasang wallet',
    firstTimeMid: ', lalu ',
    firstTimeArticleLink: 'mendapatkan koin demo',
    firstTimePost: '.',
  },
  network: {
    dropdownLabel: 'Pilih jaringan',
    overviewLink: 'Semua jaringan',
    regtestLabel: 'Regtest',
    regtestDesc: 'Jaringan demo yang aktif sekarang. Halaman unduhnya sedang disusun ulang sejak pemisahan repo per jaringan.',
    testnetLabel: 'Testnet',
    testnetDesc: 'Belum terbuka untuk publik. Menyusul setelah jaringan regtest.',
    mainetLabel: 'Mainnet',
    mainetDesc: 'Jaringan utama belum ada. Menyusul setelah testnet selesai diuji.',
  },
  overview: {
    title: 'Pilih jaringan Zevrigo',
    intro: 'Zevrigo berjalan di beberapa jaringan terpisah. Pilih salah satu untuk mengunduh aplikasinya.',
    cardCta: 'Buka halaman unduh',
  },
  comingSoon: {
    body: 'Aplikasi untuk jaringan ini belum dirilis. Kembali lagi nanti, atau pantau artikel di blog ini.',
    back: 'Lihat semua jaringan',
  },
};

export type Dict = typeof id;

const en: Dict = {
  header: {
    navLabel: 'Navigation',
    navArtikel: 'Articles',
    navUnduh: 'Download',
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
    downloadWallet: 'Download wallet',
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
  unduh: {
    title: 'Download Zevrigo apps',
    introPre: 'Apps for the regtest demo network. Files are stored in Zevrigo project GitHub Releases (',
    introWalletLink: 'wallet',
    introMid1: ' and ',
    introExplorerLink: 'explorer',
    introMid2: ', ',
    introNodeLink: 'Zevrigo Node and the participant package',
    introPost: ') and built from open source code. Download only from this page or from GitHub badakbesi.',
    groupWalletTitle: 'Wallet',
    groupWalletDesc:
      'Store, receive, and send demo ZVRG. Scan a QR code, preview the fee before the password, send the whole balance, and lock the app.',
    groupExplorerTitle: 'Explorer',
    groupExplorerDesc: 'View blocks, transactions, and the demo faucet from the app, without opening a browser.',
    groupNodeTitle: 'Zevrigo Node',
    groupNodeDesc:
      "Help run the demo network with the app, no terminal needed: start the node (it connects on its own to the official seed), watch the sync status, then mine one block every 1, 2, or 5 minutes with the reward sent to your Zevrigo Wallet address. The Android version installs and controls a node on your own VPS, so the node keeps running even when your phone is off. Demo network coins have no value.",
    participantTitle: 'Node and miner (participant package)',
    participantDesc:
      'Help run the demo network from your own computer. One archive holds the node, the miner, and the wallet CLI, with a starter script that starts the node (it connects on its own to the official seed), creates a wallet if there is none yet, then mines one block every 2 minutes with the reward sent to that wallet. Write down the wallet\u2019s 24 words on paper; do not share them with anyone. Demo network coins have no value.',
    tersedia: 'Available',
    segera: 'Coming soon',
    unduhTombol: (nama: string, ukuran: string) => `Download ${nama} (${ukuran})`,
    sha256Label: 'SHA-256 fingerprint',
    checkLinuxTitle: 'Check the file before running it (Linux terminal)',
    checkWindowsTitle: 'Check the file before installing it (PowerShell on your computer)',
    checkNote: 'The number must match exactly. If it differs, delete the file and do not install it.',
    checkAndroidExtra:
      ' On the phone, use a file-checksum app, or download it on a computer first and copy it to the phone.',
    runTitle: 'Run',
    fuseNote:
      'The AppImage needs FUSE 2. On Ubuntu 22.04 install `libfuse2`, on Ubuntu 24.04 and newer `libfuse2t64` (`sudo apt install` the package name). Without FUSE, run it with `--appimage-extract-and-run` added.',
    androidCertTitle: 'APK signing certificate fingerprint',
    androidCertNote: 'All official Zevrigo APKs are signed with this certificate.',
    releasePage: 'Release page on GitHub',
    paketCheckLinuxTitle: 'Check the file (Linux terminal)',
    paketCheckWindowsTitle: 'Check the file (PowerShell)',
    paketCheckNote: 'The number must match exactly. If it differs, delete the file.',
    startTitle: 'Get started',
    firstTimePre: 'First time here? Follow the ',
    firstTimeGuideLink: 'guide to installing the wallet',
    firstTimeMid: ', then ',
    firstTimeArticleLink: 'get demo coins',
    firstTimePost: '.',
  },
  network: {
    dropdownLabel: 'Choose a network',
    overviewLink: 'All networks',
    regtestLabel: 'Regtest',
    regtestDesc: 'The demo network that is active now. Its download page is being rebuilt after the per-network repo split.',
    testnetLabel: 'Testnet',
    testnetDesc: 'Not open to the public yet. Coming after the regtest network.',
    mainetLabel: 'Mainnet',
    mainetDesc: 'The main network does not exist yet. Coming after testnet finishes testing.',
  },
  overview: {
    title: 'Choose a Zevrigo network',
    intro: 'Zevrigo runs on several separate networks. Pick one to download its app.',
    cardCta: 'Open the download page',
  },
  comingSoon: {
    body: 'The app for this network has not been released yet. Check back later, or follow the articles on this blog.',
    back: 'See all networks',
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
