import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/cart/', '/checkout/'],
    },
    sitemap: 'https://canman.eu/sitemap.xml',
    host: 'https://canman.eu',
  };
}