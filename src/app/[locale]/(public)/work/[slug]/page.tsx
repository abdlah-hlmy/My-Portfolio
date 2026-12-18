import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectDetailClient } from '@/components/projects/ProjectDetailClient';
import { api, initialSettings } from '@/lib/supabase';
import { getProjectMetadata } from '@/lib/project-metadata';
import { Project } from '@/types';

type Props = {
  params: Promise<{ locale: 'ar' | 'en'; slug: string }>;
};

export const revalidate = 60;

const locales = ['ar', 'en'] as const;

function languageAlternates(slug: string) {
  return {
    ar: `/ar/work/${slug}`,
    en: `/en/work/${slug}`,
  };
}

export async function generateStaticParams() {
  const projects = await api.getProjects({ publishedOnly: true });

  return locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = await api.getProjectBySlug(slug);

  if (!project || !project.published) {
    return {
      title: locale === 'en' ? 'Project details' : 'تفاصيل المشروع',
      description:
        locale === 'en'
          ? 'Explore this project in Abdullah Helmy’s portfolio.'
          : 'استعراض تفاصيل المشروع في معرض أعمال عبدالله حلمي.',
      alternates: {
        canonical: `/${locale}/work/${slug}`,
        languages: languageAlternates(slug),
      },
    };
  }

  const description =
    getProjectMetadata(project, locale).short_description ||
    (locale === 'en'
      ? 'Explore this project in Abdullah Helmy’s portfolio.'
      : 'استعراض تفاصيل المشروع في معرض أعمال عبدالله حلمي.');
  const { title } = getProjectMetadata(project, locale);

  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/work/${project.slug}`,
      languages: languageAlternates(project.slug),
    },
    openGraph: {
      type: 'article',
      title: `${title} | ${locale === 'en' ? 'Abdullah Helmy' : 'عبدالله حلمي'}`,
      description,
      locale: locale === 'en' ? 'en_US' : 'ar_EG',
      images: project.image_url ? [project.image_url] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${locale === 'en' ? 'Abdullah Helmy' : 'عبدالله حلمي'}`,
      description,
      images: project.image_url ? [project.image_url] : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  const initialProject: Project | null = await api.getProjectBySlug(slug);

  if (!initialProject || !initialProject.published) {
    notFound();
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
      <ProjectDetailClient project={initialProject} settings={initialSettings} />
    </>
  );
}
