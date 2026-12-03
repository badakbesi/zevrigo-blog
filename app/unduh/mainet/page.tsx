import type { Metadata } from 'next';
import { ComingSoonBody } from '@/components/unduh';

export const metadata: Metadata = {
  title: 'Unduh aplikasi — Mainnet',
  description: 'Aplikasi Zevrigo untuk jaringan utama (mainnet) belum dirilis.',
};

export default function DownloadMainetPage() {
  return <ComingSoonBody network="mainet" />;
}
