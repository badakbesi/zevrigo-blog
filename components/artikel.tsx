'use client';

/** Badan halaman artikel: judul, ringkasan, badan, jejak, "Oleh", tautan "Semua artikel" - semua mengikuti bahasa
 * aktif lewat useSite(). Diekstrak dari app/artikel/[slug]/page.tsx agar halaman itu tetap Server Component (perlu
 * untuk generateStaticParams/generateMetadata membaca posts dari node:fs). */

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Markdown } from '@/components/markdown';
import { Cover, Kicker } from '@/components/site';
import { postText, type Post } from '@/lib/postMeta';
import { useSite } from '@/components/providers';

export function ArticleBody({ post }: { post: Post }) {
  const { lang, t } = useSite();
  const text = postText(post, lang);
  return (
    <article className="pt-8 md:pt-12 mx-auto max-w-3xl">
      <nav aria-label={t.article.trail} className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
        <Link href="/" className="hover:text-[#0F766E] dark:hover:text-[#2DD4BF]">
          {t.header.navArtikel}
        </Link>
        <span aria-hidden="true" className="mx-2">
          /
        </span>
        <span>{t.category[post.category]}</span>
      </nav>
      <header className="mt-6 space-y-5">
        <Kicker post={post} />
        <h1 className="font-serif text-3xl md:text-[44px] font-semibold leading-tight tracking-tight">{text.title}</h1>
        <p className="text-lg leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">{text.summary}</p>
        <div className="text-sm">
          {t.article.by} <span className="font-semibold">{post.author}</span>
        </div>
      </header>
      {post.cover && (
        <div className="mt-8 aspect-[16/9] border border-[#E4E4E7] dark:border-[#27272A] overflow-hidden">
          <Cover post={post} />
        </div>
      )}
      <div className="mt-8">
        <Markdown blocks={text.blocks} />
      </div>
      <div className="mt-14 pt-6 border-t border-[#E4E4E7] dark:border-[#27272A]">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline underline-offset-4"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {t.article.allArticles}
        </Link>
      </div>
    </article>
  );
}
