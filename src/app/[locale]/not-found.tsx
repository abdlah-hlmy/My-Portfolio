'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/i18n';

export default function LocaleNotFound() {
  const { lang, isEn } = useLanguage();

  return (
    <div className="min-h-screen paper-bg flex flex-col items-center justify-center px-5 text-center space-y-5">
      <h1 className="text-5xl font-extrabold text-[#173B5D]">404</h1>
      <p className="text-base sm:text-lg text-[#687785] max-w-md">
        {isEn
          ? 'Sorry, the page you are looking for could not be found.'
          : 'عذراً، الصفحة التي تبحث عنها غير موجودة.'}
      </p>
      <Link
        href={`/${lang}`}
        className="px-6 py-3 rounded-xl bg-[#173B5D] text-white font-bold text-sm hover:bg-[#35B5DC] transition-colors"
      >
        {isEn ? 'Back to Home' : 'العودة للرئيسية'}
      </Link>
    </div>
  );
}
