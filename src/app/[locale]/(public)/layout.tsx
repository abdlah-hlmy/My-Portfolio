import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { PaperMarginDetails } from '@/components/ui/PaperDetails';

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen flex flex-col paper-bg selection:bg-[#35B5DC]/20 selection:text-[#173B5D] overflow-x-clip relative">
      <PaperMarginDetails />
      <ScrollToTop />
      <Header />
      <main className="flex-grow relative z-10 pt-20 sm:pt-[84px]">{children}</main>
      <Footer />
    </div>
  );
}
