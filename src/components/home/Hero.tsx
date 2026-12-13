'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { FileText, Github, Linkedin } from 'lucide-react';
import {
  HandDrawnAvailabilityBadge,
  HandDrawnWavyUnderline,
  HandDrawnStar,
  HandDrawnCurvedArrow,
  HandDrawnWireframeSketch
} from '../ui/HandDrawn';
import { SiteSettings } from '../../types';
import gsap from 'gsap';
import { localizeSettings, useLanguage } from '@/lib/i18n';

interface HeroProps {
  settings?: SiteSettings;
}

const HEADLINES = {
  ar: {
    line1: 'أنا عبدالله،',
    line2: 'بعمل مواقع للناس اللي عندها',
    line3: 'شغل حقيقي.',
  },
  en: {
    line1: "I'm Abdullah,",
    line2: 'I build websites for people with',
    line3: 'real businesses.',
  },
};

export const Hero: React.FC<HeroProps> = ({ settings }) => {
  const { lang, isEn } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const sketchRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const [typedCount, setTypedCount] = useState<number>(0);
  const [showFloatingCV, setShowFloatingCV] = useState(false);

  const lines = HEADLINES[lang];
  const chars1 = Array.from(lines.line1);
  const chars2 = Array.from(lines.line2);
  const chars3 = Array.from(lines.line3);
  const totalChars = chars1.length + chars2.length + chars3.length;

  const isTypingDone = typedCount >= totalChars;

  // Typewriter effect: restarts cleanly whenever language switches
  useEffect(() => {
    setTypedCount(0);
    let intervalId: number | null = null;
    const startDelay = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setTypedCount((prev) => {
          if (prev >= totalChars) {
            if (intervalId !== null) window.clearInterval(intervalId);
            return totalChars;
          }
          return prev + 1;
        });
      }, isEn ? 34 : 42);
    }, 150);

    return () => {
      window.clearTimeout(startDelay);
      if (intervalId !== null) window.clearInterval(intervalId);
    };
  }, [lang, totalChars, isEn]);

  // GSAP entrance & continuous floating animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-anim',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        }
      );

      if (sketchRef.current) {
        gsap.fromTo(
          sketchRef.current,
          { y: 0, rotation: -0.6 },
          {
            y: -10,
            rotation: 1.1,
            duration: 2.8,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
          }
        );
      }

      if (starRef.current) {
        gsap.to(starRef.current, {
          rotation: 12,
          scale: 1.08,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      }

      if (arrowRef.current) {
        gsap.to(arrowRef.current, {
          y: 5,
          duration: 1.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingCV(window.scrollY > 280);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animate wavy underline draw-in as soon as typing finishes
  useEffect(() => {
    if (!isTypingDone || !underlineRef.current) return;
    const path = underlineRef.current.querySelector('path');
    if (!path || typeof path.getTotalLength !== 'function') return;

    const len = path.getTotalLength();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        path,
        { strokeDasharray: len, strokeDashoffset: len },
        { strokeDashoffset: 0, duration: 0.7, ease: 'power2.out' }
      );
    }, underlineRef);

    return () => ctx.revert();
  }, [isTypingDone, lang]);

  const localized = settings ? localizeSettings(settings, lang) : undefined;
  const whatsappClean = (settings?.whatsapp_number || '+201559189500').replace(/[^0-9]/g, '');
  const githubUrl = settings?.github_url || 'https://github.com/abdlah-hlmy';
  const linkedinUrl = settings?.linkedin_url || 'https://www.linkedin.com/in/abdullah-helmy-640324256';
  const cvUrl = `/${lang}/cv`;

  const visibleLine1 = chars1.slice(0, typedCount).join('');
  const remainingAfter1 = Math.max(0, typedCount - chars1.length);
  const visibleLine2 = chars2.slice(0, remainingAfter1).join('');
  const remainingAfter2 = Math.max(0, remainingAfter1 - chars2.length);
  const visibleLine3 = chars3.slice(0, remainingAfter2).join('');

  const activeLine =
    typedCount < chars1.length ? 1 : typedCount < chars1.length + chars2.length ? 2 : 3;

  return (
    <>
      <section
        ref={heroRef}
        className="relative pt-6 pb-14 px-5 sm:px-8 lg:px-12 max-w-6xl mx-auto z-10"
      >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Primary Column (7 cols): Start-Aligned Hero Content (Right in AR, Left in EN) */}
        <div className="lg:col-span-7 flex flex-col items-start text-start space-y-6 relative">
          {/* Subtle hand-drawn star */}
          <div
            ref={starRef}
            className="hidden sm:block absolute top-6 end-4 text-[#35B5DC] pointer-events-none select-none will-change-transform"
          >
            <HandDrawnStar className="w-7 h-7 -rotate-12" />
          </div>

          {/* Availability Badge with radiating hand-drawn rays */}
          <div className="hero-anim">
            <HandDrawnAvailabilityBadge
              text={
                localized?.availability_badge ||
                (isEn ? 'Available for new projects' : 'متاح لمشاريع جديدة')
              }
            />
          </div>

          {/* Main 3-Line Typewriter Headline */}
          <div className="pt-1 w-full">
            <h1
              aria-label={`${lines.line1} ${lines.line2} ${lines.line3}`}
              className={`font-extrabold text-[#173B5D] min-h-[138px] sm:min-h-[192px] lg:min-h-[214px] ${
                isEn
                  ? 'text-[2rem] sm:text-[2.75rem] lg:text-[3.1rem] leading-[1.22] tracking-tight'
                  : 'text-[2.15rem] sm:text-[3rem] lg:text-[3.35rem] leading-[1.32] tracking-tight'
              }`}
            >
              <span>
                {visibleLine1}
                {activeLine === 1 && !isTypingDone && (
                  <span className="pen-cursor inline-block w-[3px] h-[0.9em] bg-[#35B5DC] align-middle ms-1 rounded-full" />
                )}
              </span>
              {typedCount >= chars1.length && (
                <>
                  <br />
                  <span>
                    {visibleLine2}
                    {activeLine === 2 && !isTypingDone && (
                      <span className="pen-cursor inline-block w-[3px] h-[0.9em] bg-[#35B5DC] align-middle ms-1 rounded-full" />
                    )}
                  </span>
                </>
              )}
              {typedCount >= chars1.length + chars2.length && (
                <>
                  <br />
                  <span className="relative inline-block pb-2">
                    {visibleLine3}
                    {activeLine === 3 && (
                      <span
                        className={`pen-cursor inline-block w-[3px] h-[0.9em] bg-[#35B5DC] align-middle ms-1 rounded-full transition-opacity duration-500 ${
                          isTypingDone ? 'opacity-0' : 'opacity-100'
                        }`}
                      />
                    )}
                    <span
                      ref={underlineRef}
                      className={`absolute -bottom-0.5 start-0 w-full transition-opacity duration-300 ${
                        isTypingDone ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <HandDrawnWavyUnderline className="w-full h-3.5 text-[#35B5DC]" />
                    </span>
                  </span>
                </>
              )}
            </h1>
          </div>

          {/* Subtitle */}
          <p className="hero-anim text-base sm:text-lg text-[#687785] leading-relaxed max-w-xl">
            {localized?.hero_subtitle ||
              (isEn
                ? 'Corporate websites, high-converting landing pages, and simple stores built with modern web tools and AI workflows so I can deliver faster.'
                : 'مواقع تعريفية وصفحات هبوط ومتاجر بسيطة، بأحدث أدوات الويب، وبمساعدة الذكاء الاصطناعي عشان أسلم أسرع.')}
          </p>

          {/* Start-aligned CTAs + Curved Hand-Drawn Dashed Arrow */}
          <div className="hero-anim relative flex flex-wrap items-center gap-6 pt-2">
            <Link
              href={`/${lang}/work`}
              className="inline-flex items-center justify-center px-8 py-3 rounded-xl bg-[#173B5D] text-white font-bold text-[15px] hover:bg-[#23527F] transition-colors shadow-sm whitespace-nowrap shrink-0"
            >
              {isEn ? 'View My Work' : 'شوف شغلي'}
            </Link>

            <Link
              href={cvUrl}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#35B5DC] bg-white/80 text-[#173B5D] font-bold text-[15px] hover:bg-[#35B5DC]/10 transition-colors whitespace-nowrap shrink-0"
            >
              <FileText size={18} aria-hidden="true" />
              <span>{isEn ? 'View CV' : 'عرض الـ CV'}</span>
            </Link>

            <a
              href={`https://wa.me/${whatsappClean}`}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex flex-col items-center text-[#249EC4] hover:text-[#173B5D] font-bold text-[15px] transition-colors whitespace-nowrap shrink-0 pb-1"
            >
              <span>{isEn ? 'Message me on WhatsApp' : 'ابعتلي على واتساب'}</span>
              <HandDrawnWavyUnderline className="w-full h-2.5 text-[#4AB8D5] -mt-0.5" />
            </a>

            {/* Social profiles: GitHub & LinkedIn */}
            <div className="flex items-center gap-2">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/75 border border-[#D8E0E3] hover:border-[#35B5DC] text-[#173B5D] hover:text-[#35B5DC] transition-all hover:scale-105 shadow-2xs"
                  aria-label="حساب GitHub"
                  title="GitHub: abdlah-hlmy"
                >
                  <Github size={18} />
                </a>
              )}
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/75 border border-[#D8E0E3] hover:border-[#35B5DC] text-[#173B5D] hover:text-[#0A66C2] transition-all hover:scale-105 shadow-2xs"
                  aria-label="حساب LinkedIn"
                  title="LinkedIn: abdlah-hlmy"
                >
                  <Linkedin size={18} />
                </a>
              )}
            </div>

            {/* Hand-drawn dashed curved arrow pointing down toward stats */}
            <div
              ref={arrowRef}
              className={`hidden md:block text-[#4AB8D5] pointer-events-none ms-1 ${
                isEn ? 'scale-x-[-1]' : ''
              }`}
            >
              <HandDrawnCurvedArrow className="w-12 h-14" />
            </div>
          </div>

          {/* Clean unboxed typographic identity note */}
          <div className="hero-anim flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#687785] pt-1">
            <span>
              {isEn
                ? 'Design & development for Egypt, the Gulf & global clients'
                : 'تصميم وتطوير لعملاء مصر والخليج وكل الدول'}
            </span>
            <span aria-hidden="true" className="text-[#35B5DC]">·</span>
            <span>{isEn ? '5–7 day delivery' : 'أقل وقت تسليم'}</span>
            <span aria-hidden="true" className="text-[#35B5DC]">·</span>
            <span>{isEn ? 'Ongoing support' : 'متابعة مستمرة'}</span>
          </div>
        </div>

        {/* Secondary Column (5 cols): Hand-Drawn Paper Wireframe Sketch */}
        <div className="lg:col-span-5 hero-anim flex flex-col items-center lg:items-end">
          <div
            ref={sketchRef}
            className="relative w-full max-w-[390px] hero-sketch-float will-change-transform"
          >
            <HandDrawnWireframeSketch className="w-full h-auto drop-shadow-[0_8px_20px_rgba(23,59,93,0.06)]" />
            {/* Handwritten margin caption below the sketch */}
            <div className="flex items-center justify-center gap-2 mt-2 text-xs font-medium text-[#687785]">
              <HandDrawnStar className="w-4 h-4 text-[#35B5DC]" />
              <span>
                {isEn
                  ? 'Initial sketch & layout before building'
                  : 'مسودة أولية لكل فكرة قبل التنفيذ الفعلي'}
              </span>
            </div>
          </div>
        </div>
      </div>

      </section>

      {showFloatingCV && (
        <Link
          href={cvUrl}
          className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] max-w-[94vw] inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-[#173B5D] text-white font-bold text-sm shadow-lg border border-[#4AB8D5]/75 whitespace-nowrap"
        >
          <FileText size={16} aria-hidden="true" />
          <span>{isEn ? 'View CV' : 'عرض الـ CV'}</span>
        </Link>
      )}
    </>
  );
};
