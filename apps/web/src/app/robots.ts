import type { MetadataRoute } from 'next';

import { siteUrl } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Account, admin and API screens are not for search results.
        disallow: ['/admin', '/en/admin', '/api/', '/play/', '/en/play/'],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
