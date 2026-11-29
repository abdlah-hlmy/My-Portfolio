'use client';

import React, { useEffect, useState } from 'react';
import { Building2, Megaphone, ShoppingBag, Wrench, Clapperboard, LayoutDashboard, CheckCircle2, ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { api, initialSettings } from '@/lib/supabase';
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

export const ServicesClient: React.FC = () => {
  const { lang, isEn } = useLanguage();
  const [rawServices, setRawServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setErrorMsg('');
        const [servicesData, settingsData] = await Promise.all([
          api.getServices({ publishedOnly: true }),
          api.getSettings()
        ]);
        setRawServices(servicesData);
        setSettings(settingsData);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'تعذر تحميل الخدمات');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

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

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="paper-card p-6 space-y-4 animate-pulse">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-lg bg-[#E6ECEF]" />
                <div className="h-3 w-28 rounded bg-[#EEF3F6]" />
              </div>
              <div className="h-5 w-48 rounded bg-[#E6ECEF]" />
              <div className="h-12 w-full rounded bg-[#EEF3F6]" />
              <div className="h-10 w-full rounded-xl bg-[#E6ECEF]" />
            </div>
          ))}
        </div>
      ) : errorMsg ? (
        <div className="paper-card p-8 text-center space-y-2">
          <p className="text-lg font-bold text-[#173B5D]">
            {isEn ? 'Could not load services' : 'تعذر تحميل الخدمات حالياً'}
          </p>
          <p className="text-sm text-[#687785]">{errorMsg}</p>
        </div>
      ) : services.length === 0 ? (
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
