import type { MetadataRoute } from 'next';
import { api } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      process.env.APP_URL ||
      'https://abdullah-helmy.vercel.app/'
  ).origin;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/ar`, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/en`, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/ar/work`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/en/work`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/ar/services`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/en/services`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/ar/contact`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/en/contact`, changeFrequency: 'monthly', priority: 0.85 },
  ];

  let projects: Awaited<ReturnType<typeof api.getProjects>> = [];
  try {
    projects = await api.getProjects({ publishedOnly: true });
  } catch {
    projects = [];
  }
  const projectRoutes: MetadataRoute.Sitemap = (['ar', 'en'] as const).flatMap((locale) =>
    projects.map((project) => ({
      url: `${baseUrl}/${locale}/work/${project.slug}`,
      lastModified: new Date(project.updated_at || project.created_at),
      changeFrequency: 'monthly',
      priority: 0.75,
    }))
  );

  return [...staticRoutes, ...projectRoutes];
}
