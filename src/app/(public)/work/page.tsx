import type { Metadata } from 'next';
import { WorkClient } from '@/components/projects/WorkClient';

export const metadata: Metadata = {
  title: 'شغلي | معرض الأعمال',
  alternates: {
    canonical: '/work',
  },
  description:
    'استعرض أحدث مشاريع عبدالله حلمي في تصميم وتطوير المواقع التعريفية، صفحات الهبوط، والمتاجر الإلكترونية.',
};

export default function WorkPage() {
  return <WorkClient />;
}
