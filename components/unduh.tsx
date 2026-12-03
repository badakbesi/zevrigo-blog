'use client';

/** Isi halaman unduh (Card, PaketCard, Group) diterjemahkan secara reaktif lewat useSite(); metadata halaman tetap di
 * app/unduh/page.tsx (Server Component, metadata tidak boleh di komponen klien). */

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Download } from 'lucide-react';
import { useSite } from './providers';
import { JARINGAN, type Jaringan, type JaringanKey } from '@/lib/jaringan';
import {
  DEMO_RELEASES_URL,
  EXPLORER_RELEASES_URL,
  PAKET_PESERTA,
  SIDIK_SERTIFIKAT_APK,
  UNDUHAN,
  WALLET_RELEASES_URL,
  type PaketPeserta,
  type Unduhan,
} from '@/lib/unduhan';
import { splitInlineCode, type Dict } from '@/lib/i18n';

const MUTED = 'text-[#52525B] dark:text-[#A1A1AA]';
const BORDER = 'border-[#E4E4E7] dark:border-[#27272A]';
const LINK = 'text-[#0F766E] dark:text-[#2DD4BF] underline underline-offset-4 decoration-[#0F766E]/40 dark:decoration-[#2DD4BF]/40';

function Code({ children }: { children: React.ReactNode }) {
  return (
    <pre className="overflow-x-auto bg-[#18181B] dark:bg-[#0D0D10] text-[#FAF9F6] p-4 text-xs md:text-[13px] font-mono leading-relaxed">
      <code>{children}</code>
    </pre>
  );
}

/** Rangkaian teks dan <code> dari sebuah kalimat memakai tanda kode (backtick). */
function InlineCode({ text }: { text: string }) {
  return (
    <>
      {splitInlineCode(text).map((part, i) =>
        part.code ? (
          <code key={i} className="font-mono">
            {part.text}
          </code>
        ) : (
          <React.Fragment key={i}>{part.text}</React.Fragment>
        ),
      )}
    </>
  );
}

/** Label dan ringkasan satu jaringan, dalam bahasa aktif (kunci dict rata, bukan bersarang di bawah `unduh`). */
function networkText(key: JaringanKey, t: Dict) {
  if (key === 'regtest') return { label: t.network.regtestLabel, desc: t.network.regtestDesc };
  if (key === 'testnet') return { label: t.network.testnetLabel, desc: t.network.testnetDesc };
  return { label: t.network.mainetLabel, desc: t.network.mainetDesc };
}

/** Baris tab jaringan (Regtest / Testnet / Mainnet), ditampilkan di atas ketiga halaman `/unduh/<jaringan>/`. */
function NetworkTabs({ active }: { active: JaringanKey }) {
  const { t } = useSite();
  return (
    <nav aria-label={t.network.dropdownLabel} className="flex flex-wrap gap-2">
      {JARINGAN.map((n) => {
        const { label } = networkText(n.key, t);
        const isActive = n.key === active;
        return (
          <Link
            key={n.key}
            href={n.href}
            aria-current={isActive ? 'page' : undefined}
            className={`px-3.5 py-1.5 text-sm font-medium border transition-colors ${
              isActive
                ? 'bg-[#0F766E] dark:bg-[#2DD4BF] text-[#FAF9F6] dark:text-[#09090B] border-transparent'
                : `${BORDER} ${MUTED} hover:text-[#0F766E] dark:hover:text-[#2DD4BF] hover:border-[#0F766E]/40 dark:hover:border-[#2DD4BF]/40`
            }`}
          >
            {label}
          </Link>
        );
      })}
      <Link href="/unduh/" className={`px-3.5 py-1.5 text-sm font-medium ${MUTED} hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors`}>
        {t.network.overviewLink}
      </Link>
    </nav>
  );
}

function Card({ item, t }: { item: Unduhan; t: Dict }) {
  const file = item.berkas;
  return (
    <section className={`border ${BORDER} bg-[#FAF9F6] dark:bg-[#121215] p-6 md:p-8 space-y-5`}>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-serif text-2xl font-semibold">
          {item.platform} <span className={`font-sans text-sm font-normal ${MUTED}`}>versi {item.versi}</span>
        </h3>
        <span
          className={`text-xs font-semibold ${
            item.status === 'tersedia' ? 'text-[#0F766E] dark:text-[#2DD4BF]' : 'text-amber-700 dark:text-amber-400'
          }`}
        >
          {item.status === 'tersedia' ? t.unduh.tersedia : t.unduh.segera}
        </span>
      </div>
      <p className={`text-sm ${MUTED}`}>{item.syarat}</p>
      {file && (
        <div className="space-y-4">
          <a
            href={file.url}
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#0F766E] hover:bg-[#115E59] dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] text-[#FAF9F6] dark:text-[#09090B] px-5 py-3 text-sm font-semibold break-all"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            {t.unduh.unduhTombol(file.nama, file.ukuran)}
          </a>
          <div className="space-y-2 text-sm">
            <div className="font-semibold">{t.unduh.sha256Label}</div>
            <code className="block break-all bg-[#F4F3EE] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] px-3 py-2 font-mono text-xs">
              {file.sha256}
            </code>
          </div>
          <div className="space-y-2 text-sm">
            <div className="font-semibold">
              {item.platform === 'Linux' ? t.unduh.checkLinuxTitle : t.unduh.checkWindowsTitle}
            </div>
            <Code>{item.platform === 'Linux' ? `sha256sum ${file.nama}` : `Get-FileHash .\\${file.nama} -Algorithm SHA256`}</Code>
            <p className={MUTED}>
              {t.unduh.checkNote}
              {item.platform === 'Android' && t.unduh.checkAndroidExtra}
            </p>
          </div>
          {item.platform === 'Linux' && (
            <div className="space-y-2 text-sm">
              <div className="font-semibold">{t.unduh.runTitle}</div>
              <Code>{`chmod +x ${file.nama}\n./${file.nama}`}</Code>
              <p className={MUTED}>
                <InlineCode text={t.unduh.fuseNote} />
              </p>
            </div>
          )}
          {item.platform === 'Android' && (
            <div className="space-y-2 text-sm">
              <div className="font-semibold">{t.unduh.androidCertTitle}</div>
              <code className="block break-all bg-[#F4F3EE] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] px-3 py-2 font-mono text-xs">
                {SIDIK_SERTIFIKAT_APK}
              </code>
              <p className={MUTED}>{t.unduh.androidCertNote}</p>
            </div>
          )}
          <a href={file.halamanRilis} rel="noopener noreferrer" className={`inline-flex items-center gap-1 text-sm ${LINK}`}>
            {t.unduh.releasePage}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
      <ul className={`list-disc pl-5 space-y-1.5 text-sm leading-relaxed ${MUTED}`}>
        {item.catatan.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </section>
  );
}

function PaketCard({ item, t }: { item: PaketPeserta; t: Dict }) {
  const file = item.berkas;
  return (
    <section className={`border ${BORDER} bg-[#FAF9F6] dark:bg-[#121215] p-6 md:p-8 space-y-5`}>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h3 className="font-serif text-2xl font-semibold">{item.platform}</h3>
        <span
          className={`text-xs font-semibold ${
            item.status === 'tersedia' ? 'text-[#0F766E] dark:text-[#2DD4BF]' : 'text-amber-700 dark:text-amber-400'
          }`}
        >
          {item.status === 'tersedia' ? t.unduh.tersedia : t.unduh.segera}
        </span>
      </div>
      <p className={`text-sm ${MUTED}`}>{item.syarat}</p>
      {file && item.periksa && item.mulai && (
        <div className="space-y-4">
        <a
          href={file.url}
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#0F766E] hover:bg-[#115E59] dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] text-[#FAF9F6] dark:text-[#09090B] px-5 py-3 text-sm font-semibold break-all"
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          {t.unduh.unduhTombol(file.nama, file.ukuran)}
        </a>
        <div className="space-y-2 text-sm">
          <div className="font-semibold">{t.unduh.sha256Label}</div>
          <code className="block break-all bg-[#F4F3EE] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] px-3 py-2 font-mono text-xs">
            {file.sha256}
          </code>
        </div>
        <div className="space-y-2 text-sm">
          <div className="font-semibold">
            {item.platform === 'Linux' ? t.unduh.paketCheckLinuxTitle : t.unduh.paketCheckWindowsTitle}
          </div>
          <Code>{item.periksa}</Code>
          <p className={MUTED}>{t.unduh.paketCheckNote}</p>
        </div>
        <div className="space-y-2 text-sm">
          <div className="font-semibold">{t.unduh.startTitle}</div>
          {item.platform === 'Linux' ? (
            <Code>{item.mulai.join('\n')}</Code>
          ) : (
            <ol className={`list-decimal pl-5 space-y-1 ${MUTED}`}>
              {item.mulai.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
          )}
        </div>
        <a href={file.halamanRilis} rel="noopener noreferrer" className={`inline-flex items-center gap-1 text-sm ${LINK}`}>
          {t.unduh.releasePage}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        </div>
      )}
      <ul className={`list-disc pl-5 space-y-1.5 text-sm leading-relaxed ${MUTED}`}>
        {item.catatan.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </section>
  );
}

function Group({ aplikasi, judul, ringkas }: { aplikasi: Unduhan['aplikasi']; judul: string; ringkas: string }) {
  const { t } = useSite();
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h2 className="font-serif text-2xl md:text-3xl font-semibold">{judul}</h2>
        <p className={`text-sm leading-relaxed ${MUTED}`}>{ringkas}</p>
      </div>
      {UNDUHAN.filter((item) => item.aplikasi === aplikasi).map((item) => (
        <Card key={item.id} item={item} t={t} />
      ))}
    </div>
  );
}

export function DownloadBody({ withTabs = false }: { withTabs?: boolean } = {}) {
  const { t } = useSite();
  return (
    <div className="pt-10 md:pt-14 mx-auto max-w-3xl space-y-10">
      {withTabs && <NetworkTabs active="regtest" />}
      <header className="space-y-4">
        <h1 className="font-serif text-3xl md:text-5xl font-semibold leading-tight tracking-tight">{t.unduh.title}</h1>
        <p className={`text-base md:text-lg leading-relaxed ${MUTED}`}>
          {t.unduh.introPre}
          <a href={WALLET_RELEASES_URL} rel="noopener noreferrer" className={LINK}>
            {t.unduh.introWalletLink}
          </a>
          {t.unduh.introMid1}
          <a href={EXPLORER_RELEASES_URL} rel="noopener noreferrer" className={LINK}>
            {t.unduh.introExplorerLink}
          </a>
          {t.unduh.introMid2}
          <a href={DEMO_RELEASES_URL} rel="noopener noreferrer" className={LINK}>
            {t.unduh.introNodeLink}
          </a>
          {t.unduh.introPost}
        </p>
      </header>
      <Group aplikasi="Wallet" judul={t.unduh.groupWalletTitle} ringkas={t.unduh.groupWalletDesc} />
      <Group aplikasi="Explorer" judul={t.unduh.groupExplorerTitle} ringkas={t.unduh.groupExplorerDesc} />
      <Group aplikasi="Node" judul={t.unduh.groupNodeTitle} ringkas={t.unduh.groupNodeDesc} />
      <div className="space-y-4">
        <div className="space-y-1">
          <h2 className="font-serif text-2xl md:text-3xl font-semibold">{t.unduh.participantTitle}</h2>
          <p className={`text-sm leading-relaxed ${MUTED}`}>{t.unduh.participantDesc}</p>
        </div>
        {PAKET_PESERTA.map((item) => (
          <PaketCard key={item.id} item={item} t={t} />
        ))}
      </div>
      <p className={`text-sm leading-relaxed ${MUTED}`}>
        {t.unduh.firstTimePre}
        <Link href="/artikel/panduan-wallet-dan-faucet/" className={LINK}>
          {t.unduh.firstTimeGuideLink}
        </Link>
        {t.unduh.firstTimeMid}
        <Link href="/artikel/rilis-wallet-dan-explorer/" className={LINK}>
          {t.unduh.firstTimeArticleLink}
        </Link>
        {t.unduh.firstTimePost}
      </p>
    </div>
  );
}

/** Satu kartu jaringan di halaman ringkasan `/unduh/`. */
function NetworkCard({ jaringan, t }: { jaringan: Jaringan; t: Dict }) {
  const { label, desc } = networkText(jaringan.key, t);
  return (
    <Link
      href={jaringan.href}
      className={`group block border ${BORDER} bg-[#FAF9F6] dark:bg-[#121215] p-6 md:p-8 space-y-4 hover:border-[#0F766E]/50 dark:hover:border-[#2DD4BF]/50 transition-colors`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-serif text-2xl font-semibold">{label}</h3>
        <span
          className={`text-xs font-semibold ${
            jaringan.status === 'tersedia' ? 'text-[#0F766E] dark:text-[#2DD4BF]' : 'text-amber-700 dark:text-amber-400'
          }`}
        >
          {jaringan.status === 'tersedia' ? t.unduh.tersedia : t.unduh.segera}
        </span>
      </div>
      <p className={`text-sm leading-relaxed ${MUTED}`}>{desc}</p>
      <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] group-hover:underline underline-offset-4">
        {t.overview.cardCta}
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    </Link>
  );
}

/** Halaman ringkasan `/unduh/`: pilih salah satu dari tiga jaringan. */
export function DownloadOverviewBody() {
  const { t } = useSite();
  return (
    <div className="pt-10 md:pt-14 mx-auto max-w-3xl space-y-10">
      <header className="space-y-4">
        <h1 className="font-serif text-3xl md:text-5xl font-semibold leading-tight tracking-tight">{t.overview.title}</h1>
        <p className={`text-base md:text-lg leading-relaxed ${MUTED}`}>{t.overview.intro}</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {JARINGAN.map((j) => (
          <NetworkCard key={j.key} jaringan={j} t={t} />
        ))}
      </div>
    </div>
  );
}

/** Halaman "segera" / kosong untuk jaringan tanpa daftar unduhan siap tampil (`/unduh/regtest/` sedang disusun ulang, `/unduh/testnet/`, `/unduh/mainet/`). */
export function ComingSoonBody({ network }: { network: JaringanKey }) {
  const { t } = useSite();
  const { label, desc } = networkText(network, t);
  return (
    <div className="pt-10 md:pt-14 mx-auto max-w-3xl space-y-10">
      <NetworkTabs active={network} />
      <header className="space-y-4">
        <h1 className="font-serif text-3xl md:text-5xl font-semibold leading-tight tracking-tight">{label}</h1>
        <p className={`text-base md:text-lg leading-relaxed ${MUTED}`}>{desc}</p>
      </header>
      <section className={`border ${BORDER} bg-[#FAF9F6] dark:bg-[#121215] p-8 md:p-10 space-y-4 text-center`}>
        <p className="text-sm font-semibold text-amber-700 dark:text-amber-400">{t.unduh.segera}</p>
        <p className={`text-base leading-relaxed ${MUTED}`}>{t.comingSoon.body}</p>
        <Link href="/unduh/" className={`inline-flex items-center gap-1 text-sm font-semibold ${LINK}`}>
          {t.comingSoon.back}
        </Link>
      </section>
    </div>
  );
}
