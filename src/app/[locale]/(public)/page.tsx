import type { Metadata } from 'next';
import { HomeClient } from '@/components/home/HomeClient';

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
    },
    description: isEnglish
      ? 'I build business websites, high-converting landing pages, and online stores for clients in Egypt, the Gulf, and worldwide.'
      : 'أنا عبدالله، بعمل مواقع للناس اللي عندها شغل حقيقي. مواقع تعريفية للشركات، صفحات هبوط إعلانية، ومتاجر إلكترونية لعملاء مصر والخليج وكل الدول.',
  };
}

export default function HomePage() {
  return <HomeClient />;
}
