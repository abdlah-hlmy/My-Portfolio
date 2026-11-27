import type { Metadata } from 'next';
import { HomeClient } from '@/components/home/HomeClient';

export const metadata: Metadata = {
  title: {
    absolute: 'عبدالله حلمي | مطور ومصمم مواقع ويب',
  },
  alternates: {
    canonical: '/',
  },
  description:
    'أنا عبدالله، بعمل مواقع للناس اللي عندها شغل حقيقي. مواقع تعريفية للشركات، صفحات هبوط إعلانية، ومتاجر إلكترونية لعملاء مصر والخليج وكل الدول.',
};

export default function HomePage() {
  return <HomeClient />;
}
