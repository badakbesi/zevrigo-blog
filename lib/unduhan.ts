/**
 * Daftar unduhan untuk halaman `/unduh/regtest/` (TSK-M64, keputusan pencipta 15 November 2026): halaman di blog,
 * berkasnya di GitHub Releases proyek. Blog tidak menyajikan berkas besar sendiri.
 *
 * `sha256` disalin dari rilis yang sudah terbit (tabel catatan rilis dan `SHA256SUMS.txt` installer; APK ditandatangani
 * pencipta di PC dan diunggah bersama sidiknya), agar sidik berkas tampil di dua tempat: halaman ini dan halaman rilis.
 * Riwayat rilis lama (wallet 0.3.x, explorer 0.1.1, Zevrigo Node 0.1.0, paket peserta): lihat riwayat git berkas ini.
 *
 * **Keadaan sejak 3 Desember 2026**: proyek dipisah per jaringan 1 Desember 2026 (folder lokal + repo GitHub berakhiran
 * `-regtest`), dan semua data regtest+testnet lama DIHAPUS TOTAL atas instruksi pencipta (online ulang = genesis baru).
 * Repo GitHub lama (`zevrigo-wallet`, `zevrigo-explorer`, dst., tanpa akhiran) SUDAH TIDAK ADA. Repo baru
 * (`zevrigo-wallet-regtest`, `zevrigo-node-desktop-regtest`, `zevrigo-node-vps-remote-regtest`, `zevrigo-regtest`)
 * ada, tapi sampai saat ini **belum punya rilis apa pun** -- ditandai `status: 'segera'` di bawah. Hanya
 * `zevrigo-explorer-regtest` sudah punya rilis nyata (`explorer-app-v0.1.0`, dibangun 3 Desember 2026). Perbarui setiap
 * entri ke `status: 'tersedia'` + `berkas` begitu rilis sungguhan masing-masing aplikasi terbit.
 */

export const WALLET_RELEASES_URL = 'https://github.com/badakbesi/zevrigo-wallet-regtest/releases';
export const EXPLORER_RELEASES_URL = 'https://github.com/badakbesi/zevrigo-explorer-regtest/releases';
/** Paket peserta (node, miner, CLI) dibangun di repo zevrigo-regtest (baru, dibuat ulang 2 Des 2026; rilis lama
 * `peserta-demo-zevrigo` ada di repo LAMA yang sudah dihapus -- repo baru ini belum punya rilis apa pun). */
export const DEMO_RELEASES_URL = 'https://github.com/badakbesi/zevrigo-regtest/releases';
export const NODE_DESKTOP_RELEASES_URL = 'https://github.com/badakbesi/zevrigo-node-desktop-regtest/releases';
export const NODE_VPS_REMOTE_RELEASES_URL = 'https://github.com/badakbesi/zevrigo-node-vps-remote-regtest/releases';

/** Sidik SHA-256 sertifikat kunci rilis APK Zevrigo. Kunci LAMA (sidik `1575be5a...`) hilang tanpa cadangan dan
 * TIDAK VALID lagi; kunci BARU dibuat pencipta 3 Desember 2026 (`zevrigo-regtest-rilis.p12`, SUMBER_RESMI.md repo inti). */
export const SIDIK_SERTIFIKAT_APK = '44dc10a5991293f34f6621f8948430b915cdf2d23241568f9fc61fb68fc94767';

export type Unduhan = {
  id:
    | 'wallet-windows'
    | 'wallet-linux'
    | 'wallet-android'
    | 'explorer-windows'
    | 'explorer-linux'
    | 'explorer-android'
    | 'node-windows'
    | 'node-linux'
    | 'node-android';
  aplikasi: 'Wallet' | 'Explorer' | 'Node';
  platform: 'Windows' | 'Linux' | 'Android';
  syarat: string;
  status: 'tersedia' | 'segera';
  /** Hanya untuk status `tersedia`. */
  versi?: string;
  /** Tag rilis GitHub, misalnya `explorer-app-v0.1.0`. Hanya untuk status `tersedia`. */
  tag?: string;
  /** Halaman Releases repo aplikasi (selalu ada, meski repo belum punya rilis). */
  rilisUrl: string;
  /** Hanya untuk status `tersedia`. */
  berkas?: {
    nama: string;
    url: string;
    halamanRilis: string;
    sha256: string;
    /** Ukuran berkas untuk dibaca, misalnya `3,4 MB` (teks tetap, tanpa hitungan pecahan). */
    ukuran: string;
  };
  catatan: string[];
};

function berkas(rilisUrl: string, tag: string, nama: string, sha256: string, ukuran: string) {
  return {
    nama,
    url: `${rilisUrl}/download/${tag}/${nama}`,
    halamanRilis: `${rilisUrl}/tag/${tag}`,
    sha256,
    ukuran,
  };
}

const EXPLORER_TAG = 'explorer-app-v0.1.0';
const EXPLORER_HOST = 'zevrigo-regtest-explorer.zevrigo.online';

export const UNDUHAN: Unduhan[] = [
  {
    id: 'wallet-windows',
    aplikasi: 'Wallet',
    platform: 'Windows',
    syarat: 'Windows 10 atau 11, 64-bit',
    status: 'segera',
    rilisUrl: WALLET_RELEASES_URL,
    catatan: [
      'Repo zevrigo-wallet-regtest sudah ada, tapi belum ada rilis installer untuk jaringan regtest sejak pemisahan repo 1-2 Desember 2026. Menyusul.',
    ],
  },
  {
    id: 'wallet-linux',
    aplikasi: 'Wallet',
    platform: 'Linux',
    syarat: 'Linux x86_64 dengan glibc 2.35 atau lebih baru, misalnya Ubuntu 22.04 atau Debian 12 ke atas',
    status: 'segera',
    rilisUrl: WALLET_RELEASES_URL,
    catatan: [
      'Repo zevrigo-wallet-regtest sudah ada, tapi belum ada rilis AppImage untuk jaringan regtest sejak pemisahan repo 1-2 Desember 2026. Menyusul.',
    ],
  },
  {
    id: 'wallet-android',
    aplikasi: 'Wallet',
    platform: 'Android',
    syarat: 'Android 7.0 atau lebih baru, HP 64-bit atau 32-bit',
    status: 'segera',
    rilisUrl: WALLET_RELEASES_URL,
    catatan: [
      'Repo zevrigo-wallet-regtest sudah ada, tapi belum ada rilis APK untuk jaringan regtest sejak pemisahan repo 1-2 Desember 2026. Menyusul.',
    ],
  },
  {
    id: 'explorer-windows',
    aplikasi: 'Explorer',
    platform: 'Windows',
    syarat: 'Windows 10 atau 11, 64-bit, dengan internet',
    status: 'tersedia',
    versi: '0.1.0',
    tag: EXPLORER_TAG,
    rilisUrl: EXPLORER_RELEASES_URL,
    berkas: berkas(
      EXPLORER_RELEASES_URL,
      EXPLORER_TAG,
      'zevrigo-explorer-regtest-0.1.0-x64-setup.exe',
      'cb04d08c09c1eb19c51db2d3d398f98dcdd16931c4069f9538498eae30ca2be1',
      '1,9 MB',
    ),
    catatan: [
      `Membuka explorer resmi ${EXPLORER_HOST} di jendela aplikasinya sendiri.`,
      'Installer belum ditandatangani; periksa SHA-256 sebelum memasang.',
    ],
  },
  {
    id: 'explorer-linux',
    aplikasi: 'Explorer',
    platform: 'Linux',
    syarat: 'Linux x86_64 dengan glibc 2.35 atau lebih baru, dengan internet',
    status: 'tersedia',
    versi: '0.1.0',
    tag: EXPLORER_TAG,
    rilisUrl: EXPLORER_RELEASES_URL,
    berkas: berkas(
      EXPLORER_RELEASES_URL,
      EXPLORER_TAG,
      'zevrigo-explorer-regtest-0.1.0-x86_64.AppImage',
      '8e1c2dc0f7a63b41126b585f71deeb574deb2b408132f1d218b2b9579b7b2f7c',
      '81,5 MB',
    ),
    catatan: [
      `Membuka explorer resmi ${EXPLORER_HOST} di jendela aplikasinya sendiri.`,
      'AppImage dijalankan langsung tanpa dipasang. Belum ditandatangani; periksa SHA-256 sebelum menjalankan.',
    ],
  },
  {
    id: 'explorer-android',
    aplikasi: 'Explorer',
    platform: 'Android',
    syarat: 'Android 7.0 atau lebih baru, dengan internet',
    status: 'tersedia',
    versi: '0.1.0',
    tag: EXPLORER_TAG,
    rilisUrl: EXPLORER_RELEASES_URL,
    berkas: berkas(
      EXPLORER_RELEASES_URL,
      EXPLORER_TAG,
      'zevrigo-explorer-regtest-0.1.0-android.apk',
      'b6f66140397d8ccb885ff6bfc409d0b625ea500e87145059f8e2727848a4b989',
      '17,6 MB',
    ),
    catatan: [
      'APK rilis bertanda tangan kunci rilis Zevrigo (kunci baru, 3 Desember 2026).',
      'Tanpa izin kamera; hanya membuka halaman explorer resmi.',
    ],
  },
  {
    id: 'node-windows',
    aplikasi: 'Node',
    platform: 'Windows',
    syarat: 'Windows 10 atau 11, 64-bit, dengan internet',
    status: 'segera',
    rilisUrl: NODE_DESKTOP_RELEASES_URL,
    catatan: [
      'Repo zevrigo-node-desktop-regtest sudah ada, tapi belum ada rilis installer untuk jaringan regtest. Menyusul.',
    ],
  },
  {
    id: 'node-linux',
    aplikasi: 'Node',
    platform: 'Linux',
    syarat: 'Linux x86_64 dengan glibc 2.35 atau lebih baru, misalnya Ubuntu 22.04 atau Debian 12 ke atas',
    status: 'segera',
    rilisUrl: NODE_DESKTOP_RELEASES_URL,
    catatan: [
      'Repo zevrigo-node-desktop-regtest sudah ada, tapi belum ada rilis AppImage untuk jaringan regtest. Menyusul.',
    ],
  },
  {
    id: 'node-android',
    aplikasi: 'Node',
    platform: 'Android',
    syarat: 'Android 7.0 atau lebih baru, HP 64-bit atau 32-bit, ditambah VPS Linux milik Anda',
    status: 'segera',
    rilisUrl: NODE_VPS_REMOTE_RELEASES_URL,
    catatan: [
      'Repo zevrigo-node-vps-remote-regtest sudah ada, tapi belum ada rilis APK untuk jaringan regtest. Menyusul.',
    ],
  },
];

/** Paket peserta jaringan demo: node, penambang, CLI, dan skrip awal dalam satu arsip per sistem. */
export type PaketPeserta = {
  id: 'paket-linux' | 'paket-windows';
  platform: 'Linux' | 'Windows';
  syarat: string;
  status: 'tersedia' | 'segera';
  /** Hanya untuk status `tersedia`. */
  berkas?: {
    nama: string;
    url: string;
    halamanRilis: string;
    sha256: string;
    /** Ukuran berkas untuk dibaca, misalnya `10,8 MB`. */
    ukuran: string;
  };
  /** Perintah periksa SHA-256. Hanya untuk status `tersedia`. */
  periksa?: string;
  /** Langkah mulai, satu baris per langkah. Hanya untuk status `tersedia`. */
  mulai?: string[];
  catatan: string[];
};

export const PAKET_PESERTA: PaketPeserta[] = [
  {
    id: 'paket-linux',
    platform: 'Linux',
    syarat: 'Linux x86_64 dengan glibc 2.35 atau lebih baru, misalnya Ubuntu 22.04 atau Debian 12 ke atas',
    status: 'segera',
    catatan: [
      'Repo zevrigo-regtest (dibuat ulang 2 Desember 2026) sudah ada, tapi belum ada rilis paket peserta untuk jaringan regtest yang baru. Menyusul.',
    ],
  },
  {
    id: 'paket-windows',
    platform: 'Windows',
    syarat: 'Windows 10 atau 11, 64-bit',
    status: 'segera',
    catatan: [
      'Repo zevrigo-regtest (dibuat ulang 2 Desember 2026) sudah ada, tapi belum ada rilis paket peserta untuk jaringan regtest yang baru. Menyusul.',
    ],
  },
];
