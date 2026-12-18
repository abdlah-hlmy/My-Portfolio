import type { Metadata } from 'next';
import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { ContactClient } from '@/components/contact/ContactClient';
import { HandDrawnStar, HandDrawnWavyUnderline } from '@/components/ui/HandDrawn';
import { initialSettings } from '@/lib/supabase';

type Props = {
  params: Promise<{ locale: 'ar' | 'en' }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEnglish = locale === 'en';

  return {
    title: isEnglish ? 'Contact | Start Your Project' : 'تواصل معنا | ابدأ مشروعك الآن',
    alternates: {
      canonical: `/${locale}/contact`,
      languages: {
        ar: '/ar/contact',
        en: '/en/contact',
      },
    },
    description: isEnglish
      ? 'Contact Abdullah Helmy by WhatsApp or email to start your professional website.'
      : 'تواصل مع عبدالله حلمي عبر الواتساب أو البريد الإلكتروني لتنفيذ موقعك الاحترافي لعملاء مصر والخليج وكل الدول.',
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  const isEnglish = locale === 'en';
  const settings = initialSettings;
  const whatsappClean = settings.whatsapp_number.replace(/[^0-9]/g, '');

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-12 min-h-[80vh]">
      <div className="flex flex-col items-start mb-10">
        <div className="flex items-center gap-2.5">
          <HandDrawnStar className="w-6 h-6 text-[#35B5DC]" />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#173B5D]">
            {isEnglish ? 'Get in Touch' : 'تواصل معنا'}
          </h1>
        </div>
        <div className="w-36 mt-1 ms-7">
          <HandDrawnWavyUnderline className="h-3 text-[#4AB8D5]" />
        </div>
        <p className="text-[#687785] text-base mt-3 max-w-xl text-start">
          {isEnglish
            ? "Have a real project in mind? Tell me about it and let's start building."
            : 'عندك فكرة مشروع حقيقي؟ احكيلي عنها وهنبدأ نشتغل عليها فوراً.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="paper-card p-5 space-y-5 text-start">
            <h2 className="text-lg font-bold text-[#173B5D]">
              {isEnglish ? 'Contact Info' : 'معلومات التواصل'}
            </h2>
            <div className="space-y-3">
              <a
                href={`https://wa.me/${whatsappClean}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-xl bg-[#35B5DC]/10 hover:bg-[#35B5DC]/20 transition-colors group"
              >
                <div className="p-2.5 bg-[#35B5DC] text-white rounded-lg shrink-0">
                  <MessageCircle size={18} />
                </div>
                <div>
                  <span className="block text-[11px] font-bold text-[#687785]">
                    {isEnglish ? 'Direct WhatsApp' : 'واتساب مباشر'}
                  </span>
                  <span className="text-sm font-bold text-[#173B5D]" dir="ltr">+20 1559189500</span>
                </div>
              </a>

              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-white/70 border border-[#D8E0E3] hover:border-[#35B5DC] transition-colors group"
              >
                <div className="p-2.5 bg-[#173B5D] text-white rounded-lg shrink-0">
                  <Mail size={18} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold text-[#687785]">
                    {isEnglish ? 'Email Address' : 'البريد الإلكتروني'}
                  </span>
                  <span className="text-xs font-bold text-[#173B5D] truncate block" dir="ltr">
                    {settings.email}
                  </span>
                </div>
              </a>

              {settings.github_url && (
                <a
                  href={settings.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/70 border border-[#D8E0E3] hover:border-[#35B5DC] transition-colors group"
                >
                  <div className="p-2.5 bg-[#24292F] text-white rounded-lg shrink-0">
                    <Github size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold text-[#687785]">GitHub</span>
                    <span className="text-xs font-bold text-[#173B5D] truncate block" dir="ltr">
                      github.com/abdlah-hlmy
                    </span>
                  </div>
                </a>
              )}

              {settings.linkedin_url && (
                <a
                  href={settings.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/70 border border-[#D8E0E3] hover:border-[#35B5DC] transition-colors group"
                >
                  <div className="p-2.5 bg-[#0A66C2] text-white rounded-lg shrink-0">
                    <Linkedin size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold text-[#687785]">LinkedIn</span>
                    <span className="text-xs font-bold text-[#173B5D] truncate block" dir="ltr">
                      linkedin.com/in/abdullah-helmy
                    </span>
                  </div>
                </a>
              )}
            </div>
          </div>
        </div>

        <ContactClient settings={settings} />
      </div>
    </div>
  );
}
