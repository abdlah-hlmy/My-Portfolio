'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Image as ImageIcon } from 'lucide-react';
import { Project } from '../../types';
import { HandDrawnStar, HandDrawnSectionUnderline, HandDrawnDivider } from '../ui/HandDrawn';
import { localizeProject, useLanguage } from '@/lib/i18n';

interface FeaturedProjectsProps {
  projects: Project[];
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
}

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({
  projects,
  loading = false,
  error = '',
  onRetry,
}) => {
  const { lang, isEn } = useLanguage();
  const [visibleCount, setVisibleCount] = useState(3);
  const featured = projects.filter((p) => p.featured);
  const displayProjects = featured.length > 0 ? featured : projects;
  const visibleProjects = displayProjects.slice(0, visibleCount);
  const DirectionalArrow = isEn ? ArrowRight : ArrowLeft;

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8">
      <HandDrawnDivider className="w-full h-3.5 text-[#4AB8D5]/75 mb-10" />

      {/* Section Header */}
      <div className="flex items-center justify-between mb-9">
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-2.5">
            <HandDrawnStar className="w-6 h-6 text-[#35B5DC]" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#173B5D]">
              {isEn ? 'Selected Work' : 'شغلي'}
            </h2>
          </div>
          <HandDrawnSectionUnderline className="w-25 h-2.5 text-[#4AB8D5] mt-0.5 ms-7" />
        </div>

        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#687785] hover:text-[#173B5D] transition-colors whitespace-nowrap shrink-0"
        >
          <span>{isEn ? 'All Work' : 'كل الأعمال'}</span>
          <DirectionalArrow size={16} />
        </Link>
      </div>

      {/* 3-Column Horizontal Cards Grid tuned for 16:9 desktop screenshots */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <div key={item} className="paper-card overflow-hidden flex flex-col animate-pulse">
              <div className="aspect-[16/9] w-full bg-[#E6ECEF]" />
              <div className="p-5 space-y-3">
                <div className="h-4 w-3/4 bg-[#E6ECEF] rounded" />
                <div className="h-3 w-full bg-[#EEF3F6] rounded" />
                <div className="h-3 w-2/3 bg-[#EEF3F6] rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="paper-card p-6 sm:p-8 text-center space-y-3 border-red-200 bg-red-50/60">
          <p className="text-sm sm:text-base font-bold text-[#173B5D]">
            {isEn ? 'Could not load projects from Supabase' : 'تعذر تحميل المشاريع من Supabase'}
          </p>
          <p className="text-xs sm:text-sm text-red-700 max-w-2xl mx-auto leading-relaxed">{error}</p>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="px-4 py-2 rounded-xl bg-[#173B5D] text-white text-xs font-bold hover:bg-[#35B5DC] transition-colors"
            >
              {isEn ? 'Try Again' : 'إعادة المحاولة'}
            </button>
          )}
        </div>
      ) : displayProjects.length === 0 ? (
        <div className="paper-card p-8 text-center text-sm text-[#687785]">
          {isEn ? 'No projects available right now.' : 'لا توجد مشاريع معروضة حالياً.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((rawProject) => {
            const project = localizeProject(rawProject, lang);
            const metaItems = [
              project.category,
              ...(project.technologies || []).filter((t) => t !== project.category).slice(0, 2),
            ];
            return (
              <Link
                key={project.id}
                href={`/work/${project.slug}`}
                className="paper-card overflow-hidden flex flex-col group text-start hover:border-[#4AB8D5]/75 transition-all"
              >
                {/* Desktop Screen Frame (16:9, zero cropping) */}
                <div className="bg-[#EEF3F6] border-b border-[#D8E0E3]/70">
                  <div className="h-5 px-3 flex items-center gap-1.5 border-b border-[#D8E0E3]/60 bg-[#F4F6F8]/90">
                    <span className="w-2 h-2 rounded-full bg-[#CBD5DC]" />
                    <span className="w-2 h-2 rounded-full bg-[#CBD5DC]" />
                    <span className="w-2 h-2 rounded-full bg-[#CBD5DC]" />
                  </div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F7F6F0]">
                    {project.image_url ? (
                      <Image
                        src={project.image_url}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        referrerPolicy="no-referrer"
                        className="object-contain object-center group-hover:scale-[1.015] transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-[#35B5DC]/10 text-[#35B5DC] p-4">
                        <ImageIcon size={28} />
                        <span className="text-xs font-bold mt-2 text-[#173B5D]">{project.title}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between space-y-3">
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-[#173B5D] group-hover:text-[#35B5DC] transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-[#687785] text-xs sm:text-[13px] leading-relaxed line-clamp-2">
                      {project.short_description}
                    </p>
                  </div>

                  {/* Quiet Unboxed Typographic Metadata */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-2.5 border-t border-[#D8E0E3]/50 text-[11px] font-medium text-[#687785]">
                    {metaItems.map((item, idx) => (
                      <React.Fragment key={idx}>
                        {idx > 0 && <span aria-hidden="true" className="text-[#4AB8D5]">·</span>}
                        <span className={idx === 0 ? 'text-[#173B5D] font-bold' : ''}>{item}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
      {!loading && !error && displayProjects.length > visibleCount && (
        <div className="flex justify-center mt-8">
          <button
            type="button"
            onClick={() => setVisibleCount((count) => count + 3)}
            className="px-6 py-2.5 rounded-xl border border-[#D8E0E3] bg-white/75 text-sm font-bold text-[#173B5D] hover:border-[#35B5DC] hover:text-[#249EC4] transition-colors"
          >
            {isEn ? 'Show More' : 'عرض المزيد'}
          </button>
        </div>
      )}
    </section>
  );
};
