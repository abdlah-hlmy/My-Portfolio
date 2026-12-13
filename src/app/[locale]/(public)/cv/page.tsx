import type { Metadata } from 'next';
import { CVViewer } from '@/components/home/CVViewer';

type Props = {
  params: Promise<{ locale: 'ar' | 'en' }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEnglish = locale === 'en';

  return {
    title: isEnglish ? 'Curriculum Vitae' : 'السيرة الذاتية',
    alternates: {
      canonical: `/${locale}/cv`,
    },
  };
}

export default function CVPage() {
  return <CVViewer />;
}
