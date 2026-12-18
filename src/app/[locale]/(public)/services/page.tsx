import type { Metadata } from 'next';
import { ServicesClient } from '@/components/services/ServicesClient';
import { api, initialSettings } from '@/lib/supabase';
import { Service } from '@/types';

export const revalidate = 60;

type Props = {
  params: Promise<{ locale: 'ar' | 'en' }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEnglish = locale === 'en';

  return {
    title: isEnglish ? 'Services | Web Solutions' : 'خدماتي | حلول الويب للشركات والمشاريع',
    alternates: {
      canonical: `/${locale}/services`,
      languages: {
        ar: '/ar/services',
        en: '/en/services',
      },
    },
    description: isEnglish
      ? 'Business websites, advertising landing pages, online stores, and ongoing monthly support.'
      : 'مواقع تعريفية للشركات، صفحات هبوط للحملات الإعلانية، متاجر إلكترونية وإدارة وتحديث شهري مستمر.',
  };
}

export default async function ServicesPage() {
  const services: Service[] = await api.getServices({ publishedOnly: true });

  return <ServicesClient services={services} settings={initialSettings} />;
}
