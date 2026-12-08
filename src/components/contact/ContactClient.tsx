'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, Mail, Send, CheckCircle2, AlertCircle, ChevronDown, Check, Search, Github, Linkedin } from 'lucide-react';
import { api } from '@/lib/supabase';
import { SiteSettings } from '@/types';
import { HandDrawnStar, HandDrawnWavyUnderline } from '@/components/ui/HandDrawn';
import { useLanguage } from '@/lib/i18n';

interface CountryOption {
  code: string;
  dial: string;
  nameAr: string;
  nameEn: string;
}

const COUNTRIES: CountryOption[] = [
  { code: 'EG', dial: '+20', nameAr: 'مصر', nameEn: 'Egypt' },
  { code: 'SA', dial: '+966', nameAr: 'السعودية', nameEn: 'Saudi Arabia' },
  { code: 'AE', dial: '+971', nameAr: 'الإمارات', nameEn: 'UAE' },
  { code: 'KW', dial: '+965', nameAr: 'الكويت', nameEn: 'Kuwait' },
  { code: 'QA', dial: '+974', nameAr: 'قطر', nameEn: 'Qatar' },
  { code: 'BH', dial: '+973', nameAr: 'البحرين', nameEn: 'Bahrain' },
  { code: 'OM', dial: '+968', nameAr: 'عُمان', nameEn: 'Oman' },
  { code: 'JO', dial: '+962', nameAr: 'الأردن', nameEn: 'Jordan' },
  { code: 'MA', dial: '+212', nameAr: 'المغرب', nameEn: 'Morocco' },
  { code: 'IQ', dial: '+964', nameAr: 'العراق', nameEn: 'Iraq' },
  { code: 'LB', dial: '+961', nameAr: 'لبنان', nameEn: 'Lebanon' },
  { code: 'TN', dial: '+216', nameAr: 'تونس', nameEn: 'Tunisia' },
  { code: 'DZ', dial: '+213', nameAr: 'الجزائر', nameEn: 'Algeria' },
  { code: 'PS', dial: '+970', nameAr: 'فلسطين', nameEn: 'Palestine' },
  { code: 'YE', dial: '+967', nameAr: 'اليمن', nameEn: 'Yemen' },
  { code: 'SD', dial: '+249', nameAr: 'السودان', nameEn: 'Sudan' },
  { code: 'LY', dial: '+218', nameAr: 'ليبيا', nameEn: 'Libya' },
  { code: 'SY', dial: '+963', nameAr: 'سوريا', nameEn: 'Syria' },
  { code: 'TR', dial: '+90', nameAr: 'تركيا', nameEn: 'Turkey' },
  { code: 'GB', dial: '+44', nameAr: 'بريطانيا', nameEn: 'United Kingdom' },
  { code: 'US', dial: '+1', nameAr: 'أمريكا / كندا', nameEn: 'USA / Canada' },
  { code: 'DE', dial: '+49', nameAr: 'ألمانيا', nameEn: 'Germany' },
  { code: 'FR', dial: '+33', nameAr: 'فرنسا', nameEn: 'France' }
];

const PROJECT_TYPES = [
  {
    id: 'corporate',
    ar: 'موقع تعريفي للشركة',
    en: 'Corporate Website',
    subtitleAr: 'يعرض خدماتك ويبني ثقة عملائك',
    subtitleEn: 'Showcases your services and builds client trust',
  },
  {
    id: 'landing',
    ar: 'صفحة هبوط إعلانية',
    en: 'Ad Campaign Landing Page',
    subtitleAr: 'صفحة سريعة مركزة لزيادة المبيعات',
    subtitleEn: 'Fast, conversion-focused page for ad campaigns',
  },
  {
    id: 'store',
    ar: 'متجر إلكتروني بسيط',
    en: 'Simple Online Store',
    subtitleAr: 'عرض منتجات وطلب مباشر عبر واتساب',
    subtitleEn: 'Product catalog with direct WhatsApp ordering',
  },
  {
    id: 'redesign',
    ar: 'تطوير أو تحديث موقع',
    en: 'Website Redesign / Upgrade',
    subtitleAr: 'تحسين السرعة أو إعادة تصميم موقع حالي',
    subtitleEn: 'Speed boost or modern refresh for an existing site',
  },
  {
    id: 'care',
    ar: 'إدارة وصيانة شهرية',
    en: 'Monthly Care & Maintenance',
    subtitleAr: 'متابعة مستمرة وتحديث للمحتوى',
    subtitleEn: 'Ongoing content updates and technical care',
  }
];

export const ContactClient: React.FC = () => {
  const { isEn } = useLanguage();
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [selectedProjectId, setSelectedProjectId] = useState<string>('corporate');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    budget: '',
    details: ''
  });
  const [countryDial, setCountryDial] = useState('+20');
  const [countryCode, setCountryCode] = useState('EG');
  const [customDialMode, setCustomDialMode] = useState(false);

  const [projectDropdownOpen, setProjectDropdownOpen] = useState(false);
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [sentWhatsappUrl, setSentWhatsappUrl] = useState('');
  const [sentPreview, setSentPreview] = useState('');
  const [error, setError] = useState('');

  const projectRef = useRef<HTMLDivElement>(null);
  const countryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api.getSettings().then(setSettings).catch(() => {});
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (projectRef.current && !projectRef.current.contains(e.target as Node)) {
        setProjectDropdownOpen(false);
      }
      if (countryRef.current && !countryRef.current.contains(e.target as Node)) {
        setCountryDropdownOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProjectDropdownOpen(false);
        setCountryDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const filteredCountries = COUNTRIES.filter((c) => {
    const q = countrySearch.trim().toLowerCase();
    return (
      c.nameAr.includes(countrySearch.trim()) ||
      c.nameEn.toLowerCase().includes(q) ||
      c.dial.includes(countrySearch.trim()) ||
      c.code.toLowerCase().includes(q)
    );
  });

  const activeProjectType =
    PROJECT_TYPES.find((p) => p.id === selectedProjectId) || PROJECT_TYPES[0];

  const displayWhatsapp = settings?.whatsapp_number || '+20 1559189500';
  const whatsappClean = displayWhatsapp.replace(/[^0-9]/g, '');
  const displayEmail = settings?.email || 'abdlahhlmy2@gmail.com';
  const githubUrl = settings?.github_url || 'https://github.com/abdlah-hlmy';
  const linkedinUrl = settings?.linkedin_url || 'https://www.linkedin.com/in/abdullah-helmy-640324256';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.details.trim()) {
      setError(isEn ? 'Please fill in all required fields.' : 'يرجى ملء جميع الحقول الإلزامية.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const cleanPhone = formData.whatsapp.trim();
      const fullWhatsapp = cleanPhone
        ? cleanPhone.startsWith('+')
          ? cleanPhone
          : `${countryDial} ${cleanPhone}`
        : '';

      const projectLabel = isEn ? activeProjectType.en : activeProjectType.ar;

      const formattedMessage = isEn
        ? [
            '*New Project Request from Website*',
            '──────────────────',
            `• *Name:* ${formData.name.trim()}`,
            `• *Email:* ${formData.email.trim()}`,
            ...(fullWhatsapp ? [`• *WhatsApp:* ${fullWhatsapp}`] : []),
            `• *Project Type:* ${projectLabel}`,
            '',
            '*Project Details:*',
            formData.details.trim()
          ].join('\n')
        : [
            '*استفسار جديد عن مشروع*',
            '──────────────────',
            `• *الاسم:* ${formData.name.trim()}`,
            `• *الإيميل:* ${formData.email.trim()}`,
            ...(fullWhatsapp ? [`• *رقم الواتساب:* ${fullWhatsapp}`] : []),
            `• *نوع المشروع:* ${projectLabel}`,
            '',
            '*التفاصيل:*',
            formData.details.trim()
          ].join('\n');

      const whatsappUrl = `https://wa.me/${whatsappClean}?text=${encodeURIComponent(formattedMessage)}`;

      setSentWhatsappUrl(whatsappUrl);
      setSentPreview(formattedMessage);
      setSuccess(true);

      // Open WhatsApp safely via anchor click inside user gesture
      const link = document.createElement('a');
      link.href = whatsappUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setFormData({
        name: '',
        email: '',
        whatsapp: '',
        budget: '',
        details: ''
      });
      setSelectedProjectId('corporate');
    } catch {
      setError(
        isEn
          ? 'Something went wrong while preparing your message. Please try again.'
          : 'حدث خطأ أثناء تجهيز الرسالة. يرجى المحاولة مرة أخرى.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-12 min-h-[80vh]">
      {/* Header */}
      <div className="flex flex-col items-start mb-10">
        <div className="flex items-center gap-2.5">
          <HandDrawnStar className="w-6 h-6 text-[#35B5DC]" />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#173B5D]">
            {isEn ? 'Get in Touch' : 'تواصل معنا'}
          </h1>
        </div>
        <div className="w-36 mt-1 ms-7">
          <HandDrawnWavyUnderline className="h-3 text-[#4AB8D5]" />
        </div>
        <p className="text-[#687785] text-base mt-3 max-w-xl text-start">
          {isEn
            ? "Have a real project in mind? Tell me about it and let's start building."
            : 'عندك فكرة مشروع حقيقي؟ احكيلي عنها وهنبدأ نشتغل عليها فوراً.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info Sidebar */}
        <div className="space-y-6">
          <div className="paper-card p-5 space-y-5 text-start">
            <h3 className="text-lg font-bold text-[#173B5D]">
              {isEn ? 'Contact Info' : 'معلومات التواصل'}
            </h3>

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
                    {isEn ? 'Direct WhatsApp' : 'واتساب مباشر'}
                  </span>
                  <span className="text-sm font-bold text-[#173B5D]" dir="ltr">+20 1559189500</span>
                </div>
              </a>

              <a
                href={`mailto:${displayEmail}`}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-white/70 border border-[#D8E0E3] hover:border-[#35B5DC] transition-colors group"
              >
                <div className="p-2.5 bg-[#173B5D] text-white rounded-lg shrink-0">
                  <Mail size={18} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[11px] font-bold text-[#687785]">
                    {isEn ? 'Email Address' : 'البريد الإلكتروني'}
                  </span>
                  <span className="text-xs font-bold text-[#173B5D] truncate block" dir="ltr">{displayEmail}</span>
                </div>
              </a>

              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/70 border border-[#D8E0E3] hover:border-[#35B5DC] transition-colors group"
                >
                  <div className="p-2.5 bg-[#24292F] text-white rounded-lg shrink-0">
                    <Github size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold text-[#687785]">
                      GitHub
                    </span>
                    <span className="text-xs font-bold text-[#173B5D] truncate block" dir="ltr">
                      github.com/abdlah-hlmy
                    </span>
                  </div>
                </a>
              )}

              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/70 border border-[#D8E0E3] hover:border-[#35B5DC] transition-colors group"
                >
                  <div className="p-2.5 bg-[#0A66C2] text-white rounded-lg shrink-0">
                    <Linkedin size={18} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-bold text-[#687785]">
                      LinkedIn
                    </span>
                    <span className="text-xs font-bold text-[#173B5D] truncate block" dir="ltr">
                      linkedin.com/in/abdullah-helmy
                    </span>
                  </div>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <div className="paper-card p-6 sm:p-8 shadow-xs text-start">
            {success ? (
              <div className="text-center py-8 sm:py-10 space-y-5">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 size={36} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-[#173B5D]">
                    {isEn ? 'Your Message is Ready on WhatsApp!' : 'تم تجهيز رسالتك لإرسالها عبر واتساب!'}
                  </h3>
                  <p className="text-[#687785] text-sm max-w-md mx-auto">
                    {isEn
                      ? 'If WhatsApp did not open automatically, click the button below to send your formatted inquiry directly.'
                      : 'إذا لم تفتح محادثة واتساب تلقائياً، اضغط على الزر بالأسفل لإرسال تفاصيل مشروعك المنسقة مباشرة.'}
                  </p>
                </div>

                {sentPreview && (
                  <pre
                    dir={isEn ? 'ltr' : 'rtl'}
                    className="max-w-lg mx-auto p-4 rounded-2xl bg-[#F7F6F0] border border-[#D8E0E3] text-xs sm:text-sm text-[#173B5D] whitespace-pre-wrap text-start font-sans leading-relaxed"
                  >
                    {sentPreview}
                  </pre>
                )}

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={sentWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#35B5DC] text-white font-bold rounded-xl hover:bg-[#173B5D] transition-colors shadow-sm"
                  >
                    <MessageCircle size={18} />
                    <span>{isEn ? 'Open in WhatsApp' : 'فتح المحادثة في واتساب'}</span>
                  </a>
                  <button
                    onClick={() => setSuccess(false)}
                    className="w-full sm:w-auto px-6 py-3 border border-[#D8E0E3] bg-white text-[#173B5D] font-bold rounded-xl hover:border-[#35B5DC] transition-colors"
                  >
                    {isEn ? 'Edit or Send Another' : 'إرسال طلب آخر'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-center gap-3">
                    <AlertCircle size={20} />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-[#173B5D]">
                      {isEn ? 'Your Name *' : 'الاسم الكريم *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={isEn ? 'John Doe' : 'محمد أحمد'}
                      className="w-full px-4 py-3 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-[#173B5D] focus:outline-none focus:border-[#35B5DC] transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-[#173B5D]">
                      {isEn ? 'Email Address *' : 'البريد الإلكتروني *'}
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@example.com"
                      dir="ltr"
                      className={`w-full px-4 py-3 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-[#173B5D] focus:outline-none focus:border-[#35B5DC] transition-colors ${
                        isEn ? 'text-left' : 'text-right'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* WhatsApp with Professional Country Code Picker */}
                  <div className="space-y-2" ref={countryRef}>
                    <label className="block text-sm font-bold text-[#173B5D]">
                      {isEn ? 'WhatsApp Number' : 'رقم واتساب'}
                    </label>
                    <div className="relative flex items-stretch" dir="ltr">
                      {customDialMode ? (
                        <input
                          type="text"
                          value={countryDial}
                          onChange={(e) => setCountryDial(e.target.value)}
                          placeholder="+000"
                          aria-label={isEn ? 'Country Code' : 'كود الدولة'}
                          className="w-24 px-3 py-3 bg-[#EBF6FA] border border-[#4AB8D5] rounded-l-xl text-sm font-bold text-[#173B5D] text-center focus:outline-none shrink-0"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setCountryDropdownOpen((prev) => !prev)}
                          className="inline-flex items-center gap-1.5 px-3 py-3 bg-[#F7F6F0] border border-[#D8E0E3] border-r-0 rounded-l-xl text-sm font-bold text-[#173B5D] hover:border-[#4AB8D5] transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35B5DC]"
                          aria-expanded={countryDropdownOpen}
                          aria-label={isEn ? 'Select country code' : 'اختر كود الدولة'}
                        >
                          <span className="text-[11px] font-bold text-[#35B5DC] tracking-wide">{countryCode}</span>
                          <span className="tabular-nums">{countryDial}</span>
                          <ChevronDown size={14} className={`text-[#687785] transition-transform ${countryDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>
                      )}

                      <input
                        type="tel"
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        placeholder="155 000 0000"
                        className="w-full min-w-0 px-3.5 py-3 bg-[#F7F6F0] border border-[#D8E0E3] rounded-r-xl text-[#173B5D] focus:outline-none focus:border-[#35B5DC] transition-colors"
                      />

                      {/* Country Code Dropdown Menu */}
                      {countryDropdownOpen && (
                        <div
                          dir={isEn ? 'ltr' : 'rtl'}
                          className="absolute top-full left-0 mt-1.5 w-64 bg-[#F7F6F0]/98 backdrop-blur-md border border-[#4AB8D5]/70 rounded-xl shadow-lg z-40 overflow-hidden"
                        >
                          <div className="p-2 border-b border-[#D8E0E3]/80">
                            <div className="relative">
                              <Search size={14} className="absolute start-2.5 top-2.5 text-[#687785]" />
                              <input
                                type="text"
                                value={countrySearch}
                                onChange={(e) => setCountrySearch(e.target.value)}
                                placeholder={isEn ? 'Search country or code...' : 'ابحث باسم الدولة أو الكود...'}
                                className="w-full ps-8 pe-2.5 py-1.5 text-xs bg-white/80 border border-[#D8E0E3] rounded-lg text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                              />
                            </div>
                          </div>

                          <div className="max-h-52 overflow-y-auto divide-y divide-[#D8E0E3]/40">
                            {filteredCountries.map((c) => {
                              const isSelected = c.dial === countryDial && c.code === countryCode;
                              return (
                                <button
                                  key={c.code}
                                  type="button"
                                  onClick={() => {
                                    setCountryDial(c.dial);
                                    setCountryCode(c.code);
                                    setCustomDialMode(false);
                                    setCountryDropdownOpen(false);
                                    setCountrySearch('');
                                  }}
                                  className={`w-full px-3 py-2 text-start flex items-center justify-between text-xs transition-colors ${
                                    isSelected
                                      ? 'bg-[#35B5DC]/15 text-[#173B5D] font-bold'
                                      : 'text-[#173B5D] hover:bg-white/70'
                                  }`}
                                >
                                  <span className="flex items-center gap-2">
                                    <span className="text-[10px] font-bold text-[#35B5DC] w-5">{c.code}</span>
                                    <span>{isEn ? c.nameEn : c.nameAr}</span>
                                  </span>
                                  <span dir="ltr" className="tabular-nums font-medium text-[#687785]">
                                    {c.dial}
                                  </span>
                                </button>
                              );
                            })}

                            <button
                              type="button"
                              onClick={() => {
                                setCustomDialMode(true);
                                setCountryDial('+');
                                setCountryDropdownOpen(false);
                              }}
                              className="w-full px-3 py-2 text-start text-xs font-bold text-[#35B5DC] hover:bg-white/70 transition-colors"
                            >
                              {isEn ? '+ Enter custom dial code' : '+ كتابة كود دولة آخر يدوياً'}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Custom Brand-Matched Project Type Dropdown */}
                  <div className="space-y-2" ref={projectRef}>
                    <label className="block text-sm font-bold text-[#173B5D]">
                      {isEn ? 'Project Type' : 'نوع المشروع'}
                    </label>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setProjectDropdownOpen((prev) => !prev)}
                        className={`w-full px-4 py-3 bg-[#F7F6F0] border rounded-xl text-start flex items-center justify-between gap-2 transition-colors focus:outline-none ${
                          projectDropdownOpen
                            ? 'border-[#35B5DC] ring-2 ring-[#35B5DC]/15'
                            : 'border-[#D8E0E3] hover:border-[#4AB8D5]'
                        }`}
                        aria-expanded={projectDropdownOpen}
                        aria-haspopup="listbox"
                      >
                        <span className="text-sm font-bold text-[#173B5D] truncate">
                          {isEn ? activeProjectType.en : activeProjectType.ar}
                        </span>
                        <ChevronDown
                          size={18}
                          className={`text-[#35B5DC] shrink-0 transition-transform duration-200 ${
                            projectDropdownOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {projectDropdownOpen && (
                        <div
                          role="listbox"
                          className="absolute top-full right-0 left-0 mt-1.5 bg-[#F7F6F0]/98 backdrop-blur-md border border-[#4AB8D5]/75 rounded-xl shadow-lg z-30 overflow-hidden divide-y divide-[#D8E0E3]/50"
                        >
                          {PROJECT_TYPES.map((item) => {
                            const isSelected = selectedProjectId === item.id;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => {
                                  setSelectedProjectId(item.id);
                                  setProjectDropdownOpen(false);
                                }}
                                className={`w-full px-4 py-3 text-start flex items-center justify-between gap-3 transition-colors ${
                                  isSelected
                                    ? 'bg-[#35B5DC]/14 text-[#173B5D]'
                                    : 'hover:bg-white/75 text-[#173B5D]'
                                }`}
                              >
                                <div className="space-y-0.5">
                                  <div className={`text-sm ${isSelected ? 'font-extrabold' : 'font-bold'}`}>
                                    {isEn ? item.en : item.ar}
                                  </div>
                                  <div className="text-[11px] text-[#687785]">
                                    {isEn ? item.subtitleEn : item.subtitleAr}
                                  </div>
                                </div>
                                {isSelected && (
                                  <Check size={17} strokeWidth={2.5} className="text-[#35B5DC] shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold text-[#173B5D]">
                    {isEn ? 'Project Details *' : 'تفاصيل المشروع *'}
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    placeholder={
                      isEn
                        ? 'Tell me briefly about your business, idea, or goals...'
                        : 'اكتب تفاصيل فكرتك أو هدفك من الموقع...'
                    }
                    className="w-full px-4 py-3 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-[#173B5D] focus:outline-none focus:border-[#35B5DC] transition-colors"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#173B5D] text-white font-bold text-lg hover:bg-[#35B5DC] transition-colors shadow-md disabled:opacity-50"
                >
                  {loading ? (
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <MessageCircle size={20} />
                      <span>{isEn ? 'Send via WhatsApp' : 'إرسال عبر واتساب'}</span>
                      <Send size={17} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
