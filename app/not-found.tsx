'use client';

import React from 'react';
import Link from 'next/link';
import { useSite } from '@/components/providers';

export default function NotFound() {
  const { t } = useSite();
  return (
    <div className="py-24 text-center space-y-4">
      <div className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">{t.notFound.code}</div>
      <h1 className="font-serif text-3xl font-semibold">{t.notFound.title}</h1>
      <p className="text-sm text-[#52525B] dark:text-[#A1A1AA]">{t.notFound.body}</p>
      <Link href="/" className="inline-block text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:underline underline-offset-4">
        {t.notFound.back}
      </Link>
    </div>
  );
}
