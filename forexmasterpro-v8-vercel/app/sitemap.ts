import type { MetadataRoute } from 'next';
import { ALL_LESSONS } from '@/lib/academy';
import { ASSESSMENTS } from '@/lib/academy/assessments';
import { CALCULATORS } from '@/lib/calculators';
import { REPLAY_EXERCISES } from '@/lib/replay-exercises';

const BASE = 'https://forexmasterprofx.com';

export default function sitemap(): MetadataRoute.Sitemap {
  // Public, indexable pages only. /welcome (member onboarding), /dashboard,
  // /admin and /api are deliberately excluded — see robots.ts.
  const pages = [
    '', '/start-here', '/academy', '/strategy', '/results', '/journal',
    '/community', '/pricing', '/partners', '/reviews', '/about',
    '/tools', '/tools/tradingview', '/tools/luxalgo-sessions',
    '/brokers', '/brokers/ic-markets', '/brokers/vantage',
    '/prop-firms', '/prop-firms/ftmo', '/prop-firms/blue-guardian',
    '/prop-firms/the-5ers',
    '/calculators', '/programme', '/replay', '/certificate', '/privacy',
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
    ...ASSESSMENTS.map((a) => ({
      url: `${BASE}/academy/assessment/${a.id}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
    ...CALCULATORS.map((c) => ({
      url: `${BASE}/calculators/${c.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    ...REPLAY_EXERCISES.map((e) => ({
      url: `${BASE}/replay/${e.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
