import type { Metadata } from 'next';
import { WorkClient } from '@/components/projects/WorkClient';

type Props = {
  params: Promise<{ locale: 'ar' | 'en' }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEnglish = locale === 'en';

  return {
    title: isEnglish ? 'Work | Selected Projects' : 'شغلي | معرض الأعمال',
    alternates: { canonical: `/${locale}/work` },
    description: isEnglish
      ? 'Explore Abdullah Helmy’s latest website, landing page, and online store projects.'
      : 'استعرض أحدث مشاريع عبدالله حلمي في تصميم وتطوير المواقع التعريفية، صفحات الهبوط، والمتاجر الإلكترونية.',
  };
}

export default function WorkPage() {
  return <WorkClient />;
}
