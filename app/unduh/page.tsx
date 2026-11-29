import type { Metadata } from 'next';
import { DownloadBody } from '@/components/unduh';

export const metadata: Metadata = {
  title: 'Unduh aplikasi',
  description:
    'Unduh wallet, aplikasi explorer, aplikasi Zevrigo Node, dan paket node + penambang Zevrigo untuk jaringan demo regtest: Windows, Linux, dan Android dari GitHub Releases, dengan cara memeriksa SHA-256.',
};

export default function DownloadPage() {
  return <DownloadBody />;
}
