import type { Metadata } from 'next';
import { ContactClient } from '@/components/contact/ContactClient';

export const metadata: Metadata = {
  title: 'تواصل معنا | ابدأ مشروعك الآن',
  alternates: {
    canonical: '/contact',
  },
  description:
    'تواصل مع عبدالله حلمي عبر الواتساب أو البريد الإلكتروني لتنفيذ موقعك الاحترافي لعملاء مصر والخليج وكل الدول.',
};

export default function ContactPage() {
  return <ContactClient />;
}
