import React from 'react';
import type { Metadata } from 'next';
import './globals.css';
import { BackToTop } from '@/components/back-to-top';
import { SiteProviders } from '@/components/providers';
import { SiteFooter, SiteHeader } from '@/components/site';
import { LANG_STORAGE_KEY, THEME_STORAGE_KEY } from '@/lib/i18n';

export const metadata: Metadata = {
  metadataBase: new URL('https://zevrigo.online'),
  title: {
    default: 'Blog Zevrigo (ZVRG)',
    template: '%s · Blog Zevrigo',
  },
  description:
    'Blog resmi Zevrigo (ZVRG): kabar pengembangan per jaringan (regtest, testnet, mainnet), dokumentasi, protokol Proof-of-Work, dan tokenomik.',
  referrer: 'no-referrer',
  openGraph: {
    siteName: 'Blog Zevrigo',
    locale: 'id_ID',
    type: 'website',
  },
};

// Dijalankan sebelum cat pertama (tidak lewat React) agar tema tersimpan tidak berkedip terang lalu gelap (Q218).
// Tanpa pelacakan: hanya membaca localStorage milik situs ini sendiri, tanpa jaringan, tanpa pihak ketiga.
const ANTI_KEDIP_TEMA = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)});if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}if(t==='dark'){document.documentElement.classList.add('dark');}var l=localStorage.getItem(${JSON.stringify(
  LANG_STORAGE_KEY,
)});if(l==='id'||l==='en'){document.documentElement.lang=l;}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: ANTI_KEDIP_TEMA }} />
      </head>
      <body className="min-h-screen bg-[#FAF9F6] dark:bg-[#09090B] text-[#18181B] dark:text-[#F4F4F5] antialiased selection:bg-[#0F766E]/15 selection:text-[#0F766E] dark:selection:bg-[#2DD4BF]/20 dark:selection:text-[#2DD4BF]">
        <SiteProviders>
          <SiteHeader />
          <main className="mx-auto max-w-6xl px-5 md:px-8">{children}</main>
          <SiteFooter />
          <BackToTop />
        </SiteProviders>
      </body>
    </html>
  );
}
