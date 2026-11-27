'use client';

import React from 'react';
import { HandDrawnStar, HandDrawnSectionUnderline, HandDrawnDivider, HandDrawnLoopArrow } from '../ui/HandDrawn';
import { useLanguage } from '@/lib/i18n';

export const WorkProcess: React.FC = () => {
  const { isEn } = useLanguage();

  const steps = isEn
    ? [
        {
          number: '1',
          title: 'Discuss your idea',
          detail: 'We understand your business, audience, and core goal in a quick call or chat.',
        },
        {
          number: '2',
          title: 'Share an initial concept',
          detail: 'You preview the site structure and visual direction before development begins.',
        },
        {
          number: '3',
          title: 'Fast build & delivery',
          detail: 'Clean, mobile-friendly, high-speed engineering delivered within days.',
        },
        {
          number: '4',
          title: 'Post-launch support',
          detail: 'Ongoing guidance and updates so your website keeps performing at its best.',
        },
      ]
    : [
        {
          number: '1',
          title: 'نتكلم عن فكرتك',
          detail: 'نفهم نشاطك وجمهورك والهدف الأساسي من الموقع في مكالمة سريعة.',
        },
        {
          number: '2',
          title: 'ابعتلك تصميم مبدئي',
          detail: 'تشوف شكل الموقع وهويته على الورق قبل ما نبدأ في البرمجة.',
        },
        {
          number: '3',
          title: 'تنفيذ وتسليم سريع',
          detail: 'برمجة متقنة متوافقة مع الجوال وسرعة عالية خلال أيام.',
        },
        {
          number: '4',
          title: 'متابعة بعد التسليم',
          detail: 'دعم فني وتحديثات مستمرة عشان شغلك يفضل دايماً في أحسن صورة.',
        },
      ];

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8 relative">
      <HandDrawnDivider className="w-full h-3.5 text-[#4AB8D5]/75 mb-10" />

      {/* Section Header */}
      <div className="flex flex-col items-start mb-10">
        <div className="flex items-center gap-2.5">
          <HandDrawnStar className="w-6 h-6 text-[#35B5DC]" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#173B5D]">
            {isEn ? 'How I Work' : 'إزاي بشتغل'}
          </h2>
        </div>
        <HandDrawnSectionUnderline className="w-32 h-2.5 text-[#4AB8D5] mt-0.5 ms-7" />
      </div>

      <div className="max-w-4xl mx-auto relative flex items-center justify-between gap-8">
        {/* Vertical Timeline directly on Paper */}
        <div className="relative space-y-6 before:content-[''] before:absolute before:start-[15px] before:top-4 before:bottom-6 before:border-s-2 before:border-dashed before:border-[#4AB8D5]/65">
          {steps.map((step, idx) => (
            <div key={idx} className="relative flex items-start gap-4 group text-start">
              <div className="relative z-10 w-8 h-8 rounded-full bg-[#35B5DC] text-white flex items-center justify-center font-bold text-sm shadow-xs shrink-0 mt-0.5 group-hover:bg-[#173B5D] transition-colors tabular-nums">
                {step.number}
              </div>
              <div className="space-y-0.5">
                <h3 className="text-base sm:text-lg font-bold text-[#173B5D]">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#687785] leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* End-side Decorative Hand-Drawn Star & Looping Dashed Arrow */}
        <div className="hidden md:flex flex-col items-start pe-6 pointer-events-none select-none shrink-0">
          <HandDrawnStar className="w-7 h-7 text-[#4AB8D5] -ms-2 mb-1" />
          <HandDrawnLoopArrow className={`w-32 h-28 text-[#4AB8D5] ${isEn ? 'scale-x-[-1]' : ''}`} />
        </div>
      </div>
    </section>
  );
};
