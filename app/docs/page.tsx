import type { Metadata } from 'next';
import { DocsIndexBody } from '@/components/docs';

export const metadata: Metadata = {
  title: 'Dokumentasi',
  description:
    'Dokumentasi Zevrigo (ZVRG): panduan pengguna untuk memasang dan memakai wallet, node, dan explorer, serta dokumentasi teknis arsitektur, RPC, dan format data.',
};

export default function DocsIndexPage() {
  return <DocsIndexBody />;
}
