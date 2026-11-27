import { createClient } from '@supabase/supabase-js';
import { Project, Service, Faq, ContactMessage, SiteSettings } from '../types';

const DEFAULT_SUPABASE_URL = 'https://ahljxwyrildoahkfeagb.supabase.co';
const DEFAULT_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_W888Wpqwh9IuiKLS0mqODw_MwshyRxe';

const envUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const envKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

const supabaseUrl =
  envUrl && !envUrl.includes('your-project-id') ? envUrl : DEFAULT_SUPABASE_URL;
const supabaseAnonKey =
  envKey &&
  envKey !== 'your-supabase-anon-key' &&
  envKey !== 'your-supabase-publishable-key'
    ? envKey
    : DEFAULT_SUPABASE_PUBLISHABLE_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const initialFaqs: Faq[] = [
  {
    id: '1',
    question: 'بتسلم في قد إيه؟',
    answer: 'غالباً من 5 لـ 7 أيام أو اكتر حسب الحجم',
    display_order: 1,
    published: true
  },
  {
    id: '2',
    question: 'بشتغل مع عملاء برا مصر؟',
    answer: 'أيوه، أونلاين وبعقود واضحة',
    display_order: 2,
    published: true
  },
  {
    id: '3',
    question: 'فيه إدارة شهرية؟',
    answer: 'أيوه، باقة شهرية للمحتوى والصيانة',
    display_order: 3,
    published: true
  }
];

export const initialSettings: SiteSettings = {
  site_name: 'عبدالله حلمي',
  tagline: 'مطور ومصمم مواقع ويب',
  hero_title: 'أنا عبدالله، بعمل مواقع للناس اللي عندها شغل حقيقي.',
  hero_subtitle:
    'مواقع تعريفية وصفحات هبوط ومتاجر إلكترونية، بأحدث أدوات الويب، وبمساعدة الذكاء الاصطناعي لزيادة الإنتاجية.',
  availability_badge: 'متاح لمشاريع جديدة',
  whatsapp_number: '+201559189500',
  email: 'abdlahhlmy2@gmail.com',
  github_url: 'https://github.com/abdlah-hlmy',
  linkedin_url: 'https://www.linkedin.com/in/abdlah-hlmy-640324256/',
  stats_projects: '+10',
  stats_sectors: '4',
  stats_delivery: '7',
  stats_support: 'دعم ومتابعة',
  footer_bio:
    'مطوّر مستقل من مصر، بشتغل مع عملاء في مصر والخليج وكل الدول، وبيهمني موقع يجيب نتيجة مش بس شكل.'
};

// Safe SSR + Browser LocalStorage Helpers (used only for FAQs & Settings, not Projects/Services)
const STORAGE_PREFIX = 'abdullah_portfolio_next_v3_';

const getStorageData = <T>(key: string, initial: T): T => {
  if (typeof window === 'undefined') return initial;
  try {
    const item = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    return item ? JSON.parse(item) : initial;
  } catch {
    return initial;
  }
};

const setStorageData = <T>(key: string, data: T): void => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(data));
  } catch (e) {
    console.error(e);
  }
};

const sanitizeSafeUrl = (value?: string): string => {
  const trimmed = (value || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return trimmed;
    }
    return '';
  } catch {
    return '';
  }
};

const normalizeProject = (row: Record<string, unknown>): Project => ({
  id: String(row.id || ''),
  title: String(row.title || ''),
  short_description: String(row.short_description || ''),
  description: String(row.description || ''),
  category: String(row.category || 'موقع تعريفي'),
  image_url: String(row.image_url || ''),
  project_url: String(row.project_url || ''),
  github_url: String(row.github_url || ''),
  slug: String(row.slug || ''),
  featured: Boolean(row.featured),
  published: row.published === undefined ? true : Boolean(row.published),
  display_order: Number(row.display_order ?? 0),
  technologies: Array.isArray(row.technologies) ? row.technologies.map(String) : [],
  features: Array.isArray(row.features) ? row.features.map(String) : [],
  build_process: String(row.build_process || ''),
  client_name: String(row.client_name || ''),
  duration: String(row.duration || ''),
  role: String(row.role || ''),
  problem: String(row.problem || ''),
  solution: String(row.solution || ''),
  additional_images: Array.isArray(row.additional_images) ? row.additional_images.map(String) : [],
  created_at: String(row.created_at || new Date().toISOString()),
  updated_at: String(row.updated_at || row.created_at || new Date().toISOString()),
});

const normalizeService = (row: Record<string, unknown>): Service => ({
  id: String(row.id || ''),
  title: String(row.title || ''),
  short_description: String(row.short_description || ''),
  description: String(row.description || ''),
  features: Array.isArray(row.features) ? row.features.map(String) : [],
  target_audience: String(row.target_audience || ''),
  icon_name: String(row.icon_name || 'Building2'),
  display_order: Number(row.display_order ?? 0),
  published: row.published === undefined ? true : Boolean(row.published),
});

const formatSupabaseError = (
  error: { code?: string; message?: string; details?: string | null },
  fallback: string
): string => {
  const code = error.code || '';
  const msg = error.message || '';
  if (code === 'PGRST002' || msg.toLowerCase().includes('schema cache')) {
    return 'خدمة Data API في Supabase لم تقرأ الجداول بعد (خطأ PGRST002). افتح Project Settings → Data API وتأكد من تفعيل schema "public" في Exposed schemas ثم شغّل /supabase/fix-api-cache.sql أو اضغط Restart project.';
  }
  if (code === '42P01' || code === 'PGRST205') {
    return 'الجدول غير موجود في Supabase. تأكد من تشغيل /supabase/schema.sql في SQL Editor.';
  }
  if (
    code === '42501' ||
    msg.toLowerCase().includes('row-level security') ||
    msg.toLowerCase().includes('permission denied')
  ) {
    return 'صلاحيات الوصول (RLS) تمنع هذه العملية. تأكد من تشغيل سياسات الصلاحيات في /supabase/schema.sql.';
  }
  return msg || fallback;
};

export const api = {
  // =========================================================================
  // Projects (Direct Supabase — No Static Fallback)
  // =========================================================================
  async getProjects(options?: { publishedOnly?: boolean }): Promise<Project[]> {
    let query = supabase
      .from('projects')
      .select('*')
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: false });

    if (options?.publishedOnly) {
      query = query.eq('published', true);
    }

    const { data, error } = await query;
    if (error) {
      throw new Error(formatSupabaseError(error, 'تعذر تحميل المشاريع من Supabase'));
    }
    return (data || []).map((row) => normalizeProject(row as Record<string, unknown>));
  },

  async getProjectBySlug(slug: string): Promise<Project | null> {
    const normalizedSlug =
      slug === 'financial-services'
        ? 'sadad-muyassar'
        : slug === 'laqta-gallery'
        ? 'lakta-gallery'
        : slug;

    const slugs = normalizedSlug === slug ? [slug] : [normalizedSlug, slug];

    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .in('slug', slugs)
      .limit(1)
      .maybeSingle();

    if (error) {
      throw new Error(formatSupabaseError(error, 'تعذر تحميل تفاصيل المشروع من Supabase'));
    }

    return data ? normalizeProject(data as Record<string, unknown>) : null;
  },

  async saveProject(project: Partial<Project>): Promise<Project> {
    const cleanTitle = (project.title || '').trim();
    if (!cleanTitle) {
      throw new Error('عنوان المشروع مطلوب');
    }

    const cleanSlug =
      (project.slug || '').trim() ||
      cleanTitle
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-') ||
      `project-${Date.now()}`;

    const payload = {
      title: cleanTitle,
      short_description: (project.short_description || '').trim(),
      description: (project.description || '').trim(),
      category: (project.category || 'موقع تعريفي').trim(),
      image_url: sanitizeSafeUrl(project.image_url),
      project_url: sanitizeSafeUrl(project.project_url),
      github_url: sanitizeSafeUrl(project.github_url),
      slug: cleanSlug,
      featured: Boolean(project.featured),
      published: project.published ?? true,
      display_order: Number(project.display_order ?? 1),
      technologies: (project.technologies || []).map((t) => t.trim()).filter(Boolean),
      features: (project.features || []).map((f) => f.trim()).filter(Boolean),
      build_process: (project.build_process || '').trim(),
      client_name: (project.client_name || '').trim(),
      duration: (project.duration || '').trim(),
      role: (project.role || '').trim(),
      problem: (project.problem || '').trim(),
      solution: (project.solution || '').trim(),
      additional_images: (project.additional_images || []).map((u) => sanitizeSafeUrl(u)).filter(Boolean),
    };

    if (project.id) {
      const { data, error } = await supabase
        .from('projects')
        .update(payload)
        .eq('id', project.id)
        .select()
        .single();

      if (error) {
        throw new Error(formatSupabaseError(error, 'تعذر تحديث المشروع في Supabase'));
      }
      return normalizeProject(data as Record<string, unknown>);
    }

    const { data, error } = await supabase
      .from('projects')
      .insert(payload)
      .select()
      .single();

    if (error) {
      throw new Error(formatSupabaseError(error, 'تعذر إضافة المشروع إلى Supabase'));
    }
    return normalizeProject(data as Record<string, unknown>);
  },

  async deleteProject(id: string): Promise<void> {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) {
      throw new Error(formatSupabaseError(error, 'تعذر حذف المشروع من Supabase'));
    }
  },

  // =========================================================================
  // Services (Direct Supabase — No Static Fallback)
  // =========================================================================
  async getServices(options?: { publishedOnly?: boolean }): Promise<Service[]> {
    let query = supabase
      .from('services')
      .select('*')
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: true });

    if (options?.publishedOnly) {
      query = query.eq('published', true);
    }

    const { data, error } = await query;
    if (error) {
      throw new Error(formatSupabaseError(error, 'تعذر تحميل الخدمات من Supabase'));
    }
    return (data || []).map((row) => normalizeService(row as Record<string, unknown>));
  },

  async saveService(service: Partial<Service>): Promise<Service> {
    const cleanTitle = (service.title || '').trim();
    if (!cleanTitle) {
      throw new Error('عنوان الخدمة مطلوب');
    }

    const payload = {
      title: cleanTitle,
      short_description: (service.short_description || '').trim(),
      description: (service.description || '').trim(),
      features: (service.features || []).map((f) => f.trim()).filter(Boolean),
      target_audience: (service.target_audience || '').trim(),
      icon_name: (service.icon_name || 'Building2').trim(),
      display_order: Number(service.display_order ?? 1),
      published: service.published ?? true,
    };

    if (service.id) {
      const { data, error } = await supabase
        .from('services')
        .update(payload)
        .eq('id', service.id)
        .select()
        .single();

      if (error) {
        throw new Error(formatSupabaseError(error, 'تعذر تحديث الخدمة في Supabase'));
      }
      return normalizeService(data as Record<string, unknown>);
    }

    const { data, error } = await supabase
      .from('services')
      .insert(payload)
      .select()
      .single();

    if (error) {
      throw new Error(formatSupabaseError(error, 'تعذر إضافة الخدمة إلى Supabase'));
    }
    return normalizeService(data as Record<string, unknown>);
  },

  async deleteService(id: string): Promise<void> {
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (error) {
      throw new Error(formatSupabaseError(error, 'تعذر حذف الخدمة من Supabase'));
    }
  },

  // =========================================================================
  // FAQs & Site Settings (Local storage — Supabase holds Projects & Services only)
  // =========================================================================
  async getFaqs(): Promise<Faq[]> {
    return getStorageData('faqs', initialFaqs);
  },

  async saveFaq(faq: Partial<Faq>): Promise<void> {
    const faqs = await this.getFaqs();
    let updated: Faq[];
    if (faq.id) {
      updated = faqs.map((f) => (f.id === faq.id ? ({ ...f, ...faq } as Faq) : f));
    } else {
      updated = [
        ...faqs,
        {
          id: Date.now().toString(),
          question: faq.question || '',
          answer: faq.answer || '',
          display_order: faqs.length + 1,
          published: true
        }
      ];
    }
    setStorageData('faqs', updated);
  },

  async deleteFaq(id: string): Promise<void> {
    const faqs = await this.getFaqs();
    setStorageData('faqs', faqs.filter((f) => f.id !== id));
  },

  async getMessages(): Promise<ContactMessage[]> {
    return getStorageData('messages', []);
  },

  async saveMessage(
    msg: Omit<ContactMessage, 'id' | 'created_at' | 'status'>
  ): Promise<ContactMessage> {
    const messages = await this.getMessages();
    const newMsg: ContactMessage = {
      ...msg,
      id: Date.now().toString(),
      status: 'unread',
      created_at: new Date().toISOString()
    };
    setStorageData('messages', [newMsg, ...messages]);
    return newMsg;
  },

  async updateMessageStatus(
    id: string,
    status: 'unread' | 'read' | 'replied'
  ): Promise<void> {
    const messages = await this.getMessages();
    setStorageData(
      'messages',
      messages.map((m) => (m.id === id ? { ...m, status } : m))
    );
  },

  async deleteMessage(id: string): Promise<void> {
    const messages = await this.getMessages();
    setStorageData('messages', messages.filter((m) => m.id !== id));
  },

  async getSettings(): Promise<SiteSettings> {
    const data = getStorageData('settings', initialSettings);
    if (!data.github_url || data.github_url === 'https://github.com') {
      data.github_url = initialSettings.github_url;
    }
    if (!data.linkedin_url || data.linkedin_url === 'https://linkedin.com') {
      data.linkedin_url = initialSettings.linkedin_url;
    }
    return data;
  },

  async saveSettings(settings: SiteSettings): Promise<void> {
    setStorageData('settings', settings);
  }
};
