import type { Metadata } from 'next';
import { WorkClient } from '@/components/projects/WorkClient';
import { api } from '@/lib/supabase';
import { Project } from '@/types';

export const revalidate = 60;

type Props = {
  params: Promise<{ locale: 'ar' | 'en' }>;
};

function languageAlternates(path: string) {
  return {
    ar: `/ar${path}`,
    en: `/en${path}`,
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEnglish = locale === 'en';

  return {
    title: isEnglish ? 'Work | Selected Projects' : 'شغلي | معرض الأعمال',
    alternates: {
      canonical: `/${locale}/work`,
      languages: languageAlternates('/work'),
    },
    description: isEnglish
      ? 'Explore Abdullah Helmy’s latest website, landing page, and online store projects.'
      : 'استعرض أحدث مشاريع عبدالله حلمي في تصميم وتطوير المواقع التعريفية، صفحات الهبوط، والمتاجر الإلكترونية.',
  };
}

export default async function WorkPage() {
  const projects: Project[] = await api.getProjects({ publishedOnly: true });

  return <WorkClient projects={projects} />;
}
