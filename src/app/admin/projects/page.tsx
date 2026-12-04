'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import {
  Plus,
  Trash2,
  Edit3,
  Star,
  X,
  ExternalLink,
  Code2,
  Check,
  Wand2
} from 'lucide-react';
import { api } from '@/lib/supabase';
import { Project } from '@/types';

const createEmptyProject = (nextOrder = 1): Partial<Project> => ({
  title: '',
  short_description: '',
  description: '',
  category: 'موقع تعريفي',
  image_url: '',
  project_url: '',
  github_url: '',
  slug: '',
  client_name: '',
  duration: '',
  role: 'تصميم وتطوير متكامل',
  display_order: nextOrder,
  featured: false,
  published: true,
  technologies: ['Next.js', 'Tailwind CSS'],
  features: [],
  build_process: '',
  problem: '',
  solution: '',
});

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [techInput, setTechInput] = useState('Next.js، Tailwind CSS');
  const [featuresList, setFeaturesList] = useState<string[]>([]);
  const [newFeatureInput, setNewFeatureInput] = useState('');
  const [currentProject, setCurrentProject] = useState<Partial<Project>>(createEmptyProject());

  const loadProjects = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const data = await api.getProjects();
      setProjects(data);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'تعذر تحميل المشاريع من Supabase');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const generateSlug = (text: string) => {
    const cleaned = text
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
    return cleaned || `project-${Date.now()}`;
  };

  const handleAddFeature = () => {
    const trimmed = newFeatureInput.trim();
    if (!trimmed) return;
    setFeaturesList((prev) => [...prev, trimmed]);
    setNewFeatureInput('');
  };

  const handleRemoveFeature = (index: number) => {
    setFeaturesList((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;

    const parsedTechnologies = techInput
      .split(/[,،]/)
      .map((t) => t.trim())
      .filter(Boolean);

    const pendingFeature = newFeatureInput.trim();
    const finalFeatures = pendingFeature
      ? [...featuresList, pendingFeature]
      : featuresList;

    try {
      setSaving(true);
      setErrorMsg('');
      const saved = await api.saveProject({
        ...currentProject,
        slug: currentProject.slug?.trim() || generateSlug(currentProject.title || ''),
        github_url: currentProject.github_url?.trim() || '',
        project_url: currentProject.project_url?.trim() || '',
        technologies:
          parsedTechnologies.length > 0
            ? parsedTechnologies
            : [currentProject.category || 'موقع تعريفي'],
        features: finalFeatures,
      });

      setProjects((prev) => {
        const exists = prev.some((p) => p.id === saved.id);
        const next = exists
          ? prev.map((p) => (p.id === saved.id ? saved : p))
          : [...prev, saved];
        return [...next].sort((a, b) => a.display_order - b.display_order);
      });

      setIsEditing(false);
      setNewFeatureInput('');
      setCurrentProject(createEmptyProject(projects.length + 1));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'حدث خطأ أثناء حفظ المشروع في Supabase');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setErrorMsg('');
      await api.deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      setConfirmDeleteId(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'تعذر حذف المشروع من Supabase');
    }
  };

  const handleEdit = (project: Project) => {
    setErrorMsg('');
    setCurrentProject(project);
    setTechInput((project.technologies || []).join('، '));
    setFeaturesList(project.features || []);
    setNewFeatureInput('');
    setIsEditing(true);
  };

  const handleOpenNew = () => {
    setErrorMsg('');
    const nextOrder =
      projects.length > 0 ? Math.max(...projects.map((p) => p.display_order || 0)) + 1 : 1;
    const fresh = createEmptyProject(nextOrder);
    fresh.slug = `project-${Date.now()}`;
    setCurrentProject(fresh);
    setTechInput((fresh.technologies || []).join('، '));
    setFeaturesList([]);
    setNewFeatureInput('');
    setIsEditing(true);
  };

  return (
    <div className="space-y-6 sm:space-y-8 max-w-6xl mx-auto">
      {/* Responsive Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B5D]">إدارة المشاريع</h1>
          <p className="text-[#687785] text-xs sm:text-sm mt-1">
            تعديل وإضافة المشاريع مباشرة مع قاعدة بيانات Supabase.
          </p>
        </div>
        <button
          onClick={handleOpenNew}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 bg-[#173B5D] text-white font-bold text-sm rounded-xl hover:bg-[#35B5DC] transition-colors shadow-sm shrink-0"
        >
          <Plus size={18} />
          <span>إضافة مشروع جديد</span>
        </button>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-medium flex items-center justify-between gap-3">
          <span>{errorMsg}</span>
          <button
            type="button"
            onClick={loadProjects}
            className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold shrink-0"
          >
            إعادة المحاولة
          </button>
        </div>
      )}

      {/* Professional Structured Add/Edit Modal (portaled for full viewport backdrop) */}
      {isEditing &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir="rtl"
            className="fixed inset-0 z-[9999] bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setIsEditing(false)}
          >
            <div
              className="bg-white rounded-t-3xl sm:rounded-3xl max-w-3xl w-full p-5 sm:p-8 max-h-[92dvh] overflow-y-auto space-y-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="flex items-center justify-between pb-3.5 border-b border-[#D8E0E3] sticky top-0 bg-white z-10">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#173B5D]">
                  {currentProject.id ? 'تعديل المشروع' : 'إضافة مشروع جديد'}
                </h2>
                <p className="text-xs text-[#687785] mt-0.5">
                  املأ التفاصيل لتظهر صفحة المشروع بشكل احترافي ومقنع للعملاء.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="p-2 rounded-xl bg-[#F7F6F0] text-[#687785] hover:text-[#173B5D]"
                aria-label="إغلاق"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-6">
              {/* Section 1: Basic Info */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F6F0]/70 border border-[#D8E0E3]/80 space-y-4">
                <h3 className="text-sm font-extrabold text-[#173B5D]">1. المعلومات الأساسية</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#173B5D] block">عنوان المشروع *</label>
                    <input
                      type="text"
                      required
                      value={currentProject.title || ''}
                      onChange={(e) => setCurrentProject({ ...currentProject, title: e.target.value })}
                      placeholder="مثال: نقاء — موقع شركة تنظيف"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#173B5D] block">التصنيف *</label>
                    <input
                      type="text"
                      required
                      value={currentProject.category || ''}
                      onChange={(e) => setCurrentProject({ ...currentProject, category: e.target.value })}
                      placeholder="موقع تعريفي / متجر / صفحة هبوط"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#173B5D] block">العميل / القطاع (اختياري)</label>
                    <input
                      type="text"
                      value={currentProject.client_name || ''}
                      onChange={(e) => setCurrentProject({ ...currentProject, client_name: e.target.value })}
                      placeholder="شركة نقاء"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#173B5D] block">مدة التنفيذ (اختياري)</label>
                    <input
                      type="text"
                      value={currentProject.duration || ''}
                      onChange={(e) => setCurrentProject({ ...currentProject, duration: e.target.value })}
                      placeholder="6 أيام"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#173B5D] block">الدور في المشروع (اختياري)</label>
                    <input
                      type="text"
                      value={currentProject.role || ''}
                      onChange={(e) => setCurrentProject({ ...currentProject, role: e.target.value })}
                      placeholder="تصميم وتطوير متكامل"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#173B5D] block">الرابط المعرف (Slug) *</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      required
                      dir="ltr"
                      value={currentProject.slug || ''}
                      onChange={(e) => setCurrentProject({ ...currentProject, slug: e.target.value })}
                      placeholder="naqaa-cleaning"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] text-left focus:outline-none focus:border-[#35B5DC]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentProject({
                          ...currentProject,
                          slug: generateSlug(currentProject.title || ''),
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#D8E0E3] text-xs font-bold text-[#173B5D] hover:border-[#35B5DC] shrink-0"
                      title="توليد رابط تلقائي"
                    >
                      <Wand2 size={14} className="text-[#35B5DC]" />
                      <span className="hidden sm:inline">توليد</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Section 2: Media & Links */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F6F0]/70 border border-[#D8E0E3]/80 space-y-4">
                <h3 className="text-sm font-extrabold text-[#173B5D]">2. صورة الديسكتوب والروابط</h3>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#173B5D] block">رابط صورة المشروع (يفضل لقطة شاشة 16:9) *</label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={currentProject.image_url || ''}
                    onChange={(e) => setCurrentProject({ ...currentProject, image_url: e.target.value })}
                    placeholder="/images/project-naqaa.jpg"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] text-left focus:outline-none focus:border-[#35B5DC]"
                  />

                  {currentProject.image_url && (
                    <div className="mt-2 rounded-xl overflow-hidden border border-[#D8E0E3] bg-white max-w-sm">
                      <div className="h-4 px-2.5 flex items-center gap-1 bg-[#F4F6F8] border-b border-[#D8E0E3]/60">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5DC]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5DC]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#CBD5DC]" />
                      </div>
                      <div className="relative aspect-[16/9] bg-[#F7F6F0]">
                        <Image
                          src={currentProject.image_url}
                          alt="معاينة الصورة"
                          fill
                          sizes="384px"
                          referrerPolicy="no-referrer"
                          className="object-contain"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#173B5D] block">رابط الموقع الحي (Live URL)</label>
                    <input
                      type="url"
                      dir="ltr"
                      value={currentProject.project_url || ''}
                      onChange={(e) => setCurrentProject({ ...currentProject, project_url: e.target.value })}
                      placeholder="https://example.com"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] text-left focus:outline-none focus:border-[#35B5DC]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#173B5D] block">
                      رابط الكود على GitHub <span className="text-[#687785] font-normal">(اختياري)</span>
                    </label>
                    <input
                      type="url"
                      dir="ltr"
                      value={currentProject.github_url || ''}
                      onChange={(e) => setCurrentProject({ ...currentProject, github_url: e.target.value })}
                      placeholder="https://github.com/username/repo"
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] text-left focus:outline-none focus:border-[#35B5DC]"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Story, Features & How We Built It */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F6F0]/70 border border-[#D8E0E3]/80 space-y-4">
                <h3 className="text-sm font-extrabold text-[#173B5D]">3. تفاصيل المشروع، المميزات، وكيف بنيناه</h3>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#173B5D] block">وصف قصير (يظهر في الكارد) *</label>
                  <input
                    type="text"
                    required
                    value={currentProject.short_description || ''}
                    onChange={(e) => setCurrentProject({ ...currentProject, short_description: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#173B5D] block">عن المشروع (الوصف التفصيلي) *</label>
                  <textarea
                    rows={3}
                    required
                    value={currentProject.description || ''}
                    onChange={(e) => setCurrentProject({ ...currentProject, description: e.target.value })}
                    placeholder="اشرح فكرة المشروع، الجمهور المستهدف، والقيمة التي يقدمها..."
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                  ></textarea>
                </div>

                {/* Interactive Features List Builder */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#173B5D] block">مميزات المشروع</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newFeatureInput}
                      onChange={(e) => setNewFeatureInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddFeature();
                        }
                      }}
                      placeholder="اكتب ميزة واضغط إضافة أو Enter..."
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                    />
                    <button
                      type="button"
                      onClick={handleAddFeature}
                      className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#35B5DC] text-white text-xs font-bold hover:bg-[#173B5D] transition-colors shrink-0"
                    >
                      <Plus size={15} />
                      <span>إضافة</span>
                    </button>
                  </div>

                  {featuresList.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {featuresList.map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-[#D8E0E3] text-xs sm:text-sm text-[#173B5D]"
                        >
                          <span className="flex items-center gap-2 min-w-0">
                            <Check size={14} className="text-[#35B5DC] shrink-0" />
                            <span className="break-words">{feat}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveFeature(idx)}
                            className="p-1 rounded-lg text-red-500 hover:bg-red-50 shrink-0"
                            aria-label="حذف الميزة"
                          >
                            <X size={14} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#173B5D] block">كيف بنيناه (منهجية العمل والهيكلة)</label>
                  <textarea
                    rows={3}
                    value={currentProject.build_process || ''}
                    onChange={(e) => setCurrentProject({ ...currentProject, build_process: e.target.value })}
                    placeholder="تحدث عن خطوات التصميم والتنفيذ، قرارات تحسين السرعة، والأدوات المستخدمة..."
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#173B5D] block">التحدي / المشكلة (اختياري)</label>
                    <textarea
                      rows={2}
                      value={currentProject.problem || ''}
                      onChange={(e) => setCurrentProject({ ...currentProject, problem: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                    ></textarea>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#173B5D] block">الحل والنتيجة (اختياري)</label>
                    <textarea
                      rows={2}
                      value={currentProject.solution || ''}
                      onChange={(e) => setCurrentProject({ ...currentProject, solution: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Section 4: Tech Stack & Visibility */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F7F6F0]/70 border border-[#D8E0E3]/80 space-y-4">
                <h3 className="text-sm font-extrabold text-[#173B5D]">4. التقنيات وإعدادات العرض</h3>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#173B5D] block">التقنيات والوسوم (افصل بينها بفاصلة)</label>
                  <input
                    type="text"
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    placeholder="Next.js، TypeScript، Tailwind CSS"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-1">
                  <div className="flex items-center gap-2">
                    <label className="text-sm font-bold text-[#173B5D]" htmlFor="project-display-order">
                      ترتيب الظهور
                    </label>
                    <input
                      id="project-display-order"
                      type="number"
                      min="1"
                      step="1"
                      value={currentProject.display_order ?? 1}
                      onChange={(e) =>
                        setCurrentProject({
                          ...currentProject,
                          display_order: Math.max(1, Number(e.target.value) || 1),
                        })
                      }
                      className="w-20 px-3 py-2 bg-white border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] text-center focus:outline-none focus:border-[#35B5DC]"
                    />
                  </div>

                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={currentProject.featured || false}
                      onChange={(e) => setCurrentProject({ ...currentProject, featured: e.target.checked })}
                      className="w-4 h-4 accent-[#35B5DC] rounded"
                    />
                    <span className="text-sm font-bold text-[#173B5D]">مشروع مميز (يعرض بالرئيسية)</span>
                  </label>

                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={currentProject.published ?? true}
                      onChange={(e) => setCurrentProject({ ...currentProject, published: e.target.checked })}
                      className="w-4 h-4 accent-[#35B5DC] rounded"
                    />
                    <span className="text-sm font-bold text-[#173B5D]">منشور في المعرض</span>
                  </label>
                </div>
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-4 border-t border-[#D8E0E3]">
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => setIsEditing(false)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-[#D8E0E3] text-[#687785] font-bold text-sm disabled:opacity-50"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#173B5D] text-white font-bold text-sm hover:bg-[#35B5DC] disabled:opacity-60 inline-flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>جاري الحفظ...</span>
                    </>
                  ) : (
                    <span>حفظ المشروع</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>,
          document.body
        )}

      {loading ? (
        <div className="bg-white border border-[#D8E0E3] rounded-2xl p-10 text-center text-sm text-[#687785]">
          <div className="w-8 h-8 border-4 border-[#35B5DC] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <span>جاري تحميل المشاريع من Supabase...</span>
        </div>
      ) : projects.length === 0 ? (
        <div className="bg-white border border-[#D8E0E3] rounded-2xl p-10 text-center text-sm text-[#687785]">
          لا توجد مشاريع مضافة في قاعدة البيانات حالياً.
        </div>
      ) : (
        <>
          {/* Mobile Cards View (16:9 uncropped thumbnail + clear metadata & actions) */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {projects.map((project) => (
              <div key={project.id} className="bg-white border border-[#D8E0E3] rounded-2xl overflow-hidden shadow-sm">
                <div className="bg-[#EEF3F6] border-b border-[#D8E0E3]/60">
                  <div className="relative aspect-[16/9] w-full bg-[#F7F6F0] flex items-center justify-center">
                    {project.image_url ? (
                      <Image
                        src={project.image_url}
                        alt={project.title}
                        fill
                        sizes="100vw"
                        referrerPolicy="no-referrer"
                        className="object-contain"
                      />
                    ) : (
                      <span className="text-xs font-bold text-[#687785]">{project.title}</span>
                    )}
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-bold text-[#173B5D] text-sm leading-snug">{project.title}</h3>
                      <p className="text-[11px] text-[#687785] mt-0.5">
                        {project.category} {project.duration ? `· ${project.duration}` : ''}
                      </p>
                    </div>
                    {project.featured && (
                      <Star size={16} className="text-amber-500 fill-amber-500 shrink-0 mt-0.5" />
                    )}
                  </div>

                  {project.short_description && (
                    <p className="text-xs text-[#687785] leading-relaxed line-clamp-2">
                      {project.short_description}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#D8E0E3]/70">
                    <div className="flex items-center gap-3">
                      {project.project_url && (
                        <a
                          href={project.project_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#35B5DC]"
                        >
                          <ExternalLink size={14} />
                          <span>الموقع</span>
                        </a>
                      )}
                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#173B5D]"
                        >
                          <Code2 size={14} />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(project)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-600 text-xs font-bold"
                      >
                        <Edit3 size={14} />
                        <span>تعديل</span>
                      </button>
                      {confirmDeleteId === project.id ? (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleDelete(project.id)}
                            className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold"
                          >
                            تأكيد
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2.5 py-1.5 rounded-lg bg-gray-100 text-gray-600 text-xs font-medium"
                          >
                            إلغاء
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setConfirmDeleteId(project.id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs font-bold"
                        >
                          <Trash2 size={14} />
                          <span>حذف</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block bg-white border border-[#D8E0E3] rounded-3xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-[#F7F6F0] border-b border-[#D8E0E3] text-[#173B5D] text-sm">
                    <th className="p-4">المشروع</th>
                    <th className="p-4">التصنيف</th>
                    <th className="p-4">الروابط</th>
                    <th className="p-4">مميز</th>
                    <th className="p-4">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D8E0E3]">
                  {projects.map((project) => (
                    <tr key={project.id} className="hover:bg-[#F7F6F0]/50">
                      <td className="p-4 flex items-center gap-3">
                        <div className="relative w-24 aspect-[16/9] rounded-lg overflow-hidden bg-[#F7F6F0] border border-[#D8E0E3] shrink-0 flex items-center justify-center">
                          {project.image_url ? (
                            <Image
                              src={project.image_url}
                              alt={project.title}
                              fill
                              sizes="96px"
                              referrerPolicy="no-referrer"
                              className="object-contain"
                            />
                          ) : (
                            <span className="text-[10px] text-[#687785]">بدون صورة</span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <span className="font-bold text-[#173B5D] block">{project.title}</span>
                          <span className="text-xs text-[#687785]" dir="ltr">/{project.slug}</span>
                        </div>
                      </td>
                      <td className="p-4 text-sm text-[#687785]">{project.category}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2 text-xs">
                          {project.project_url && (
                            <a
                              href={project.project_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#DDF0F6]/70 text-[#173B5D] font-medium hover:bg-[#35B5DC] hover:text-white transition-colors"
                            >
                              <ExternalLink size={12} />
                              <span>الموقع</span>
                            </a>
                          )}
                          {project.github_url && (
                            <a
                              href={project.github_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F7F6F0] border border-[#D8E0E3] text-[#173B5D] font-medium hover:border-[#35B5DC] transition-colors"
                            >
                              <Code2 size={12} />
                              <span>GitHub</span>
                            </a>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        {project.featured && <Star size={18} className="text-amber-500 fill-amber-500" />}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEdit(project)}
                            className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                          >
                            <Edit3 size={16} />
                          </button>
                          {confirmDeleteId === project.id ? (
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleDelete(project.id)}
                                className="px-2.5 py-1 rounded-lg bg-red-600 text-white text-xs font-bold"
                              >
                                تأكيد
                              </button>
                              <button
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-2 py-1 rounded-lg bg-gray-100 text-gray-600 text-xs"
                              >
                                إلغاء
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => setConfirmDeleteId(project.id)}
                              className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
