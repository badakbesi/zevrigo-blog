import type { Metadata } from 'next';
import { DocsIndexBody } from '@/components/docs';
import { loadDocs } from '@/lib/docs';

export const metadata: Metadata = {
  title: 'Dokumentasi',
  description:
    'Dokumentasi Zevrigo (ZVRG) per jaringan: memulai, panduan regtest dan testnet, serta dokumentasi teknis arsitektur, RPC, dan format data.',
};

export default function DocsIndexPage() {
  return <DocsIndexBody docs={loadDocs()} />;
}
