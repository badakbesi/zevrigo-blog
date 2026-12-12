'use client';

/** Sidebar dan badan halaman dokumentasi (Q220; dikelompokkan per jaringan sejak 12 Des 2026: Umum, Regtest,
 * Testnet, Dokumentasi Teknis), ditata seperti dokumentasi developer (Laravel/Next.js docs) - bukan linear seperti artikel blog.
 * Nama halaman di sidebar mengikuti bahasa aktif (fallback ke Indonesia bila English belum ada, sama seperti
 * artikel). Repo sumber: https://github.com/badakbesi/zevrigo-blog/tree/main/docs. */

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft, ArrowRight, Menu, X } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { docText, groupDocs, type CategoryDocs, type Doc } from '@/lib/docsMeta';
import { Markdown } from '@/components/markdown';
import { useSite } from '@/components/providers';

const BORDER = 'border-[#E4E4E7] dark:border-[#27272A]';
const MUTED = 'text-[#52525B] dark:text-[#A1A1AA]';

function categoryLabel(category: CategoryDocs, t: ReturnType<typeof useSite>['t']): string {
  return t.docs.category[category];
}

function SidebarLinks({ docs, onNavigate }: { docs: Doc[]; onNavigate?: () => void }) {
  const { lang, t } = useSite();
  const pathname = usePathname();
  return (
    <nav aria-label={t.header.navDokumentasi} className="space-y-6">
      {groupDocs(docs).map(({ category, items }) =>
        items.length === 0 ? null : (
          <div key={category}>
            <div className="px-2 text-xs font-semibold uppercase tracking-wide text-[#0F766E] dark:text-[#2DD4BF]">
              {categoryLabel(category, t)}
            </div>
            <ul className="mt-2 space-y-0.5">
              {items.map((doc) => {
                const href = `/docs/${doc.slug}/`;
                const active = pathname === href;
                return (
                  <li key={doc.slug}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      className={`block px-2 py-1.5 text-sm transition-colors ${
                        active
                          ? 'font-semibold text-[#0F766E] dark:text-[#2DD4BF] bg-[#0F766E]/8 dark:bg-[#2DD4BF]/10'
                          : `${MUTED} hover:text-[#0F766E] dark:hover:text-[#2DD4BF]`
                      }`}
                    >
                      {docText(doc, lang).title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )
      )}
    </nav>
  );
}

/** Tata letak dua kolom: sidebar (tetap di layar lebar, menu lipat di HP) + konten. */
export function DocsShell({ docs, children }: { docs: Doc[]; children: ReactNode }) {
  const { t } = useSite();
  const [open, setOpen] = useState(false);
  return (
    <div className="pt-8 md:pt-10 grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 lg:gap-12">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`lg:hidden inline-flex items-center gap-2 border ${BORDER} px-3 py-2 text-sm ${MUTED}`}
      >
        <Menu className="h-4 w-4" aria-hidden="true" />
        {t.docs.openSidebar}
      </button>
      {open && (
        <div className="lg:hidden fixed inset-0 z-50 bg-black/40" onClick={() => setOpen(false)}>
          <div
            className="h-full w-72 max-w-[85vw] overflow-y-auto bg-[#FAF9F6] dark:bg-[#09090B] p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" onClick={() => setOpen(false)} className={`mb-4 inline-flex items-center gap-2 text-sm ${MUTED}`}>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <SidebarLinks docs={docs} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
      <aside className="hidden lg:block">
        <div className="sticky top-8">
          <SidebarLinks docs={docs} />
        </div>
      </aside>
      <div className="min-w-0 pb-16">{children}</div>
    </div>
  );
}

/** Badan satu halaman dokumentasi: judul, ringkasan, isi, dan navigasi sebelumnya/berikutnya. */
export function DocBody({ doc, docs }: { doc: Doc; docs: Doc[] }) {
  const { lang, t } = useSite();
  const text = docText(doc, lang);
  const flat = groupDocs(docs).flatMap((group) => group.items);
  const index = flat.findIndex((item) => item.slug === doc.slug);
  const prev = index > 0 ? flat[index - 1] : null;
  const next = index >= 0 && index < flat.length - 1 ? flat[index + 1] : null;
  return (
    <article>
      <div className={`text-xs ${MUTED}`}>{categoryLabel(doc.category, t)}</div>
      <h1 className="mt-2 font-serif text-3xl md:text-[40px] font-semibold leading-tight tracking-tight">{text.title}</h1>
      <p className={`mt-4 text-lg leading-relaxed ${MUTED}`}>{text.summary}</p>
      <div className="mt-8">
        <Markdown blocks={text.blocks} />
      </div>
      <div className={`mt-14 pt-6 border-t ${BORDER} flex flex-wrap items-center justify-between gap-4`}>
        {prev ? (
          <Link
            href={`/docs/${prev.slug}/`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline underline-offset-4"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {docText(prev, lang).title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/docs/${next.slug}/`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline underline-offset-4 text-right"
          >
            {docText(next, lang).title}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}

/** Halaman indeks /docs/: semua bagian berurutan (Umum, Regtest, Testnet, Teknis) dengan keterangan dan daftar
 * halamannya; bagian tanpa halaman (testnet sebelum dibuka) ditandai Segera. */
export function DocsIndexBody({ docs }: { docs: Doc[] }) {
  const { lang, t } = useSite();
  return (
    <div>
      <h1 className="font-serif text-3xl md:text-[40px] font-semibold leading-tight tracking-tight">{t.docs.indexTitle}</h1>
      <p className={`mt-4 text-lg leading-relaxed ${MUTED}`}>{t.docs.indexIntro}</p>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {groupDocs(docs).map(({ category, items }) => (
          <section key={category} className={`border ${BORDER} p-5`}>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-[#0F766E] dark:text-[#2DD4BF]">
              {categoryLabel(category, t)}
            </h2>
            <p className={`mt-2 text-sm leading-relaxed ${MUTED}`}>{t.docs.categoryDesc[category]}</p>
            {items.length === 0 ? (
              <p className={`mt-4 text-sm italic ${MUTED}`}>{t.docs.comingSoon}</p>
            ) : (
              <ol className="mt-4 space-y-1.5 text-sm list-decimal list-inside">
                {items.map((doc) => (
                  <li key={doc.slug}>
                    <Link
                      href={`/docs/${doc.slug}/`}
                      className="font-medium hover:text-[#0F766E] dark:hover:text-[#2DD4BF] hover:underline underline-offset-4"
                    >
                      {docText(doc, lang).title}
                    </Link>
                  </li>
                ))}
              </ol>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
