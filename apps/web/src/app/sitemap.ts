import type { MetadataRoute } from 'next';

import { liveGames } from '@/lib/catalog/games';
import { routing } from '@/i18n/routing';
import { siteUrl } from '@/lib/site';

const pages = ['', '/games', '/community', '/leaderboard'];

// Turkish stays on clean URLs and English is prefixed, as in the routing config.
function localized(path: string): string {
  return `${siteUrl}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...pages, ...liveGames.map((game) => `/games/${game.slug}`)];
  return paths.map((path) => ({
    url: localized(path),
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((locale) => [
          locale,
          localized(locale === routing.defaultLocale ? path : `/${locale}${path}`),
        ]),
      ),
    },
  }));
}
