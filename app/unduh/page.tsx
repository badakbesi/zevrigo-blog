import type { Metadata } from 'next';
import { DownloadOverviewBody } from '@/components/unduh';

export const metadata: Metadata = {
  title: 'Unduh aplikasi',
  description:
    'Pilih jaringan Zevrigo (Regtest, Testnet, atau Mainnet) untuk mengunduh aplikasi wallet, explorer, dan Zevrigo Node.',
};

export default function DownloadPage() {
  return <DownloadOverviewBody />;
}
