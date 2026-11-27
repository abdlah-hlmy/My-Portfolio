'use client';

import React from 'react';
import { HandDrawnStar, HandDrawnSectionUnderline, HandDrawnDivider } from '../ui/HandDrawn';
import { useLanguage } from '@/lib/i18n';

export const WhyWorkWithMe: React.FC = () => {
  const { isEn } = useLanguage();

  const guarantees = isEn
    ? [
        {
          title: 'Fast & sharp on mobile',
          desc: 'Most of your clients browse from their phones, so every page opens fast without clutter or lag.',
        },
        {
          title: 'Tailored to your business, not a generic template',
          desc: 'We craft a clear visual identity that helps customers trust your work from the very first glance.',
        },
        {
          title: 'Ready for Google & ad campaigns',
          desc: 'Clean code, high speed, and clear structure that helps your site rank and convert ad clicks into inquiries.',
        },
        {
          title: 'Easy to update anytime',
          desc: 'A simple dashboard where you can update your projects, services, and contact details whenever you need.',
        },
      ]
    : [
        {
          title: 'سريع ومظبوط على الموبايل',
          desc: 'أغلب عملائك بيدخلوا من الجوال، عشان كده كل صفحة بتتفتح بسرعة ومن غير أي تقطيع أو زحمة.',
        },
        {
          title: 'تصميم يليق بشغلك، مش قالب مكرر',
          desc: 'بنبني شخصية واضحة لمشروعك تخلي العميل يرتاح ويثق في خدماتك من أول نظرة.',
        },
        {
          title: 'جاهز لجوجل والإعلانات',
          desc: 'كود نظيف، سرعة عالية، وترتيب واضح يساعد موقعك يظهر في البحث ويحول زوار الإعلانات لاستفسارات.',
        },
        {
          title: 'تقدر تعدل عليه بسهولة',
          desc: 'لوحة تحكم بسيطة تغير منها مشاريعك، خدماتك، وأرقامك في أي وقت من غير تعقيد.',
        },
      ];

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8 relative z-10">
      <HandDrawnDivider className="w-full h-3.5 text-[#4AB8D5]/75 mb-10" />

      {/* Section Header */}
      <div className="flex flex-col items-start mb-9">
        <div className="flex items-center gap-2.5">
          <HandDrawnStar className="w-6 h-6 text-[#35B5DC]" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#173B5D]">
            {isEn ? 'What You Receive' : 'هتستلم موقع عامل إزاي؟'}
          </h2>
        </div>
        <HandDrawnSectionUnderline className="w-48 h-2.5 text-[#4AB8D5] mt-0.5 ms-7" />
      </div>

      {/* 2x2 Editorial Notes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {guarantees.map((item, idx) => (
          <div
            key={idx}
            className="paper-card p-6 flex items-start gap-4 relative text-start"
          >
            {/* Hand-drawn blue pen checkmark */}
            <div className="shrink-0 mt-1 text-[#35B5DC]" aria-hidden="true">
              <svg className="w-6 h-6" viewBox="0 0 28 28" fill="none">
                <circle
                  cx="14"
                  cy="14"
                  r="11"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeDasharray="62 8"
                />
                <path
                  d="M9 14.5L12.5 18L19.5 10.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-lg font-bold text-[#173B5D]">
                {item.title}
              </h3>
              <p className="text-sm text-[#687785] leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
