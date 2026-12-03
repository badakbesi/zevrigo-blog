import type { Metadata } from 'next';
import { ComingSoonBody } from '@/components/unduh';

export const metadata: Metadata = {
  title: 'Unduh aplikasi — Testnet',
  description: 'Aplikasi Zevrigo untuk jaringan testnet belum dirilis.',
};

export default function DownloadTestnetPage() {
  return <ComingSoonBody network="testnet" />;
}
