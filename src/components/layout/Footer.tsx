'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Github, Linkedin } from 'lucide-react';
import { HandDrawnButtonRays, HandDrawnSectionUnderline, HandDrawnStar } from '../ui/HandDrawn';
import { api, initialSettings } from '../../lib/supabase';
import { SiteSettings } from '../../types';
import { localizeSettings, useLanguage } from '@/lib/i18n';

export const Footer: React.FC = () => {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const { lang, isEn } = useLanguage();

  useEffect(() => {
    api.getSettings().then(setSettings).catch(() => {});
  }, []);

  const localized = settings ? localizeSettings(settings, lang) : null;
  const whatsappClean = (settings?.whatsapp_number || initialSettings.whatsapp_number).replace(/[^0-9]/g, '');
  const githubUrl = settings?.github_url || initialSettings.github_url;
  const linkedinUrl = settings?.linkedin_url || initialSettings.linkedin_url;
  const bio =
    localized?.footer_bio ||
    (isEn
      ? 'Independent developer from Egypt working with clients in Egypt, the Gulf, and worldwide — focused on websites that bring real results, not just looks.'
      : 'مطوّر مستقل من مصر، بشتغل مع عملاء في مصر والخليج وكل الدول، وبيهمني موقع يجيب نتيجة مش بس شكل.');

  return (
    <footer className="w-full mt-12">
      {/* Pale Blue "About Me" Band */}
      <div className="bg-[#DCEEF4]/85 border-t border-[#D8E0E3]/60 py-12 px-5 sm:px-8 lg:px-12 relative overflow-hidden">
        <div className="max-w-6xl mx-auto text-center relative">
          {/* Subtle hand-drawn star */}
          <div className="absolute -top-2 end-4 sm:end-12 text-[#4AB8D5]/75">
            <HandDrawnStar className="w-7 h-7 -rotate-12" />
          </div>

          <div className="inline-flex flex-col items-center mb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#173B5D]">
              {isEn ? 'About Me' : 'عنّي'}
            </h2>
            <HandDrawnSectionUnderline className="w-20 h-2 text-[#4AB8D5] -mt-0.5" />
          </div>

          <p className="text-[#173B5D]/85 text-sm sm:text-base leading-relaxed max-w-lg mx-auto">
            {bio}
          </p>

          <nav className="flex flex-wrap items-center justify-center gap-5 mt-5 text-xs sm:text-sm font-medium text-[#687785]">
            <Link href={`/${lang}`} className="hover:text-[#173B5D] transition-colors">
              {isEn ? 'Home' : 'الرئيسية'}
            </Link>
            <span aria-hidden="true">·</span>
            <Link href={`/${lang}/work`} className="hover:text-[#173B5D] transition-colors">
              {isEn ? 'Work' : 'شغلي'}
            </Link>
            <span aria-hidden="true">·</span>
            <Link href={`/${lang}/services`} className="hover:text-[#173B5D] transition-colors">
              {isEn ? 'Services' : 'خدماتي'}
            </Link>
            <span aria-hidden="true">·</span>
            <Link href={`/${lang}/contact`} className="hover:text-[#173B5D] transition-colors">
              {isEn ? 'Contact' : 'تواصل'}
            </Link>
          </nav>

          {/* Social Profiles: GitHub & LinkedIn */}
          <div className="flex items-center justify-center gap-3 mt-6">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 hover:bg-white text-[#173B5D] border border-[#D8E0E3] hover:border-[#35B5DC] text-xs sm:text-sm font-bold transition-all shadow-2xs hover:scale-105"
                aria-label="حساب GitHub"
              >
                <Github size={16} className="text-[#173B5D]" />
                <span>GitHub</span>
              </a>
            )}
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 hover:bg-white text-[#173B5D] border border-[#D8E0E3] hover:border-[#35B5DC] text-xs sm:text-sm font-bold transition-all shadow-2xs hover:scale-105"
                aria-label="حساب LinkedIn"
              >
                <Linkedin size={16} className="text-[#0A66C2]" />
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Dark Navy CTA & Copyright Band */}
      <div className="bg-[#173B5D] text-white py-12 px-5 sm:px-8 lg:px-12 text-center">
        <div className="max-w-6xl mx-auto flex flex-col items-center space-y-5">
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            {isEn ? 'Got an idea? Tell me about it' : 'عندك فكرة ؟ احكيلي عنها'}
          </h3>

          <div className="flex items-center justify-center gap-3">
            <HandDrawnButtonRays side="right" className="w-5 h-6 text-[#4AB8D5]" />
            <a
              href={`https://wa.me/${whatsappClean}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-2.5 rounded-full bg-[#35B5DC] hover:bg-[#4AB8D5] text-white font-bold text-sm sm:text-base transition-colors shadow-sm whitespace-nowrap shrink-0"
            >
              {isEn ? 'Message me on WhatsApp' : 'كلمني واتساب'}
            </a>
            <HandDrawnButtonRays side="left" className="w-5 h-6 text-[#4AB8D5]" />
          </div>

          <div>
            <Link
              href={`/${lang}/contact`}
              className="text-xs sm:text-sm text-white/85 hover:text-[#4AB8D5] underline underline-offset-4 transition-colors"
            >
              {isEn ? 'Or send me an email' : 'أو ابعتلي إيميل'}
            </Link>
          </div>

          <div className="flex items-center justify-center gap-3 pt-2">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/85 hover:text-white transition-colors"
                aria-label="GitHub Profile"
                title="GitHub"
              >
                <Github size={18} />
              </a>
            )}
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white/85 hover:text-white transition-colors"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            )}
          </div>

          <p className="text-xs text-white/65 pt-1">
            © 2026 {localized?.site_name || (isEn ? 'Abdullah Helmy' : 'عبدالله حلمي')}
          </p>
        </div>
      </div>
    </footer>
  );
};
