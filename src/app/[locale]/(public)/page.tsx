import type { Metadata } from 'next';
import { HomeClient } from '@/components/home/HomeClient';
import { api } from '@/lib/supabase';

export const revalidate = 60;

type Props = {
  params: Promise<{ locale: 'ar' | 'en' }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEnglish = locale === 'en';

  return {
    title: {
      absolute: isEnglish
        ? 'Abdullah Helmy | Web Designer & Developer'
        : 'عبدالله حلمي | مطور ومصمم مواقع ويب',
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ar: '/ar',
        en: '/en',
      },
    },
    description: isEnglish
      ? 'I build business websites, high-converting landing pages, and online stores for clients in Egypt, the Gulf, and worldwide.'
      : 'أنا عبدالله، بعمل مواقع للناس اللي عندها شغل حقيقي. مواقع تعريفية للشركات، صفحات هبوط إعلانية، ومتاجر إلكترونية لعملاء مصر والخليج وكل الدول.',
  };
}

export default async function HomePage() {
  const [projects, services] = await Promise.all([
    api.getProjects({ publishedOnly: true }),
    api.getServices({ publishedOnly: true }),
  ]);

  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.APP_URL ||
    'https://abdullah-helmy.vercel.app';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: 'عبدالله حلمي',
        alternateName: 'Abdullah Helmy',
        jobTitle: 'Web Designer & Developer',
        url: baseUrl,
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'EG',
        },
        sameAs: [
          'https://github.com/abdlah-hlmy',
          'https://www.linkedin.com/in/abdullah-helmy-640324256',
        ],
      },
      {
        '@type': 'ProfessionalService',
        name: 'Abdullah Helmy — Web Design & Development',
        url: baseUrl,
        description:
          'Web design and development services for businesses in Egypt, the Gulf, and worldwide.',
        areaServed: ['EG', 'SA', 'AE', 'KW', 'QA', 'OM', 'BH', 'Worldwide'],
        provider: {
          '@type': 'Person',
          name: 'Abdullah Helmy',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient projects={projects} services={services} />
    </>
  );
}
