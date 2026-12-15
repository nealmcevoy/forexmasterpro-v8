import type { MetadataRoute } from 'next';
import { ALL_LESSONS } from '@/lib/academy';

const BASE = 'https://forexmasterprofx.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '', '/start-here', '/academy', '/strategy', '/results', '/journal',
    '/community', '/pricing', '/partners', '/reviews', '/about',
    '/tools', '/tools/tradingview', '/tools/luxalgo-sessions',
    '/brokers', '/brokers/ic-markets', '/brokers/vantage',
    '/prop-firms', '/prop-firms/ftmo', '/prop-firms/blue-guardian',
    '/prop-firms/the-5ers',
  ];
  return [
    ...pages.map((path) => ({
      url: `${BASE}${path}`,
      changeFrequency: 'weekly' as const,
      priority: path === '' ? 1 : 0.8,
    })),
    ...ALL_LESSONS.map((r) => ({
      url: `${BASE}/academy/${r.lesson.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
