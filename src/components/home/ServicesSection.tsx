'use client';

import React from 'react';
import { Building2, Megaphone, ShoppingCart, Settings } from 'lucide-react';
import { Service } from '../../types';
import { HandDrawnStar, HandDrawnSectionUnderline, HandDrawnDivider } from '../ui/HandDrawn';
import { localizeService, useLanguage } from '@/lib/i18n';

interface ServicesSectionProps {
  services: Service[];
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
}

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Megaphone,
  ShoppingBag: ShoppingCart,
  Wrench: Settings
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
  loading = false,
  error = '',
  onRetry,
}) => {
  const { lang, isEn } = useLanguage();

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-8">
      <HandDrawnDivider className="w-full h-3.5 text-[#4AB8D5]/75 mb-10" />

      {/* Section Header */}
      <div className="flex flex-col items-start mb-8">
        <div className="flex items-center gap-2.5">
          <HandDrawnStar className="w-6 h-6 text-[#35B5DC]" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#173B5D]">
            {isEn ? 'What I Offer' : 'اللي بقدمه'}
          </h2>
        </div>
        <HandDrawnSectionUnderline className="w-32 h-2.5 text-[#4AB8D5] mt-0.5 ms-7" />
      </div>

      {/* Clean Vertical List Directly on Paper Background */}
      {loading ? (
        <div className="max-w-4xl mx-auto divide-y divide-[#D8E0E3]/80">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="py-5 flex items-center gap-4 animate-pulse">
              <div className="w-7 h-7 rounded-lg bg-[#E6ECEF] shrink-0" />
              <div className="space-y-2 flex-1">
                <div className="h-4 w-48 bg-[#E6ECEF] rounded" />
                <div className="h-3 w-72 max-w-full bg-[#EEF3F6] rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="max-w-4xl mx-auto paper-card p-6 text-center space-y-3 border-red-200 bg-red-50/60">
          <p className="text-sm font-bold text-[#173B5D]">
            {isEn ? 'Could not load services from Supabase' : 'تعذر تحميل الخدمات من Supabase'}
          </p>
          <p className="text-xs sm:text-sm text-red-700 leading-relaxed">{error}</p>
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
      ) : services.length === 0 ? (
        <div className="max-w-4xl mx-auto paper-card p-6 text-center text-sm text-[#687785]">
          {isEn ? 'No services available right now.' : 'لا توجد خدمات معروضة حالياً.'}
        </div>
      ) : (
        <div className="max-w-4xl mx-auto divide-y divide-[#D8E0E3]/80">
          {services.map((rawService, index) => {
            const service = localizeService(rawService, lang);
            const IconComponent = iconMap[service.icon_name] || Building2;
            return (
              <div
                key={service.id || index}
                className="py-4 sm:py-5 flex items-center gap-4 group text-start"
              >
                {/* Blue Outline Icon on the Start */}
                <div className="text-[#35B5DC] shrink-0 group-hover:scale-105 transition-transform">
                  <IconComponent size={26} strokeWidth={1.75} />
                </div>

                {/* Service Title & Subtitle */}
                <div className="space-y-0.5">
                  <h3 className="text-base sm:text-lg font-bold text-[#173B5D]">
                    {service.title}
                  </h3>
                  <p className="text-[#687785] text-xs sm:text-sm leading-relaxed">
                    {service.short_description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
