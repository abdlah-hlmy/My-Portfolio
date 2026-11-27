'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Plus, Trash2, Edit3, X, Check } from 'lucide-react';
import { api } from '@/lib/supabase';
import { Service } from '@/types';

const createEmptyService = (nextOrder = 1): Partial<Service> => ({
  title: '',
  short_description: '',
  description: '',
  target_audience: '',
  icon_name: 'Building2',
  display_order: nextOrder,
  published: true,
  features: []
});

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [featuresList, setFeaturesList] = useState<string[]>([]);
  const [newFeatureInput, setNewFeatureInput] = useState('');
  const [currentService, setCurrentService] = useState<Partial<Service>>(createEmptyService());

  const loadServices = async () => {
    try {
      setLoading(true);
      setErrorMsg('');
      const data = await api.getServices();
      setServices(data);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'تعذر تحميل الخدمات من Supabase');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleAddFeature = () => {
    const trimmed = newFeatureInput.trim();
    if (!trimmed) return;
    setFeaturesList((prev) => [...prev, trimmed]);
    setNewFeatureInput('');
  };

  const handleRemoveFeature = (index: number) => {
    setFeaturesList((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleOpenNew = () => {
    setErrorMsg('');
    const nextOrder =
      services.length > 0 ? Math.max(...services.map((s) => s.display_order || 0)) + 1 : 1;
    setCurrentService(createEmptyService(nextOrder));
    setFeaturesList([]);
    setNewFeatureInput('');
    setIsEditing(true);
  };

  const handleEdit = (service: Service) => {
    setErrorMsg('');
    setCurrentService(service);
    setFeaturesList(service.features || []);
    setNewFeatureInput('');
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;

    const pendingFeature = newFeatureInput.trim();
    const finalFeatures = pendingFeature ? [...featuresList, pendingFeature] : featuresList;

    try {
      setSaving(true);
      setErrorMsg('');
      const saved = await api.saveService({
        ...currentService,
        features: finalFeatures,
      });

      setServices((prev) => {
        const exists = prev.some((s) => s.id === saved.id);
        const next = exists
          ? prev.map((s) => (s.id === saved.id ? saved : s))
          : [...prev, saved];
        return [...next].sort((a, b) => a.display_order - b.display_order);
      });

      setIsEditing(false);
      setNewFeatureInput('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'حدث خطأ أثناء حفظ الخدمة في Supabase');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setErrorMsg('');
      await api.deleteService(id);
      setServices((prev) => prev.filter((s) => s.id !== id));
      setConfirmDeleteId(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'تعذر حذف الخدمة من Supabase');
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B5D]">إدارة الخدمات</h1>
          <p className="text-[#687785] text-xs sm:text-sm mt-1">
            تعديل وإضافة الخدمات مباشرة مع قاعدة بيانات Supabase.
          </p>
        </div>
        <button
          onClick={handleOpenNew}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 bg-[#173B5D] text-white font-bold text-sm rounded-xl hover:bg-[#35B5DC] transition-colors shadow-sm shrink-0"
        >
          <Plus size={18} />
          <span>إضافة خدمة جديدة</span>
        </button>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-medium flex items-center justify-between gap-3">
          <span>{errorMsg}</span>
          <button
            type="button"
            onClick={loadServices}
            className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold shrink-0"
          >
            إعادة المحاولة
          </button>
        </div>
      )}

      {isEditing &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir="rtl"
            className="fixed inset-0 z-[9999] bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setIsEditing(false)}
          >
            <div
              className="bg-white rounded-t-3xl sm:rounded-3xl max-w-xl w-full p-5 sm:p-8 max-h-[90dvh] overflow-y-auto space-y-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3.5 border-b border-[#D8E0E3] sticky top-0 bg-white z-10">
                <h2 className="text-xl sm:text-2xl font-bold text-[#173B5D]">
                  {currentService.id ? 'تعديل الخدمة' : 'إضافة خدمة جديدة'}
                </h2>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="p-2 rounded-xl bg-[#F7F6F0] text-[#687785]"
                  aria-label="إغلاق"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#173B5D] block">عنوان الخدمة *</label>
                  <input
                    type="text"
                    required
                    value={currentService.title || ''}
                    onChange={(e) => setCurrentService({ ...currentService, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#173B5D] block">الوصف المختصر *</label>
                  <input
                    type="text"
                    required
                    value={currentService.short_description || ''}
                    onChange={(e) =>
                      setCurrentService({ ...currentService, short_description: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#173B5D] block">الوصف التفصيلي</label>
                  <textarea
                    rows={3}
                    value={currentService.description || ''}
                    onChange={(e) =>
                      setCurrentService({ ...currentService, description: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#173B5D] block">الجمهور المستهدف</label>
                    <input
                      type="text"
                      value={currentService.target_audience || ''}
                      onChange={(e) =>
                        setCurrentService({ ...currentService, target_audience: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#173B5D] block">الأيقونة</label>
                    <select
                      value={currentService.icon_name || 'Building2'}
                      onChange={(e) =>
                        setCurrentService({ ...currentService, icon_name: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                    >
                      <option value="Building2">شركات ومؤسسات (Building2)</option>
                      <option value="Megaphone">حملات وهبوط (Megaphone)</option>
                      <option value="ShoppingBag">متاجر إلكترونية (ShoppingBag)</option>
                      <option value="Wrench">إدارة وصيانة (Wrench)</option>
                    </select>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#173B5D] block">ما تتضمنه الخدمة</label>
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
                      placeholder="اكتب ميزة واضغط إضافة..."
                      className="w-full px-3.5 py-2.5 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                    />
                    <button
                      type="button"
                      onClick={handleAddFeature}
                      className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#35B5DC] text-white text-xs font-bold hover:bg-[#173B5D] shrink-0"
                    >
                      <Plus size={15} />
                      <span>إضافة</span>
                    </button>
                  </div>

                  {featuresList.length > 0 && (
                    <ul className="space-y-1.5 pt-1">
                      {featuresList.map((feat, idx) => (
                        <li
                          key={idx}
                          className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F7F6F0] border border-[#D8E0E3] text-xs text-[#173B5D]"
                        >
                          <span className="flex items-center gap-2">
                            <Check size={14} className="text-[#35B5DC] shrink-0" />
                            <span>{feat}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveFeature(idx)}
                            className="p-1 text-red-500 hover:bg-red-50 rounded-lg"
                          >
                            <X size={14} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center pt-1">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#173B5D] block">ترتيب العرض</label>
                    <input
                      type="number"
                      min={0}
                      value={currentService.display_order ?? 1}
                      onChange={(e) =>
                        setCurrentService({
                          ...currentService,
                          display_order: parseInt(e.target.value || '0', 10)
                        })
                      }
                      className="w-full px-3.5 py-2 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D]"
                    />
                  </div>

                  <label className="flex items-center gap-2.5 cursor-pointer pt-4">
                    <input
                      type="checkbox"
                      checked={currentService.published ?? true}
                      onChange={(e) =>
                        setCurrentService({ ...currentService, published: e.target.checked })
                      }
                      className="w-4 h-4 accent-[#35B5DC] rounded"
                    />
                    <span className="text-sm font-bold text-[#173B5D]">منشورة في الموقع</span>
                  </label>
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
                      <span>حفظ الخدمة</span>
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
          <span>جاري تحميل الخدمات من Supabase...</span>
        </div>
      ) : services.length === 0 ? (
        <div className="bg-white border border-[#D8E0E3] rounded-2xl p-10 text-center text-sm text-[#687785]">
          لا توجد خدمات مضافة في قاعدة البيانات حالياً.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white border border-[#D8E0E3] p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm flex flex-col justify-between space-y-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-[#173B5D]">{service.title}</h3>
                  {!service.published && (
                    <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 text-[10px] font-bold shrink-0">
                      مخفية
                    </span>
                  )}
                </div>
                <p className="text-[#687785] text-xs sm:text-sm leading-relaxed">
                  {service.short_description}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#D8E0E3]">
                <span className="text-[11px] sm:text-xs font-bold text-[#35B5DC] bg-[#35B5DC]/10 px-3 py-1 rounded-full">
                  {service.target_audience || 'عام'}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleEdit(service)}
                    className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100"
                    aria-label="تعديل الخدمة"
                  >
                    <Edit3 size={16} />
                  </button>
                  {confirmDeleteId === service.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleDelete(service.id)}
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
                      onClick={() => setConfirmDeleteId(service.id)}
                      className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                      aria-label="حذف الخدمة"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
