'use client';

import React from 'react';
import { Building2, Megaphone, ShoppingBag, Wrench, Clapperboard, LayoutDashboard, CheckCircle2, ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { initialSettings } from '@/lib/supabase';
import { Service, SiteSettings } from '@/types';
import { HandDrawnStar, HandDrawnWavyUnderline } from '@/components/ui/HandDrawn';
import { localizeService, useLanguage } from '@/lib/i18n';

const iconMap: Record<string, React.ElementType> = {
  Building2,
  Megaphone,
  ShoppingBag,
  Wrench,
  Clapperboard,
  LayoutDashboard
};

interface ServicesClientProps {
  services: Service[];
  settings?: SiteSettings;
}

export const ServicesClient: React.FC<ServicesClientProps> = ({
  services: rawServices,
  settings = initialSettings,
}) => {
  const { lang, isEn } = useLanguage();

  const services = rawServices.map((s) => localizeService(s, lang));
  const ForwardArrow = isEn ? ArrowRight : ArrowLeft;
  const whatsappClean = (settings?.whatsapp_number || '+201559189500').replace(/[^0-9]/g, '');

  const buildServiceWhatsappUrl = (service: Service) => {
    const message = isEn
      ? `Hello Abdullah,\nI would like to request the following service: *${service.title}*\n(${service.short_description})\n\nPlease share how we can get started.`
      : `مرحبًا عبدالله، مهتم بخدمة *${service.title}*.\n(${service.short_description})\n\nممكن أعرف تفاصيل أكثر وكيف نبدأ؟`;

    return `https://wa.me/${whatsappClean}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-12 min-h-[80vh]">
      {/* Header */}
      <div className="flex flex-col items-start mb-12">
        <div className="flex items-center gap-2.5">
          <HandDrawnStar className="w-6 h-6 text-[#35B5DC]" />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#173B5D]">
            {isEn ? 'Services' : 'خدماتنا الاحترافية'}
          </h1>
        </div>
        <div className="w-40 mt-1 ms-7">
          <HandDrawnWavyUnderline className="h-3 text-[#4AB8D5]" />
        </div>
        <p className="text-[#687785] text-base mt-3 max-w-xl text-start">
          {isEn
            ? 'Thoughtful web design and development tailored to your business — built to win trust, generate inquiries, and boost conversions.'
            : 'حلول برمجية وتصميمية مدروسة بعناية لتناسب عملك، وتساعدك في الحصول على عملاء جدد وزيادة مبيعاتك.'}
        </p>
      </div>

      {services.length === 0 ? (
        <div className="paper-card p-8 text-center text-sm text-[#687785]">
          {isEn ? 'No services available right now.' : 'لا توجد خدمات متاحة حالياً.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => {
            const Icon = iconMap[service.icon_name] || Building2;
            const whatsappUrl = buildServiceWhatsappUrl(service);
            return (
              <a
                key={service.id}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="paper-card p-6 flex flex-col justify-between space-y-5 text-start group hover:border-[#35B5DC]/75 transition-all cursor-pointer"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-[#35B5DC]">
                      <Icon size={28} strokeWidth={1.75} />
                    </div>
                    <span className="text-xs font-medium text-[#687785]">
                      {service.target_audience}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#173B5D] group-hover:text-[#35B5DC] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[#687785] text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#D8E0E3]/70">
                  <h4 className="text-xs font-bold text-[#173B5D]">
                    {isEn ? "What's included:" : 'ما تتضمنه الخدمة:'}
                  </h4>
                  <ul className="space-y-2">
                    {service.features?.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-[#687785] text-xs sm:text-sm">
                        <CheckCircle2 size={15} className="text-[#35B5DC] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <span className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#173B5D] text-white font-bold text-sm group-hover:bg-[#35B5DC] transition-colors shadow-xs">
                    <MessageCircle size={17} className="shrink-0" />
                    <span>{isEn ? 'Order via WhatsApp' : 'اطلب الخدمة عبر واتساب'}</span>
                    <ForwardArrow
                      size={16}
                      className={`transition-transform ${
                        isEn ? 'group-hover:translate-x-1' : 'group-hover:-translate-x-1'
                      }`}
                    />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
};
