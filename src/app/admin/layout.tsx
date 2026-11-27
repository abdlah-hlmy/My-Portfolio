'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  FolderKanban,
  Briefcase,
  HelpCircle,
  Settings,
  LogOut,
  Home,
  Menu,
  X
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const isLoginPage = pathname === '/admin/login';
  const [authorized, setAuthorized] = useState(isLoginPage);
  const [logoutError, setLogoutError] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isLoginPage) {
      setAuthorized(true);
      return;
    }

    let active = true;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!active) return;
      setAuthorized(Boolean(session));
      if (!session) router.replace('/admin/login');
    });

    supabase.auth.getSession().then(({ data: { session }, error }) => {
      if (!active) return;
      if (error) {
        console.error('تعذر التحقق من جلسة المشرف:', error);
        router.replace('/admin/login');
        return;
      }
      setAuthorized(Boolean(session));
      if (!session) router.replace('/admin/login');
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [isLoginPage, router]);

  if (isLoginPage) {
    return <div dir="rtl">{children}</div>;
  }

  if (!authorized) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#F7F6F0] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#35B5DC] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const handleLogout = async () => {
    setLogoutError('');
    const { error } = await supabase.auth.signOut();
    if (error) {
      setLogoutError(`تعذر تسجيل الخروج: ${error.message}`);
      return;
    }
    router.push('/admin/login');
  };

  const navItems = [
    { name: 'نظرة عامة', path: '/admin', icon: LayoutDashboard },
    { name: 'إدارة المشاريع', path: '/admin/projects', icon: FolderKanban },
    { name: 'إدارة الخدمات', path: '/admin/services', icon: Briefcase },
    { name: 'الأسئلة الشائعة', path: '/admin/faqs', icon: HelpCircle },
    { name: 'إعدادات الموقع', path: '/admin/settings', icon: Settings },
  ];

  const activeNav = navItems.find((item) => item.path === pathname);

  return (
    <div dir="rtl" className="min-h-screen bg-[#F7F6F0] flex flex-col md:flex-row">
      {/* Mobile Sticky Top Bar with 3-bar Hamburger Button */}
      <header className="md:hidden sticky top-0 z-30 bg-[#173B5D] text-white px-4 py-3.5 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="p-2 -mr-1 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35B5DC]"
            aria-label="فتح قائمة لوحة التحكم"
            aria-expanded={mobileMenuOpen}
          >
            <Menu size={22} />
          </button>
          <div className="min-w-0">
            <h2 className="text-base font-bold leading-tight truncate">
              {activeNav?.name || 'لوحة التحكم'}
            </h2>
            <p className="text-[11px] text-white/70 truncate">عبدالله حلمي</p>
          </div>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white shrink-0 transition-colors"
        >
          <Home size={14} />
          <span>الموقع</span>
        </Link>
      </header>

      {/* Mobile Backdrop Overlay */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px]"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar (Slide-over Drawer on Mobile, Sticky Sidebar on Desktop) */}
      <aside
        className={`fixed md:sticky top-0 right-0 z-50 h-screen w-72 max-w-[85vw] md:w-64 bg-[#173B5D] text-white flex flex-col justify-between p-6 shrink-0 transition-transform duration-300 ease-out shadow-xl md:shadow-none ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'
        }`}
      >
        <div className="space-y-6 overflow-y-auto">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10 md:border-b-0 md:pb-0">
            <div className="space-y-1">
              <h2 className="text-xl font-bold">لوحة التحكم</h2>
              <p className="text-xs text-white/70">عبدالله حلمي - Admin</p>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="إغلاق القائمة"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-colors ${
                    isActive
                      ? 'bg-[#35B5DC] text-white shadow-sm'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-white/10 space-y-2 shrink-0">
          {logoutError && <p role="alert" className="text-xs text-red-300">{logoutError}</p>}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-white/80 hover:bg-white/10 text-sm font-medium transition-colors"
          >
            <Home size={18} />
            <span>عرض الموقع الحي</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-red-300 hover:bg-red-500/20 text-sm font-medium transition-colors"
          >
            <LogOut size={18} />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow min-w-0 w-full p-4 sm:p-6 lg:p-10 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}
