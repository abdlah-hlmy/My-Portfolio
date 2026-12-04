import type { Metadata } from 'next';
import '../globals.css';
import { fontVariables } from '@/lib/fonts';
import { AdminShell } from './AdminShell';

export const metadata: Metadata = {
  title: 'لوحة التحكم | عبدالله حلمي',
  robots: {
    index: false,
    follow: false,
  },
  icons: {
    icon: '/favicon.png',
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning className={fontVariables}>
      <body className="font-[family-name:var(--font-tajawal)] antialiased bg-[#F7F6F0] text-[#173B5D]">
        <AdminShell>{children}</AdminShell>
      </body>
    </html>
  );
}
