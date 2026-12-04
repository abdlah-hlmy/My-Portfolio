import Link from 'next/link';
import './globals.css';
import { fontVariables } from '@/lib/fonts';

export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl" className={fontVariables}>
      <body className="font-[family-name:var(--font-tajawal)] antialiased bg-[#F7F6F0] text-[#173B5D]">
        <div className="min-h-screen paper-bg flex flex-col items-center justify-center px-5 text-center space-y-5">
          <h1 className="text-5xl font-extrabold text-[#173B5D]">404</h1>
          <p className="text-base sm:text-lg text-[#687785] max-w-md">
            عذراً، الصفحة التي تبحث عنها غير موجودة.
          </p>
          <Link
            href="/ar"
            className="px-6 py-3 rounded-xl bg-[#173B5D] text-white font-bold text-sm hover:bg-[#35B5DC] transition-colors"
          >
            العودة للرئيسية
          </Link>
        </div>
      </body>
    </html>
  );
}
