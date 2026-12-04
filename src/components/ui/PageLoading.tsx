'use client';

import React from 'react';
import { useLocale } from 'next-intl';

export function PageLoading({ project = false }: { project?: boolean }) {
  const locale = useLocale();
  const isEnglish = locale === 'en';

  return (
    <div
      className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-12 min-h-[70vh]"
      dir={isEnglish ? 'ltr' : 'rtl'}
      aria-live="polite"
      aria-busy="true"
    >
      <span className="sr-only">
        {isEnglish ? 'Loading page content and images...' : 'جارٍ تحميل المحتوى والصور...'}
      </span>

      {project ? (
        <div className="space-y-8 animate-pulse">
          <div className="flex items-start justify-between gap-6">
            <div className="space-y-3 flex-1">
              <div className="h-9 w-2/3 rounded-xl bg-[#DDE6E9]" />
              <div className="h-4 w-1/2 rounded-lg bg-[#E8EDEF]" />
            </div>
            <div className="h-12 w-32 rounded-xl bg-[#DDE6E9] shrink-0" />
          </div>
          <div className="aspect-[16/9] w-full rounded-2xl border border-[#D8E0E3] bg-[#E8EDEF]" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-5">
              {[1, 2, 3].map((item) => (
                <div key={item} className="paper-card p-6 space-y-3">
                  <div className="h-6 w-1/3 rounded-lg bg-[#DDE6E9]" />
                  <div className="h-4 w-full rounded-lg bg-[#E8EDEF]" />
                  <div className="h-4 w-5/6 rounded-lg bg-[#E8EDEF]" />
                </div>
              ))}
            </div>
            <div className="paper-card p-6 h-64 rounded-2xl bg-[#E8EDEF]" />
          </div>
        </div>
      ) : (
        <div className="space-y-10 animate-pulse">
          <div className="space-y-3">
            <div className="h-9 w-56 rounded-xl bg-[#DDE6E9]" />
            <div className="h-4 w-72 max-w-full rounded-lg bg-[#E8EDEF]" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="paper-card overflow-hidden">
                <div className="aspect-[16/9] bg-[#E8EDEF]" />
                <div className="p-5 space-y-3">
                  <div className="h-5 w-3/4 rounded-lg bg-[#DDE6E9]" />
                  <div className="h-4 w-full rounded-lg bg-[#E8EDEF]" />
                  <div className="h-4 w-2/3 rounded-lg bg-[#E8EDEF]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
