import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocBody } from '@/components/docs';
import { loadDocs } from '@/lib/docs';

export const dynamicParams = false;

type Params = Promise<{ slug: string }>;

export function generateStaticParams(): { slug: string }[] {
  return loadDocs().map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const doc = loadDocs().find((item) => item.slug === slug);
  if (!doc) return {};
  return { title: doc.id.title, description: doc.id.summary };
}

export default async function DocPage({ params }: { params: Params }) {
  const { slug } = await params;
  const docs = loadDocs();
  const doc = docs.find((item) => item.slug === slug);
  if (!doc) notFound();
  return <DocBody doc={doc} docs={docs} />;
}
