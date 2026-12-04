'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Globe } from 'lucide-react';
import { HandDrawnLogoUnderline } from '../ui/HandDrawn';
import { useLanguage } from '@/lib/i18n';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { lang, toggleLang, isEn } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: isEn ? 'Work' : 'شغلي', path: `/${lang}/work` },
    { name: isEn ? 'Services' : 'خدماتي', path: `/${lang}/services` },
    { name: isEn ? 'Contact' : 'تواصل', path: `/${lang}/contact` },
  ];
  const cleanPathname = pathname?.replace(/^\/(ar|en)(?=\/|$)/, '') || '/';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F7F6F0]/95 backdrop-blur-md py-3.5 border-b border-[#D8E0E3]/90 shadow-[0_3px_14px_rgba(23,59,93,0.05)]'
          : 'bg-transparent py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
        {/* Start: Brand Name + Hand-drawn underline */}
        <Link href={`/${lang}`} className="group inline-flex flex-col items-start whitespace-nowrap shrink-0">
          <span className="text-xl sm:text-2xl font-extrabold text-[#173B5D] group-hover:text-[#35B5DC] transition-colors">
            {isEn ? 'Abdullah Helmy' : 'عبدالله حلمي'}
          </span>
          <HandDrawnLogoUnderline className="w-28 sm:w-32 h-2 text-[#4AB8D5] -mt-0.5" />
        </Link>

        {/* End: Navigation Links + Language Switcher */}
        <div className="hidden sm:flex items-center gap-7">
          <nav className="flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive =
                cleanPathname === link.path.replace(/^\/(ar|en)/, '') ||
                (link.path === `/${lang}/work` && cleanPathname.startsWith('/work/'));
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`relative text-[15px] font-medium transition-colors py-1 whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[#173B5D] font-bold' : 'text-[#687785] hover:text-[#173B5D]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 start-0 w-full h-[2px] bg-[#4AB8D5] rounded-full"></span>
                  )}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={toggleLang}
            aria-label={isEn ? 'Switch to Arabic' : 'التحويل إلى الإنجليزية'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D8E0E3] bg-white/65 hover:bg-white hover:border-[#4AB8D5] text-xs font-bold text-[#173B5D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe size={14} className="text-[#35B5DC]" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>
        </div>

        {/* Mobile actions: Language button + Menu toggle */}
        <div className="sm:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={isEn ? 'Switch to Arabic' : 'التحويل إلى الإنجليزية'}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#D8E0E3] bg-white/70 text-xs font-bold text-[#173B5D] whitespace-nowrap shrink-0"
          >
            <Globe size={13} className="text-[#35B5DC]" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-[#173B5D] rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35B5DC]"
            aria-label={isEn ? 'Menu' : 'القائمة'}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Wavy Blue Line on Scroll */}
      <div
        className={`w-full overflow-hidden transition-opacity duration-300 pointer-events-none ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      >
 
      </div>

      {/* Mobile dropdown menu */}
      {isOpen && (
        <div className="sm:hidden absolute top-full left-0 w-full bg-[#F7F6F0]/95 backdrop-blur-md border-b border-[#D8E0E3] shadow-sm py-4 px-6 flex flex-col gap-3">
          <Link
            href={`/${lang}`}
            onClick={() => setIsOpen(false)}
            className={`text-base font-medium py-2 border-b border-[#D8E0E3]/50 ${
              cleanPathname === '/' ? 'text-[#35B5DC] font-bold' : 'text-[#173B5D]'
            }`}
          >
            {isEn ? 'Home' : 'الرئيسية'}
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              onClick={() => setIsOpen(false)}
              className={`text-base font-medium py-2 border-b border-[#D8E0E3]/50 last:border-b-0 ${
                pathname === link.path ? 'text-[#35B5DC] font-bold' : 'text-[#173B5D]'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};
