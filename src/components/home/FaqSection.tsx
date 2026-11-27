'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { Faq } from '../../types';
import { HandDrawnStar, HandDrawnSectionUnderline, HandDrawnDivider } from '../ui/HandDrawn';
import { localizeFaq, useLanguage } from '@/lib/i18n';

interface FaqSectionProps {
  faqs: Faq[];
}

export const FaqSection: React.FC<FaqSectionProps> = ({ faqs }) => {
  const { lang, isEn } = useLanguage();

  // Default open all items to match the reference image while keeping interactive toggle
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    faqs.forEach((f) => {
      initial[f.id] = true;
    });
    return initial;
  });

  const toggleFaq = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: prev[id] === undefined ? false : !prev[id]
    }));
  };

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8">
      <HandDrawnDivider className="w-full h-3.5 text-[#4AB8D5]/75 mb-10" />

      {/* Section Header */}
      <div className="flex flex-col items-start mb-8">
        <div className="flex items-center gap-2.5">
          <HandDrawnStar className="w-6 h-6 text-[#35B5DC]" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#173B5D]">
            {isEn ? 'Frequently Asked Questions' : 'أسئلة شائعة'}
          </h2>
        </div>
        <HandDrawnSectionUnderline className="w-32 h-2.5 text-[#4AB8D5] mt-0.5 ms-7" />
      </div>

      {/* Stacked Paper FAQ Boxes */}
      <div className="space-y-3.5">
        {faqs.map((rawFaq) => {
          const faq = localizeFaq(rawFaq, lang);
          const isOpen = openIds[faq.id] !== undefined ? openIds[faq.id] : true;
          return (
            <div key={faq.id} className="paper-card overflow-hidden">
              <button
                type="button"
                onClick={() => toggleFaq(faq.id)}
                className="w-full px-5 py-4 text-start flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35B5DC]"
                aria-expanded={isOpen}
              >
                <div className="space-y-0.5 text-start">
                  <div className="text-sm sm:text-base font-bold text-[#173B5D]">
                    {faq.question}
                  </div>
                  {isOpen && (
                    <p className="text-[#687785] text-xs sm:text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  )}
                </div>

                <span className="text-[#35B5DC] shrink-0 p-1">
                  {isOpen ? <Minus size={18} strokeWidth={2} /> : <Plus size={18} strokeWidth={2} />}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
