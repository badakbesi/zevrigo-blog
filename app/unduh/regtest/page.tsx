import type { Metadata } from 'next';
import { ComingSoonBody } from '@/components/unduh';

export const metadata: Metadata = {
  title: 'Unduh aplikasi — Regtest',
  description: 'Halaman unduh untuk jaringan regtest sedang disusun ulang sejak pemisahan repo per jaringan.',
};

export default function DownloadRegtestPage() {
  return <ComingSoonBody network="regtest" />;
}
