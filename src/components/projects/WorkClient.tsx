'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search } from 'lucide-react';
import { api } from '@/lib/supabase';
import { Project } from '@/types';
import { HandDrawnStar, HandDrawnWavyUnderline } from '@/components/ui/HandDrawn';
import { localizeProject, useLanguage } from '@/lib/i18n';

export const WorkClient: React.FC = () => {
  const { lang, isEn } = useLanguage();
  const [rawProjects, setRawProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setErrorMsg('');
        const data = await api.getProjects({ publishedOnly: true });
        setRawProjects(data);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'تعذر تحميل المشاريع');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const localizedProjects = rawProjects.map((p) => localizeProject(p, lang));
  const categories = ['ALL', ...Array.from(new Set(localizedProjects.map((p) => p.category)))];

  const activeCategory = categories.includes(selectedCategory) ? selectedCategory : 'ALL';

  const filtered = localizedProjects.filter((p) => {
    const matchesCat = activeCategory === 'ALL' || p.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.short_description.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-12 min-h-[80vh]">
      {/* Header */}
      <div className="flex flex-col items-start mb-10">
        <div className="flex items-center gap-2.5">
          <HandDrawnStar className="w-6 h-6 text-[#35B5DC]" />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#173B5D]">
            {isEn ? 'Selected Work' : 'معرض الأعمال'}
          </h1>
        </div>
        <div className="w-40 mt-1 ms-7">
          <HandDrawnWavyUnderline className="h-3 text-[#4AB8D5]" />
        </div>
        <p className="text-[#687785] text-base mt-3 max-w-xl text-start">
          {isEn
            ? 'A curated collection of websites and web projects crafted carefully for clients to drive real business results.'
            : 'مجموعة مختارة من المواقع والمشاريع التي تم تنفيذها بعناية فائقة لعملائنا لتحقيق نتائج حقيقية.'}
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
        {/* Categories */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl font-medium text-xs sm:text-sm transition-all whitespace-nowrap shrink-0 ${
                activeCategory === cat
                  ? 'bg-[#173B5D] text-white shadow-xs'
                  : 'bg-white/60 border border-[#D8E0E3] text-[#173B5D] hover:border-[#35B5DC]'
              }`}
            >
              {cat === 'ALL' ? (isEn ? 'All' : 'الكل') : cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search className="absolute start-3.5 top-3 text-[#687785]" size={16} />
          <input
            type="text"
            placeholder={isEn ? 'Search projects...' : 'ابحث عن مشروع...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pe-4 ps-10 py-2 bg-white/60 border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC] transition-colors"
          />
        </div>
      </div>

      {/* Projects Grid */}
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
      ) : errorMsg ? (
        <div className="text-center py-14 paper-card p-8 space-y-2">
          <p className="text-lg font-bold text-[#173B5D]">
            {isEn ? 'Could not load projects' : 'تعذر تحميل المشاريع حالياً'}
          </p>
          <p className="text-[#687785] text-sm">{errorMsg}</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 paper-card p-8">
          <p className="text-lg font-bold text-[#173B5D] mb-2">
            {isEn ? 'No matching projects found' : 'لا توجد مشاريع مطابقة'}
          </p>
          <p className="text-[#687785] text-sm">
            {isEn
              ? 'Try adjusting your search keywords or selected category.'
              : 'جرب تغيير كلمات البحث أو التصنيف المختار.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => {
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
                  <div className="h-5 px-3 flex items-center justify-between border-b border-[#D8E0E3]/60 bg-[#F4F6F8]/90">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#CBD5DC]" />
                      <span className="w-2 h-2 rounded-full bg-[#CBD5DC]" />
                      <span className="w-2 h-2 rounded-full bg-[#CBD5DC]" />
                    </div>
                    {project.duration && (
                      <span className="text-[10px] font-medium text-[#687785]">
                        {project.duration}
                      </span>
                    )}
                  </div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F7F6F0] flex items-center justify-center">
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
                      <span className="text-xs font-bold text-[#173B5D] px-4 text-center">
                        {project.title}
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between space-y-3">
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-[#173B5D] group-hover:text-[#35B5DC] transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-[#687785] text-xs sm:text-[13px] leading-relaxed line-clamp-2">
                      {project.short_description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-2.5 border-t border-[#D8E0E3]/60 text-[11px] font-medium text-[#687785]">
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
    </div>
  );
};
