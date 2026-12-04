'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Code2,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Layers,
  Sparkles,
  Maximize2,
  X,
  MessageCircle,
  Clock,
  Briefcase,
  UserCheck
} from 'lucide-react';
import { api, initialSettings } from '@/lib/supabase';
import { Project, SiteSettings } from '@/types';
import { HandDrawnWavyUnderline } from '@/components/ui/HandDrawn';
import { localizeProject, useLanguage } from '@/lib/i18n';
import { PageLoading } from '@/components/ui/PageLoading';

interface ProjectDetailClientProps {
  slug: string;
  initialProject?: Project | null;
}

export const ProjectDetailClient: React.FC<ProjectDetailClientProps> = ({
  slug,
  initialProject = null,
}) => {
  const router = useRouter();
  const { lang, isEn } = useLanguage();
  const [rawProject, setRawProject] = useState<Project | null>(initialProject);
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [loading, setLoading] = useState(!initialProject);
  const [showFloatingActions, setShowFloatingActions] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mainImageLoaded, setMainImageLoaded] = useState(false);
  const [mainImageFailed, setMainImageFailed] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!slug) return;
      try {
        const [projectRes, settingsRes] = await Promise.allSettled([
          api.getProjectBySlug(slug),
          api.getSettings()
        ]);
        if (projectRes.status === 'fulfilled') setRawProject(projectRes.value);
        if (settingsRes.status === 'fulfilled') setSettings(settingsRes.value);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingActions(window.scrollY > 280);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMainImageLoaded(false);
    setMainImageFailed(false);
  }, [slug, rawProject?.image_url]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [lightboxOpen]);

  const BackArrow = isEn ? ArrowLeft : ArrowRight;
  const whatsappClean = (settings?.whatsapp_number || '+201559189500').replace(/[^0-9]/g, '');

  if (loading) {
    return <PageLoading project />;
  }

  if (!rawProject) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h1 className="text-3xl font-bold text-[#173B5D] mb-4">
          {isEn ? 'Project Not Found' : 'المشروع غير موجود'}
        </h1>
        <p className="text-[#687785] mb-8">
          {isEn
            ? "Sorry, we couldn't find the requested project."
            : 'عذراً، لم نتمكن من العثور على المشروع المطلوب.'}
        </p>
        <Link
          href={`/${lang}/work`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#173B5D] text-white font-medium hover:bg-[#35B5DC]"
        >
          <BackArrow size={18} />
          <span>{isEn ? 'Back to Work' : 'العودة لمعرض الأعمال'}</span>
        </Link>
      </div>
    );
  }

  const project = localizeProject(rawProject, lang);
  const hasLiveUrl = Boolean(project.project_url && project.project_url.trim().length > 0);
  const hasGithubUrl = Boolean(project.github_url && project.github_url.trim().length > 0);
  const hasAnyLink = hasLiveUrl || hasGithubUrl;

  const similarProjectMsg = isEn
    ? `Hello Abdullah,\nI saw your "${project.title}" project and would love to discuss building something similar.`
    : `مرحبًا عبدالله، شفت مشروع *${project.title}* وعجبني.\nأفكر أعمل شيء قريب منه، ممكن نحكي عن التفاصيل؟`;
  const similarWhatsappUrl = `https://wa.me/${whatsappClean}?text=${encodeURIComponent(similarProjectMsg)}`;

  const displayDomain = (() => {
    if (!project.project_url) return `${project.slug}.com`;
    try {
      return new URL(project.project_url).hostname.replace(/^www\./, '');
    } catch {
      return project.project_url;
    }
  })();

  return (
    <article className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-12 pb-24 text-start">
      {/* Back button */}
      <button
        onClick={() => router.push(`/${lang}/work`)}
        className="inline-flex items-center gap-2 text-[#687785] hover:text-[#173B5D] font-medium mb-6 sm:mb-8 transition-colors text-sm"
      >
        <BackArrow size={18} />
        <span>{isEn ? 'Back to Work' : 'العودة لمعرض الأعمال'}</span>
      </button>

      {/* Hero Header + Primary Links */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
        <div className="space-y-3 max-w-3xl">
          {/* Unboxed Metadata Row */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#687785]">
            <span className="text-[#35B5DC] font-bold">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Calendar size={13} />
              {new Date(project.created_at).toLocaleDateString(isEn ? 'en-US' : 'ar-EG')}
            </span>
            {project.client_name && (
              <>
                <span aria-hidden="true">·</span>
                <span>{project.client_name}</span>
              </>
            )}
            {project.duration && (
              <>
                <span aria-hidden="true">·</span>
                <span>{project.duration}</span>
              </>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#173B5D] leading-tight text-balance">
            {project.title}
          </h1>

          <div className="w-40">
            <HandDrawnWavyUnderline className="h-3 text-[#4AB8D5]" />
          </div>

          {project.short_description && (
            <p className="text-[#687785] text-base sm:text-lg leading-relaxed pt-1">
              {project.short_description}
            </p>
          )}
        </div>

        {/* Prominent Top Action Buttons (Live Site + Optional GitHub Code) */}
        {hasAnyLink && (
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {hasLiveUrl && (
              <a
                href={project.project_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#173B5D] text-white font-bold text-sm hover:bg-[#35B5DC] transition-colors shadow-xs whitespace-nowrap"
              >
                <ExternalLink size={16} />
                <span>{isEn ? 'Visit Live Website' : 'معاينة الموقع الحي'}</span>
              </a>
            )}
            {hasGithubUrl && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/85 border border-[#D8E0E3] text-[#173B5D] font-bold text-sm hover:border-[#35B5DC] hover:text-[#35B5DC] transition-colors whitespace-nowrap"
              >
                <Code2 size={17} />
                <span>{isEn ? 'Source Code (GitHub)' : 'الكود على GitHub'}</span>
              </a>
            )}
          </div>
        )}
      </div>

      {/* Uncropped Desktop Browser Frame Showcase */}
      <div className="rounded-2xl overflow-hidden border border-[#D8E0E3] bg-[#EEF3F6] shadow-xs mb-10 sm:mb-12">
        <div className="h-9 px-4 flex items-center justify-between border-b border-[#D8E0E3]/80 bg-[#F4F6F8]/95">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5DC]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5DC]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5DC]" />
          </div>
          <span dir="ltr" className="text-[11px] font-medium text-[#687785] truncate max-w-[60%]">
            {displayDomain}
          </span>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#173B5D] hover:text-[#35B5DC] transition-colors"
            aria-label={isEn ? 'Expand screenshot' : 'تكبير الصورة'}
          >
            <Maximize2 size={13} />
            <span className="hidden sm:inline">{isEn ? 'Full View' : 'عرض كامل'}</span>
          </button>
        </div>

        {project.image_url && !mainImageFailed ? (
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="relative block w-full min-h-[220px] sm:min-h-[360px] bg-[#F7F6F0] cursor-zoom-in focus:outline-none"
            aria-label={isEn ? 'Open full screen preview' : 'فتح معاينة كاملة للصورة'}
          >
            {!mainImageLoaded && (
              <div
                className="absolute inset-0 z-10 animate-pulse bg-[#E8EDEF]"
                aria-hidden="true"
              />
            )}
            <Image
              src={project.image_url}
              alt={project.title}
              width={1600}
              height={900}
              sizes="(max-width: 1024px) 100vw, 1200px"
              priority
              referrerPolicy="no-referrer"
              onLoad={() => setMainImageLoaded(true)}
              onError={() => setMainImageFailed(true)}
              className={`relative z-0 w-full h-auto max-h-[680px] object-contain mx-auto block transition-opacity duration-300 ${
                mainImageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </button>
        ) : (
          <div className="w-full py-20 bg-[#F7F6F0] flex items-center justify-center text-sm font-bold text-[#687785]">
            {project.title}
          </div>
        )}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
        {/* Left/Main Narrative Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* About the Project */}
          <section className="paper-card p-6 sm:p-7 space-y-3">
            <h2 className="text-xl font-extrabold text-[#173B5D]">
              {isEn ? 'About the Project' : 'عن المشروع'}
            </h2>
            <p className="text-[#687785] text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {project.description}
            </p>
          </section>

          {/* Key Features Section */}
          {project.features && project.features.length > 0 && (
            <section className="paper-card p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <Sparkles size={20} className="text-[#35B5DC] shrink-0" />
                <h2 className="text-xl font-extrabold text-[#173B5D]">
                  {isEn ? 'Key Features & Highlights' : 'مميزات المشروع'}
                </h2>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {project.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F7F6F0]/80 border border-[#D8E0E3]/60 text-sm text-[#173B5D] leading-relaxed"
                  >
                    <CheckCircle2 size={17} className="text-[#35B5DC] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* How We Built It Section */}
          {project.build_process && (
            <section className="paper-card p-6 sm:p-7 space-y-3">
              <div className="flex items-center gap-2.5">
                <Layers size={20} className="text-[#35B5DC] shrink-0" />
                <h2 className="text-xl font-extrabold text-[#173B5D]">
                  {isEn ? 'How We Built It' : 'كيف بنيناه'}
                </h2>
              </div>
              <p className="text-[#687785] text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {project.build_process}
              </p>
            </section>
          )}

          {/* Challenge & Solution Grid */}
          {(project.problem || project.solution) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {project.problem && (
                <section className="paper-card p-6 space-y-3">
                  <div className="flex items-center gap-2 text-amber-600">
                    <AlertCircle size={19} />
                    <h3 className="text-base sm:text-lg font-bold text-[#173B5D]">
                      {isEn ? 'The Challenge' : 'التحدي'}
                    </h3>
                  </div>
                  <p className="text-[#687785] text-sm leading-relaxed whitespace-pre-line">
                    {project.problem}
                  </p>
                </section>
              )}

              {project.solution && (
                <section className="paper-card p-6 space-y-3">
                  <div className="flex items-center gap-2 text-emerald-600">
                    <CheckCircle2 size={19} />
                    <h3 className="text-base sm:text-lg font-bold text-[#173B5D]">
                      {isEn ? 'Solution & Outcome' : 'الحل والنتيجة'}
                    </h3>
                  </div>
                  <p className="text-[#687785] text-sm leading-relaxed whitespace-pre-line">
                    {project.solution}
                  </p>
                </section>
              )}
            </div>
          )}
        </div>

        {/* Sticky Sidebar Info */}
        <aside className="space-y-6 lg:sticky lg:top-24">
          <div className="paper-card p-5 sm:p-6 space-y-5">
            <h3 className="text-base font-extrabold text-[#173B5D] pb-3 border-b border-[#D8E0E3]/70">
              {isEn ? 'Project Overview' : 'بطاقة المشروع'}
            </h3>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-2.5">
                <Briefcase size={16} className="text-[#35B5DC] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] font-bold text-[#687785]">
                    {isEn ? 'Category' : 'التصنيف'}
                  </span>
                  <span className="font-bold text-[#173B5D]">{project.category}</span>
                </div>
              </div>

              {project.client_name && (
                <div className="flex items-start gap-2.5">
                  <UserCheck size={16} className="text-[#35B5DC] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-bold text-[#687785]">
                      {isEn ? 'Client' : 'العميل'}
                    </span>
                    <span className="font-bold text-[#173B5D]">{project.client_name}</span>
                  </div>
                </div>
              )}

              {project.duration && (
                <div className="flex items-start gap-2.5">
                  <Clock size={16} className="text-[#35B5DC] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-bold text-[#687785]">
                      {isEn ? 'Delivery Time' : 'مدة التنفيذ'}
                    </span>
                    <span className="font-bold text-[#173B5D]">{project.duration}</span>
                  </div>
                </div>
              )}

              {project.role && (
                <div className="flex items-start gap-2.5">
                  <Layers size={16} className="text-[#35B5DC] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] font-bold text-[#687785]">
                      {isEn ? 'Scope & Role' : 'الدور في المشروع'}
                    </span>
                    <span className="font-bold text-[#173B5D]">{project.role}</span>
                  </div>
                </div>
              )}

              {project.technologies && project.technologies.length > 0 && (
                <div className="pt-2 border-t border-[#D8E0E3]/60">
                  <span className="block text-[11px] font-bold text-[#687785] mb-2">
                    {isEn ? 'Tech Stack' : 'التقنيات المستخدمة'}
                  </span>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold text-[#173B5D]">
                    {project.technologies.map((tech, idx) => (
                      <React.Fragment key={idx}>
                        {idx > 0 && <span aria-hidden="true" className="text-[#35B5DC]">·</span>}
                        <span>{tech}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {hasAnyLink && (
              <div className="pt-4 border-t border-[#D8E0E3]/70 space-y-2.5">
                {hasLiveUrl && (
                  <a
                    href={project.project_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#173B5D] text-white font-bold text-sm hover:bg-[#35B5DC] transition-colors shadow-xs"
                  >
                    <ExternalLink size={16} />
                    <span>{isEn ? 'Visit Live Website' : 'زيارة الموقع الحي'}</span>
                  </a>
                )}

                {hasGithubUrl && (
                  <a
                    href={project.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F7F6F0] border border-[#D8E0E3] text-[#173B5D] font-bold text-sm hover:border-[#35B5DC] hover:text-[#35B5DC] transition-colors"
                  >
                    <Code2 size={16} />
                    <span>{isEn ? 'View Code on GitHub' : 'عرض الكود على GitHub'}</span>
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Direct WhatsApp Similar Project Card */}
          <div className="paper-card p-5 bg-[#DCEEF4]/55 border-[#4AB8D5]/40 space-y-3">
            <h4 className="text-sm font-extrabold text-[#173B5D]">
              {isEn ? 'Want a similar website?' : 'حابب موقع بمستوى مشابه؟'}
            </h4>
            <p className="text-xs text-[#687785] leading-relaxed">
              {isEn
                ? 'Tell me about your project on WhatsApp and let’s build something effective for your business.'
                : 'احكيلي عن مشروعك على واتساب وهنجهزلك تصور واضح وخطة تنفيذ سريعة.'}
            </p>
            <a
              href={similarWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#35B5DC] text-white font-bold text-xs sm:text-sm hover:bg-[#173B5D] transition-colors shadow-xs"
            >
              <MessageCircle size={16} />
              <span>{isEn ? 'Discuss on WhatsApp' : 'اطلب مشروع مشابه'}</span>
            </a>
          </div>
        </aside>
      </div>

      {/* Compact Floating Action Dock on Scroll (Matches Paper & Navy Identity) */}
      {hasAnyLink && showFloatingActions && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[94vw]">
          <div className="bg-[#F7F6F0]/95 backdrop-blur-md border border-[#4AB8D5]/75 shadow-lg rounded-full px-2.5 py-1.5 flex items-center gap-2">
            {hasLiveUrl && (
              <a
                href={project.project_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#173B5D] text-white font-bold text-xs sm:text-sm hover:bg-[#35B5DC] transition-colors whitespace-nowrap"
              >
                <ExternalLink size={14} />
                <span>{isEn ? 'Live Site' : 'زيارة الموقع'}</span>
              </a>
            )}
            {hasGithubUrl && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#D8E0E3] text-[#173B5D] font-bold text-xs sm:text-sm hover:border-[#35B5DC] hover:text-[#35B5DC] transition-colors whitespace-nowrap"
              >
                <Code2 size={14} />
                <span>{isEn ? 'GitHub' : 'الكود (GitHub)'}</span>
              </a>
            )}
          </div>
        </div>
      )}

      {/* Fullscreen Image Lightbox (portaled above Header & paper grain) */}
      {lightboxOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir={isEn ? 'ltr' : 'rtl'}
            className="fixed inset-0 z-[9999] bg-black/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="relative max-w-6xl w-full max-h-[92dvh] flex flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex items-center justify-between text-white px-1">
                <span className="text-sm sm:text-base font-bold truncate">{project.title}</span>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors shrink-0"
                  aria-label={isEn ? 'Close preview' : 'إغلاق المعاينة'}
                >
                  <X size={20} />
                </button>
              </div>
              <div className="w-full overflow-auto rounded-xl bg-[#F7F6F0] border border-white/20 shadow-2xl">
                <Image
                  src={project.image_url}
                  alt={project.title}
                  width={1600}
                  height={900}
                  sizes="(max-width: 1280px) 100vw, 1152px"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[82dvh] object-contain mx-auto block"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </article>
  );
};
