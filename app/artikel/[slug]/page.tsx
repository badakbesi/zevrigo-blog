import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleBody } from '@/components/artikel';
import { loadPosts } from '@/lib/posts';

export const dynamicParams = false;

type Params = Promise<{ slug: string }>;

export function generateStaticParams(): { slug: string }[] {
  return loadPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = loadPosts().find((item) => item.slug === slug);
  if (!post) return {};
  return {
    title: post.id.title,
    description: post.id.summary,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.id.title,
      description: post.id.summary,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      ...(post.cover ? { images: [post.cover] } : {}),
    },
  };
}

export default async function ArticlePage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = loadPosts().find((item) => item.slug === slug);
  if (!post) notFound();
  return <ArticleBody post={post} />;
}
