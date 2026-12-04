import type { Metadata } from 'next';
import { ProjectDetailClient } from '@/components/projects/ProjectDetailClient';
import { api } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

type Props = {
  params: Promise<{ locale: 'ar' | 'en'; slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  try {
    const project = await api.getProjectBySlug(slug);

    if (!project) {
      return {
        title: 'تفاصيل المشروع',
        description: 'استعراض تفاصيل المشروع في معرض أعمال عبدالله حلمي.',
      };
    }

    return {
      title: project.title,
      description: project.short_description,
      alternates: {
        canonical: `/${locale}/work/${project.slug}`,
      },
      openGraph: {
        type: 'article',
        title: `${project.title} | عبدالله حلمي`,
        description: project.short_description,
        images: project.image_url ? [project.image_url] : undefined,
      },
      twitter: {
        card: 'summary_large_image',
        title: `${project.title} | عبدالله حلمي`,
        description: project.short_description,
        images: project.image_url ? [project.image_url] : undefined,
      },
    };
  } catch {
    return {
      title: 'تفاصيل المشروع',
      description: 'استعراض تفاصيل المشروع في معرض أعمال عبدالله حلمي.',
    };
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  let initialProject = null;
  try {
    initialProject = await api.getProjectBySlug(slug);
  } catch {
    initialProject = null;
  }

  const jsonLd = initialProject
    ? {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: initialProject.title,
        description: initialProject.short_description,
        url: `${process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL || 'https://abdullah-helmy.vercel.app'}/${locale}/work/${initialProject.slug}`,
        image: initialProject.image_url || undefined,
        creator: {
          '@type': 'Person',
          name: 'عبدالله حلمي',
          url: process.env.NEXT_PUBLIC_SITE_URL || 'https://abdullah-helmy.vercel.app',
        },
      }
    : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <ProjectDetailClient slug={slug} initialProject={initialProject} />
    </>
  );
}
