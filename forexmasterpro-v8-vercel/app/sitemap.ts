import type { MetadataRoute } from 'next';
import { ALL_LESSONS } from '@/lib/academy';

const BASE = 'https://forexmasterprofx.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '', '/academy', '/strategy', '/results', '/journal',
    '/community', '/pricing', '/partners', '/reviews',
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
