'use client';

import React, { useEffect, useState } from 'react';
import { Save, CheckCircle2 } from 'lucide-react';
import { api } from '@/lib/supabase';
import { SiteSettings } from '@/types';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const load = async () => {
      const data = await api.getSettings();
      setSettings(data);
    };
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    await api.saveSettings(settings);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  if (!settings) return <div className="text-center py-20 text-[#687785]">جاري التحميل...</div>;

  return (
    <div className="space-y-6 sm:space-y-8 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B5D]">إعدادات الموقع</h1>
          <p className="text-[#687785] text-xs sm:text-sm mt-1">تعديل معلومات وتفاصيل الموقع الرئيسية.</p>
        </div>
        {success && (
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-xl text-xs sm:text-sm font-bold self-start sm:self-auto">
            <CheckCircle2 size={18} />
            <span>تم الحفظ بنجاح!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="bg-white border border-[#D8E0E3] p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-sm space-y-5 sm:space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#173B5D] block">اسم صاحب الموقع</label>
            <input
              type="text"
              value={settings.site_name}
              onChange={(e) => setSettings({ ...settings, site_name: e.target.value })}
              className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#173B5D] block">المسمى المهني</label>
            <input
              type="text"
              value={settings.tagline}
              onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
              className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#173B5D] block">عنوان الهيرو الرئيسي (Hero Title)</label>
          <input
            type="text"
            value={settings.hero_title}
            onChange={(e) => setSettings({ ...settings, hero_title: e.target.value })}
            className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#173B5D] block">وصف الهيرو التعريفي</label>
          <textarea
            rows={3}
            value={settings.hero_subtitle}
            onChange={(e) => setSettings({ ...settings, hero_subtitle: e.target.value })}
            className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
          ></textarea>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#173B5D] block">رقم واتساب</label>
            <input
              type="text"
              dir="ltr"
              value={settings.whatsapp_number}
              onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })}
              className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] text-left focus:outline-none focus:border-[#35B5DC]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#173B5D] block">البريد الإلكتروني</label>
            <input
              type="email"
              dir="ltr"
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] text-left focus:outline-none focus:border-[#35B5DC]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#173B5D] block">رابط حساب GitHub</label>
            <input
              type="url"
              dir="ltr"
              value={settings.github_url || ''}
              onChange={(e) => setSettings({ ...settings, github_url: e.target.value })}
              placeholder="https://github.com/username"
              className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] text-left focus:outline-none focus:border-[#35B5DC]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#173B5D] block">رابط حساب LinkedIn</label>
            <input
              type="url"
              dir="ltr"
              value={settings.linkedin_url || ''}
              onChange={(e) => setSettings({ ...settings, linkedin_url: e.target.value })}
              placeholder="https://linkedin.com/in/username"
              className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] text-left focus:outline-none focus:border-[#35B5DC]"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-[#173B5D] block">نبذة قسم عنّي (Footer Bio)</label>
          <textarea
            rows={2}
            value={settings.footer_bio}
            onChange={(e) => setSettings({ ...settings, footer_bio: e.target.value })}
            className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
          ></textarea>
        </div>

        <div className="pt-4 border-t border-[#D8E0E3]">
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#173B5D] text-white font-bold text-sm rounded-xl hover:bg-[#35B5DC] transition-colors shadow-sm"
          >
            <Save size={18} />
            <span>حفظ الإعدادات</span>
          </button>
        </div>
      </form>
    </div>
  );
}
