import React from 'react';
import { DocsShell } from '@/components/docs';
import { loadDocs } from '@/lib/docs';

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const docs = loadDocs();
  return <DocsShell docs={docs}>{children}</DocsShell>;
}
