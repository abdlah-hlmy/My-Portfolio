'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Plus, Trash2, Edit3, X } from 'lucide-react';
import { api } from '@/lib/supabase';
import { Faq } from '@/types';

export default function AdminFaqsPage() {
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [currentFaq, setCurrentFaq] = useState<Partial<Faq>>({ question: '', answer: '' });

  const loadFaqs = async () => {
    const data = await api.getFaqs();
    setFaqs(data);
  };

  useEffect(() => {
    loadFaqs();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.saveFaq(currentFaq);
    setIsEditing(false);
    loadFaqs();
  };

  const handleDelete = async (id: string) => {
    await api.deleteFaq(id);
    setConfirmDeleteId(null);
    loadFaqs();
  };

  return (
    <div className="space-y-6 sm:space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173B5D]">إدارة الأسئلة الشائعة</h1>
          <p className="text-[#687785] text-xs sm:text-sm mt-1">تعديل وإضافة الأسئلة الشائعة وإجاباتها.</p>
        </div>
        <button
          onClick={() => { setCurrentFaq({ question: '', answer: '' }); setIsEditing(true); }}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 bg-[#173B5D] text-white font-bold text-sm rounded-xl hover:bg-[#35B5DC] transition-colors shadow-sm shrink-0"
        >
          <Plus size={18} />
          <span>إضافة سؤال جديد</span>
        </button>
      </div>

      {isEditing &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            dir="rtl"
            className="fixed inset-0 z-[9999] bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setIsEditing(false)}
          >
            <div
              className="bg-white rounded-t-3xl sm:rounded-3xl max-w-xl w-full p-5 sm:p-8 max-h-[92dvh] overflow-y-auto space-y-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="flex items-center justify-between pb-3.5 border-b border-[#D8E0E3] sticky top-0 bg-white z-10">
              <h2 className="text-xl sm:text-2xl font-bold text-[#173B5D]">
                {currentFaq.id ? 'تعديل سؤال' : 'إضافة سؤال جديد'}
              </h2>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="p-2 rounded-xl bg-[#F7F6F0] text-[#687785] hover:text-[#173B5D]"
                aria-label="إغلاق"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#173B5D] block">السؤال *</label>
                <input
                  type="text"
                  required
                  value={currentFaq.question || ''}
                  onChange={(e) => setCurrentFaq({ ...currentFaq, question: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#173B5D] block">الإجابة *</label>
                <textarea
                  rows={4}
                  required
                  value={currentFaq.answer || ''}
                  onChange={(e) => setCurrentFaq({ ...currentFaq, answer: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-sm text-[#173B5D] focus:outline-none focus:border-[#35B5DC]"
                ></textarea>
              </div>

              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-4 border-t border-[#D8E0E3]">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-[#D8E0E3] text-[#687785] font-bold text-sm"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#173B5D] text-white font-bold text-sm hover:bg-[#35B5DC]"
                >
                  حفظ
                </button>
              </div>
            </form>
          </div>
        </div>,
          document.body
        )}

      <div className="space-y-3 sm:space-y-4">
        {faqs.map((faq) => (
          <div key={faq.id} className="bg-white border border-[#D8E0E3] p-4 sm:p-6 rounded-2xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-[#173B5D] leading-snug">{faq.question}</h3>
              <p className="text-[#687785] text-xs sm:text-sm leading-relaxed">{faq.answer}</p>
            </div>
            <div className="flex items-center justify-end gap-2 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#D8E0E3]/60 shrink-0">
              <button
                onClick={() => { setCurrentFaq(faq); setIsEditing(true); }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 text-xs font-bold"
              >
                <Edit3 size={15} />
                <span className="sm:hidden">تعديل</span>
              </button>
              {confirmDeleteId === faq.id ? (
                <div className="flex items-center gap-1.5">
                  <button onClick={() => handleDelete(faq.id)} className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold">تأكيد</button>
                  <button onClick={() => setConfirmDeleteId(null)} className="px-2.5 py-1.5 rounded-lg bg-gray-100 text-gray-600 text-xs font-medium">إلغاء</button>
                </div>
              ) : (
                <button
                  onClick={() => setConfirmDeleteId(faq.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 sm:p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-xs font-bold"
                >
                  <Trash2 size={15} />
                  <span className="sm:hidden">حذف</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
