import type { Metadata } from 'next';
import { ContactClient } from '@/components/contact/ContactClient';

type Props = {
  params: Promise<{ locale: 'ar' | 'en' }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEnglish = locale === 'en';

  return {
    title: isEnglish ? 'Contact | Start Your Project' : 'تواصل معنا | ابدأ مشروعك الآن',
    alternates: { canonical: `/${locale}/contact` },
    description: isEnglish
      ? 'Contact Abdullah Helmy by WhatsApp or email to start your professional website.'
      : 'تواصل مع عبدالله حلمي عبر الواتساب أو البريد الإلكتروني لتنفيذ موقعك الاحترافي لعملاء مصر والخليج وكل الدول.',
  };
}

export default function ContactPage() {
  return <ContactClient />;
}
