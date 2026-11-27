'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { FolderKanban, Briefcase, HelpCircle, ArrowLeft } from 'lucide-react';
import { api } from '@/lib/supabase';
import { Project, Service, Faq } from '@/types';

export default function AdminOverviewPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const load = async () => {
    setLoading(true);
    setErrorMsg('');
    const [pRes, sRes, fRes] = await Promise.allSettled([
      api.getProjects(),
      api.getServices(),
      api.getFaqs()
    ]);
    if (pRes.status === 'fulfilled') setProjects(pRes.value);
    if (sRes.status === 'fulfilled') setServices(sRes.value);
    if (fRes.status === 'fulfilled') setFaqs(fRes.value);

    const firstError =
      pRes.status === 'rejected'
        ? pRes.reason
        : sRes.status === 'rejected'
        ? sRes.reason
        : null;
    if (firstError) {
      setErrorMsg(
        firstError instanceof Error ? firstError.message : 'تعذر الاتصال بـ Supabase'
      );
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) {
    return <div className="text-center py-20 text-[#687785]">جاري التحميل...</div>;
  }

  const stats = [
    { label: 'إجمالي المشاريع', count: projects.length, icon: FolderKanban, color: 'text-blue-600 bg-blue-100' },
    { label: 'الخدمات المقدمة', count: services.length, icon: Briefcase, color: 'text-emerald-600 bg-emerald-100' },
    { label: 'الأسئلة الشائعة', count: faqs.length, icon: HelpCircle, color: 'text-amber-600 bg-amber-100' },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B5D]">نظرة عامة</h1>
        <p className="text-[#687785] text-xs sm:text-sm mt-1">مرحباً بك مجدداً في لوحة تحكم موقعك.</p>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-medium flex items-center justify-between gap-3">
          <span>{errorMsg}</span>
          <button
            type="button"
            onClick={load}
            className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold shrink-0"
          >
            إعادة المحاولة
          </button>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div key={idx} className="bg-white border border-[#D8E0E3] p-5 sm:p-6 rounded-2xl shadow-sm flex items-center justify-between gap-3">
              <div className="space-y-1">
                <span className="text-xs sm:text-sm font-medium text-[#687785]">{stat.label}</span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#173B5D]">{stat.count}</h3>
              </div>
              <div className={`p-3.5 sm:p-4 rounded-2xl shrink-0 ${stat.color}`}>
                <Icon size={22} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Projects Summary */}
      <div className="bg-white border border-[#D8E0E3] p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm space-y-4 sm:space-y-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg sm:text-xl font-bold text-[#173B5D]">المشاريع الحالية</h3>
          <Link
            href="/admin/projects"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#35B5DC] hover:text-[#173B5D] transition-colors"
          >
            <span>إدارة المشاريع</span>
            <ArrowLeft size={15} />
          </Link>
        </div>

        {projects.length === 0 ? (
          <p className="text-[#687785] text-sm">لا توجد مشاريع مضافة حالياً.</p>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            {projects.slice(0, 5).map((project) => (
              <div key={project.id} className="p-3.5 sm:p-4 rounded-2xl bg-[#F7F6F0] border border-[#D8E0E3] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="space-y-1 min-w-0 w-full">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[#173B5D] text-sm sm:text-base">{project.title}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#35B5DC]/10 text-[#35B5DC] text-xs font-semibold">{project.category}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#687785] break-words">{project.short_description}</p>
                </div>
                <span className="text-[11px] sm:text-xs text-[#687785] shrink-0" dir="ltr">
                  /{project.slug}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
