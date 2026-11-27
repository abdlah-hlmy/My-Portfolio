import type { Metadata } from 'next';
import { ProjectDetailClient } from '@/components/projects/ProjectDetailClient';
import { api } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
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
        canonical: `/work/${project.slug}`,
      },
      openGraph: {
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
  const { slug } = await params;
  let initialProject = null;
  try {
    initialProject = await api.getProjectBySlug(slug);
  } catch {
    initialProject = null;
  }

  return <ProjectDetailClient slug={slug} initialProject={initialProject} />;
}
