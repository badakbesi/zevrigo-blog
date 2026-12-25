'use client';

/** Tombol "Kembali ke atas" di semua halaman: muncul sesudah halaman digulir, tanpa skrip inline (CSP situs). */
import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useSite } from './providers';

const AMBANG_GULIR = 400;

export function BackToTop() {
  const { t } = useSite();
  const [tampil, setTampil] = useState(false);

  useEffect(() => {
    const perbarui = () => setTampil(window.scrollY > AMBANG_GULIR);
    perbarui();
    window.addEventListener('scroll', perbarui, { passive: true });
    return () => window.removeEventListener('scroll', perbarui);
  }, []);

  if (!tampil) return null;

  return (
    <button
      type="button"
      onClick={() => {
        const kurangiGerak =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: kurangiGerak ? 'auto' : 'smooth' });
      }}
      aria-label={t.ui.backToTop}
      title={t.ui.backToTop}
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-1.5 border border-[#0F766E] bg-[#0F766E] px-3 py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#115E59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] dark:border-[#2DD4BF] dark:bg-[#2DD4BF] dark:text-[#09090B] dark:hover:bg-[#5EEAD4] dark:focus-visible:outline-[#2DD4BF] cursor-pointer"
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">{t.ui.backToTop}</span>
    </button>
  );
}
