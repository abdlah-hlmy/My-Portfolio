'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, Mail, ArrowRight, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { api, initialSettings, supabase } from '@/lib/supabase';

export default function AdminLoginPage() {
  const [email, setEmail] = useState(initialSettings.email);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    api.getSettings().then((settings) => setEmail(settings.email));
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError('البريد الإلكتروني أو كلمة المرور غير صحيحة.');
        return;
      }

      router.replace('/admin');
    } catch (err) {
      setError(
        err instanceof Error
          ? `تعذر تسجيل الدخول: ${err.message}`
          : 'تعذر تسجيل الدخول. حاول مرة أخرى.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 paper-bg">
      <div className="max-w-md w-full bg-white/95 border border-[#D8E0E3] p-6 sm:p-8 rounded-2xl sm:rounded-3xl shadow-lg space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-xl sm:text-2xl font-bold text-[#173B5D]">لوحة تحكم المشرف</h1>
          <p className="text-xs sm:text-sm text-[#687785]">أدخل بيانات الاعتماد للوصول إلى لوحة التحكم</p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl flex items-center gap-2">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-[#173B5D]">البريد الإلكتروني</label>
            <div className="relative">
              <Mail className="absolute right-3.5 top-3.5 text-[#687785]" size={18} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                dir="ltr"
                className="w-full pl-4 pr-11 py-3 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-[#173B5D] text-sm text-right focus:outline-none focus:border-[#35B5DC]"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#173B5D]">كلمة المرور</label>
            <div className="relative">
              <Lock className="absolute right-3.5 top-3.5 text-[#687785]" size={18} />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                className="w-full pl-11 pr-11 py-3 bg-[#F7F6F0] border border-[#D8E0E3] rounded-xl text-[#173B5D] text-sm focus:outline-none focus:border-[#35B5DC]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                aria-pressed={showPassword}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#687785] hover:text-[#173B5D]"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-[#173B5D] text-white font-bold hover:bg-[#35B5DC] transition-colors shadow-sm"
          >
            {loading ? 'جارٍ تسجيل الدخول...' : 'تسجيل الدخول'}
          </button>
        </form>

        <div className="text-center pt-2">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-[#687785] hover:text-[#173B5D]">
            <ArrowRight size={14} />
            <span>العودة للموقع الرئيسي</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
