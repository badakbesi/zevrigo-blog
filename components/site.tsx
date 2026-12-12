'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronDown, Globe, Moon, Sun } from 'lucide-react';
import { JARINGAN } from '@/lib/jaringan';
import { NETWORKS, formatDate, postText, type Network, type Post } from '@/lib/postMeta';
import { useSite } from './providers';

export const REPO_URL = 'https://github.com/badakbesi/zevrigo';

const MUTED = 'text-[#52525B] dark:text-[#A1A1AA]';
const BORDER = 'border-[#E4E4E7] dark:border-[#27272A]';

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      rel="noopener noreferrer"
      className="hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors whitespace-nowrap"
    >
      {children}
    </a>
  );
}

/** Label singkat satu jaringan dalam bahasa aktif, untuk dropdown Unduh di kepala situs. */
function networkLabel(key: (typeof JARINGAN)[number]['key'], t: ReturnType<typeof useSite>['t']) {
  if (key === 'regtest') return t.network.regtestLabel;
  if (key === 'testnet') return t.network.testnetLabel;
  return t.network.mainetLabel;
}

/** Dropdown "Unduh" di kepala situs: pilih jaringan (Regtest / Testnet / Mainnet) lalu buka halaman unduhnya. */
function DownloadMenu() {
  const { t } = useSite();
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    function onDocClick(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t.network.dropdownLabel}
        className="inline-flex items-center gap-1 hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer"
      >
        {t.header.navUnduh}
        <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <div
          role="menu"
          className={`absolute left-0 top-full mt-2 min-w-[220px] border ${BORDER} bg-[#FAF9F6] dark:bg-[#09090B] shadow-lg z-20 py-1.5`}
        >
          {JARINGAN.map((n) => (
            <Link
              key={n.key}
              href={n.href}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 hover:bg-[#F4F3EE] dark:hover:bg-[#121215] transition-colors"
            >
              <span className="block text-sm font-medium text-[#18181B] dark:text-[#F4F4F5]">{networkLabel(n.key, t)}</span>
              <span className={`block text-xs ${MUTED}`}>{n.status === 'tersedia' ? t.unduh.tersedia : t.unduh.segera}</span>
            </Link>
          ))}
          <div className={`border-t ${BORDER} mt-1.5 pt-1.5`}>
            <Link
              href="/unduh/"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="block px-4 py-2 text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline"
            >
              {t.network.overviewLink}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export function SiteHeader() {
  const { lang, toggleLang, theme, toggleTheme, t } = useSite();
  return (
    <header className={`border-b ${BORDER} bg-[#FAF9F6] dark:bg-[#09090B]`}>
      <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 md:px-8 py-4">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-serif text-xl font-semibold tracking-tight text-[#18181B] dark:text-[#F4F4F5]">
            Zevrigo
          </span>
          <span className="font-mono text-xs text-[#0F766E] dark:text-[#2DD4BF]">Blog</span>
        </Link>
        <nav aria-label={t.header.navLabel} className={`flex flex-wrap items-center gap-x-6 gap-y-2 text-sm ${MUTED}`}>
          <Link href="/" className="hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors">
            {t.header.navArtikel}
          </Link>
          <DownloadMenu />
          <Link href="/docs/" className="hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors">
            {t.header.navDokumentasi}
          </Link>
          <ExternalLink href={REPO_URL}>{t.header.navGithub}</ExternalLink>
          <button
            type="button"
            onClick={toggleLang}
            aria-label={`${t.header.toggleLang} (${lang === 'id' ? 'Indonesia' : 'English'})`}
            title={t.header.toggleLang}
            className="inline-flex items-center gap-1 hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer font-mono text-xs uppercase"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            {lang}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`${t.header.toggleTheme} (${theme === 'dark' ? 'gelap' : 'terang'})`}
            title={t.header.toggleTheme}
            className="inline-flex items-center hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { t } = useSite();
  return (
    <footer className={`mt-20 border-t ${BORDER}`}>
      <div className={`mx-auto max-w-6xl grid gap-6 md:grid-cols-2 px-5 md:px-8 py-10 text-xs leading-relaxed ${MUTED}`}>
        <div className="space-y-2">
          <div className="font-serif text-base font-semibold text-[#18181B] dark:text-[#F4F4F5]">{t.footer.brand}</div>
          <p>{t.footer.about}</p>
        </div>
        <div className="space-y-2 md:text-right">
          <p>{t.footer.noTrack}</p>
          <p className="space-x-4">
            <Link href="/unduh/" className="hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors">
              {t.footer.downloadWallet}
            </Link>
            <ExternalLink href={REPO_URL}>{t.footer.sourceCode}</ExternalLink>
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Warna label jaringan: sama dengan warna merek per jaringan (testnet merah, mainnet emas; merek/README.md). */
const NETWORK_CLASS: Record<Network, string> = {
  umum: 'border-[#A1A1AA] text-[#52525B] dark:border-[#52525B] dark:text-[#A1A1AA]',
  regtest: 'border-sky-600 text-sky-700 dark:border-sky-500 dark:text-sky-400',
  testnet: 'border-rose-600 text-rose-700 dark:border-rose-500 dark:text-rose-400',
  mainnet: 'border-amber-600 text-amber-700 dark:border-amber-500 dark:text-amber-400',
};

/** Label kecil jaringan yang dibahas artikel. */
export function NetworkBadge({ network }: { network: Network }) {
  const { t } = useSite();
  return (
    <span className={`border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${NETWORK_CLASS[network]}`}>
      {t.postNetwork[network]}
    </span>
  );
}

/** Baris kecil: jaringan · kategori · tanggal · menit baca (kategori & menit baca mengikuti bahasa aktif). */
export function Kicker({ post }: { post: Post }) {
  const { lang, t } = useSite();
  const text = postText(post, lang);
  return (
    <div className={`flex flex-wrap items-center gap-2 text-xs ${MUTED}`}>
      <NetworkBadge network={post.network} />
      <span className="font-semibold text-[#0F766E] dark:text-[#2DD4BF]">{t.category[post.category]}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden="true">·</span>
      <span>{t.kicker.readingTime(text.readingMinutes)}</span>
    </div>
  );
}

/** Sampul artikel, atau bidang tipografis bila artikel tanpa sampul. */
export function Cover({ post, className = '' }: { post: Post; className?: string }) {
  const { t } = useSite();
  if (post.cover) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={post.cover} alt="" className={`h-full w-full object-cover ${className}`} loading="lazy" decoding="async" />
    );
  }
  return (
    <div
      aria-hidden="true"
      className={`flex h-full w-full items-end bg-[#F4F3EE] dark:bg-[#18181B] p-6 ${className}`}
    >
      <span className="font-serif text-3xl md:text-4xl font-semibold leading-none text-[#0F766E]/25 dark:text-[#2DD4BF]/20">
        {t.category[post.category]}
      </span>
    </div>
  );
}

export function FeaturedPost({ post }: { post: Post }) {
  const { lang, t } = useSite();
  const text = postText(post, lang);
  return (
    <article className={`border ${BORDER} bg-[#FAF9F6] dark:bg-[#121215] overflow-hidden`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between p-6 md:p-10 gap-8">
          <div className="space-y-4">
            <Kicker post={post} />
            <h2 className="font-serif text-2xl md:text-4xl font-semibold leading-tight tracking-tight text-[#18181B] dark:text-[#F4F4F5]">
              <Link
                href={`/artikel/${post.slug}/`}
                className="hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors"
              >
                {text.title}
              </Link>
            </h2>
            <p className={`text-base leading-relaxed max-w-2xl ${MUTED}`}>{text.summary}</p>
          </div>
          <div className={`pt-5 border-t ${BORDER} flex flex-wrap items-center justify-between gap-4 text-xs ${MUTED}`}>
            <span className="font-medium text-[#18181B] dark:text-[#F4F4F5]">{post.author}</span>
            <Link
              href={`/artikel/${post.slug}/`}
              className="inline-flex items-center gap-1.5 font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline underline-offset-4"
            >
              {t.post.readArticle}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className={`lg:col-span-5 aspect-[16/9] lg:aspect-auto border-t lg:border-t-0 lg:border-l ${BORDER}`}>
          <Cover post={post} />
        </div>
      </div>
    </article>
  );
}

export function PostCard({ post }: { post: Post }) {
  const { lang, t } = useSite();
  const text = postText(post, lang);
  return (
    <article className={`flex flex-col justify-between border ${BORDER} bg-[#FAF9F6] dark:bg-[#121215] overflow-hidden`}>
      <div>
        <div className={`aspect-[16/10] border-b ${BORDER}`}>
          <Cover post={post} />
        </div>
        <div className="p-6 space-y-3">
          <Kicker post={post} />
          <h3 className="font-serif text-xl font-semibold leading-snug text-[#18181B] dark:text-[#F4F4F5]">
            <Link
              href={`/artikel/${post.slug}/`}
              className="hover:text-[#0F766E] dark:hover:text-[#2DD4BF] transition-colors"
            >
              {text.title}
            </Link>
          </h3>
          <p className={`text-sm leading-relaxed ${MUTED}`}>{text.summary}</p>
        </div>
      </div>
      <div className={`mx-6 mb-6 pt-4 border-t ${BORDER} flex items-center justify-between gap-2 text-xs ${MUTED}`}>
        <span className="font-medium text-[#18181B] dark:text-[#F4F4F5] truncate">{post.author}</span>
        <Link
          href={`/artikel/${post.slug}/`}
          className="inline-flex items-center gap-1 font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline underline-offset-4 whitespace-nowrap"
        >
          {t.post.read}
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

/** Judul dan ringkasan beranda (bagian hero), diterjemahkan secara reaktif. */
export function HomeHero() {
  const { t } = useSite();
  return (
    <section className="max-w-3xl space-y-4">
      <h1 className="font-serif text-3xl md:text-5xl font-semibold leading-tight tracking-tight">
        {t.home.title}
      </h1>
      <p className="text-base md:text-lg leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
        {t.home.subtitle}
      </p>
    </section>
  );
}

/** Daftar artikel selain yang unggulan (beranda). */
export function PostList({ posts }: { posts: Post[] }) {
  const { t } = useSite();
  return (
    <section aria-label={t.home.otherArticles} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </section>
  );
}

type Filter = 'semua' | Network;
const FILTERS: readonly Filter[] = ['semua', ...NETWORKS];

/** Beranda (susun ulang 12 Des 2026): tombol saring per jaringan, artikel unggulan (hanya di "Semua"), lalu daftar
 * artikel lain. Tanpa saringan: sama dengan tampilan lama (unggulan + daftar). */
export function PostBrowser({ posts }: { posts: Post[] }) {
  const { t } = useSite();
  const [filter, setFilter] = React.useState<Filter>('semua');
  const shown = filter === 'semua' ? posts : posts.filter((post) => post.network === filter);
  const featured = filter === 'semua' ? (shown.find((post) => post.featured) ?? shown[0] ?? null) : null;
  const rest = shown.filter((post) => post !== featured);
  return (
    <div className="space-y-8">
      <div role="group" aria-label={t.home.filterLabel} className="flex flex-wrap gap-2 text-xs">
        {FILTERS.map((key) => {
          const active = filter === key;
          const count = key === 'semua' ? posts.length : posts.filter((post) => post.network === key).length;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(key)}
              className={`border px-3 py-1.5 font-medium transition-colors cursor-pointer ${
                active
                  ? 'border-[#0F766E] bg-[#0F766E] text-white dark:border-[#2DD4BF] dark:bg-[#2DD4BF] dark:text-[#09090B]'
                  : `${BORDER} ${MUTED} hover:text-[#0F766E] dark:hover:text-[#2DD4BF]`
              }`}
            >
              {key === 'semua' ? t.home.filterAll : t.postNetwork[key]} ({count})
            </button>
          );
        })}
      </div>
      {shown.length === 0 && <p className={`text-sm ${MUTED}`}>{t.home.empty}</p>}
      {featured && <FeaturedPost post={featured} />}
      {rest.length > 0 && <PostList posts={rest} />}
    </div>
  );
}
