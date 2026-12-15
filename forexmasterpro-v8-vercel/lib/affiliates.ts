// ForexMasterProFX — central affiliate configuration (Phase 1).
// SINGLE SOURCE OF TRUTH for every partner placement on the site.
// To update a link, change it here and every page updates automatically.
//
// Rules:
// - affiliateUrl: null means NO affiliate relationship exists yet.
//   Pages must link to the official site only, with no referral CTA,
//   and must never publish a placeholder referral link.
// - Only add an affiliateUrl when the owner has supplied and approved it.
// - lastVerified: date the owner last confirmed the link/partner (YYYY-MM-DD).

export type PartnerCategory =
  | 'Charting platform'
  | 'Trading indicator'
  | 'Broker'
  | 'Prop firm'
  | 'Trading software';

export type Partner = {
  /** Stable key used across the site. */
  id: string;
  name: string;
  category: PartnerCategory;
  /** Official website (non-affiliate). */
  officialUrl: string;
  /** Approved affiliate/referral URL, or null if none exists yet. */
  affiliateUrl: string | null;
  /** Short, honest description of why it is listed. */
  blurb: string;
  /** Internal page for the detailed guide/profile, if one exists. */
  guidePath?: string;
  active: boolean;
  lastVerified: string;
};

export const AFFILIATE_DISCLOSURE =
  'Affiliate disclosure: ForexMasterProFX may receive a commission if you purchase through certain links. Our educational recommendations are based on the usefulness of the tools, not a requirement to purchase them.';

export const PARTNERS: Partner[] = [
  {
    id: 'tradingview',
    name: 'TradingView',
    category: 'Charting platform',
    officialUrl: 'https://www.tradingview.com/',
    affiliateUrl: 'https://www.tradingview.com/?aff_id=138217',
    blurb:
      'The charting platform Neal uses for analysis and historical practice. The free plan is enough to get started.',
    guidePath: '/tools/tradingview',
    active: true,
    lastVerified: '2026-12-15',
  },
  {
    id: 'luxalgo',
    name: 'LuxAlgo Sessions',
    category: 'Trading indicator',
    officialUrl: 'https://www.luxalgo.com/',
    affiliateUrl: null,
    blurb:
      'The TradingView indicator Neal uses to draw the Sydney session range on his charts. A visual aid, not a signal.',
    guidePath: '/tools/luxalgo-sessions',
    active: true,
    lastVerified: '2026-12-15',
  },
  {
    id: 'ftmo',
    name: 'FTMO',
    category: 'Prop firm',
    officialUrl: 'https://ftmo.com/',
    affiliateUrl: 'https://join.ftmo.com/GhSWqhydbtoNKWWkqgHr',
    blurb:
      'A well-known prop firm offering evaluation accounts. Fees can be lost and funding is never guaranteed — read the current rules carefully.',
    guidePath: '/prop-firms/ftmo',
    active: true,
    lastVerified: '2026-12-15',
  },
  {
    id: 'blue-guardian',
    name: 'Blue Guardian',
    category: 'Prop firm',
    officialUrl: 'https://blueguardian.com/',
    affiliateUrl: 'https://blueguardian.com/?afmc=1us0',
    blurb:
      'A prop firm offering evaluation accounts. Fees can be lost and funding is never guaranteed — read the current rules carefully.',
    guidePath: '/prop-firms/blue-guardian',
    active: true,
    lastVerified: '2026-12-15',
  },
  {
    id: 'the-5ers',
    name: 'The 5%ers',
    category: 'Prop firm',
    officialUrl: 'https://www.the5ers.com/',
    affiliateUrl: 'https://www.the5ers.com/?afmc=16k5',
    blurb:
      'A prop firm offering evaluation and funding programmes. Fees can be lost and funding is never guaranteed — read the current rules carefully.',
    guidePath: '/prop-firms/the-5ers',
    active: true,
    lastVerified: '2026-12-15',
  },
  {
    id: 'ic-markets',
    name: 'IC Markets',
    category: 'Broker',
    officialUrl: 'https://www.icmarkets.com/',
    affiliateUrl: null,
    blurb:
      'A large retail forex broker. Educational profile only for now — no affiliate link, and always check regulation and terms for your country.',
    guidePath: '/brokers/ic-markets',
    active: true,
    lastVerified: '2026-12-15',
  },
  {
    id: 'vantage',
    name: 'Vantage',
    category: 'Broker',
    officialUrl: 'https://www.vantagemarkets.com/',
    affiliateUrl: null,
    blurb:
      'A retail forex broker. Educational profile only for now — no affiliate link, and always check regulation and terms for your country.',
    guidePath: '/brokers/vantage',
    active: true,
    lastVerified: '2026-12-15',
  },
];

export function getPartner(id: string): Partner {
  const partner = PARTNERS.find((p) => p.id === id);
  if (!partner) throw new Error(`Unknown partner: ${id}`);
  return partner;
}

/** The URL a placement should link to: affiliate if approved, else official. */
export function partnerUrl(partner: Partner): string {
  return partner.affiliateUrl ?? partner.officialUrl;
}

export function hasAffiliateLink(partner: Partner): boolean {
  return partner.affiliateUrl !== null;
}

export const partnersByCategory = (category: PartnerCategory): Partner[] =>
  PARTNERS.filter((p) => p.active && p.category === category);
