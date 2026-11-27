import type { Metadata } from 'next';
import { ServicesClient } from '@/components/services/ServicesClient';

export const metadata: Metadata = {
  title: 'خدماتي | حلول الويب للشركات والمشاريع',
  alternates: {
    canonical: '/services',
  },
  description:
    'مواقع تعريفية للشركات، صفحات هبوط للحملات الإعلانية، متاجر إلكترونية بسيطة، وإدارة وتحديث شهري مستمر.',
};

export default function ServicesPage() {
  return <ServicesClient />;
}
