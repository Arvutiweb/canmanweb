import { MetadataRoute } from 'next';
import { getAllBlogSlugs } from '@/data/blog';

type ChangeFrequency = 'weekly' | 'monthly' | 'always' | 'hourly' | 'daily' | 'yearly' | 'never';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://canman.eu';

  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/pood',
    '/teenused',
    '/blog',
    '/kontakt',
    '/meist',
    '/hinnakiri',
    '/arikliendile',
    '/ostujuhend',
    '/kkk',
    '/arvutiopetus',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as ChangeFrequency,
    priority: route === '' ? 1 : 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = getAllBlogSlugs().map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly' as ChangeFrequency,
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes];
}