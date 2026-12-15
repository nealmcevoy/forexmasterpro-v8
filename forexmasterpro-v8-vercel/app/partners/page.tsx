import Link from 'next/link';
import { Handshake, ExternalLink } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import NextStep from '@/components/NextStep';
import {
  AFFILIATE_DISCLOSURE,
  PARTNERS,
  hasAffiliateLink,
  partnerUrl,
  type Partner,
} from '@/lib/affiliates';
import { RISK_WARNING } from '@/lib/data';

export const metadata = {
  title: 'Partners & Offers — ForexMasterProFX',
  description:
    'The tools and firms Neal genuinely uses or is evaluating, with a clear affiliate disclosure. No invented discounts or pressure — just honest listings and guides.',
};

function formatVerified(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

function PartnerCard({ partner }: { partner: Partner }) {
  const affiliate = hasAffiliateLink(partner);
  return (
    <div className="card partner-card">
      <h3>{partner.name}</h3>
      <p className="muted small">
        {partner.category}
        {affiliate ? '' : ' · No affiliate link — educational listing'}
      </p>
      <p>{partner.blurb}</p>
      <p className="verified">Last verified: {formatVerified(partner.lastVerified)}</p>
      <div className="partner-actions">
        {partner.guidePath ? (
          <Link className="btn secondary" href={partner.guidePath}>
            Read our guide
          </Link>
        ) : null}
        {affiliate ? (
          <a
            className="btn"
            href={partnerUrl(partner)}
            target="_blank"
            rel="noopener sponsored"
          >
            Visit {partner.name}{' '}
            <ExternalLink size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} />
          </a>
        ) : (
          <a
            className="btn secondary"
            href={partnerUrl(partner)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Official {partner.name} website{' '}
            <ExternalLink size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} />
          </a>
        )}
      </div>
    </div>
  );
}

export default function Partners() {
  const active = PARTNERS.filter((p) => p.active);
  const affiliatePartners = active.filter(hasAffiliateLink);
  const educationalListings = active.filter((p) => !hasAffiliateLink(p));

  return (
    <>
      <SectionHeader
        icon={Handshake}
        eyebrow="Honest listings, clearly labelled"
        title="Partners &amp; Offers"
        sub="The tools and firms behind the way Neal trades — listed plainly, with nothing dressed up."
      />

      <p className="disclosure">{AFFILIATE_DISCLOSURE}</p>

      <p>
        A quick word on how this page works, because trust matters more than
        commissions. We only list tools Neal genuinely uses or is actively
        evaluating as part of the ForexMasterProFX approach — one mechanical
        EUR/USD trade a day, everything journalled. You will not find invented
        discounts, countdown timers or pressure to buy here. If a provider runs an
        offer, it will be on their site, on their terms, and offers change — so
        always check the provider for current details before spending anything.
      </p>
      <p>
        Nothing on this page is required to learn with us. The Academy, the
        strategy and the journal are free, and most of what you need to get
        started — including a free TradingView plan and a broker demo account —
        costs nothing at all.
      </p>

      <h2 style={{ marginTop: 28 }}>Current partners</h2>
      <p>
        These are the partners we have a genuine affiliate relationship with. If
        you choose to purchase through one of these links, we may receive a
        commission at no extra cost to you, which helps keep the free education
        free. Read our guide first, take your time, and only buy what you actually
        need.
      </p>
      <div className="grid">
        {affiliatePartners.map((partner) => (
          <PartnerCard key={partner.id} partner={partner} />
        ))}
      </div>

      <h2 style={{ marginTop: 28 }}>Educational listings</h2>
      <p>
        These listings have <strong>no affiliate link</strong> — we earn nothing if
        you sign up. They are here because they are relevant to how Neal trades or
        to questions members ask, and because an honest educational profile is more
        useful than silence. Links go to the official websites and our own guides
        only.
      </p>
      <div className="grid">
        {educationalListings.map((partner) => (
          <PartnerCard key={partner.id} partner={partner} />
        ))}
      </div>

      <div className="warn">
        <strong>Risk warning:</strong> {RISK_WARNING} Leveraged forex and CFDs are
        high-risk and most retail traders lose money. Prop firm evaluation fees can
        be lost, and funding and payouts are never guaranteed. Nothing on this page
        is personalised advice or a recommendation to purchase.
      </div>

      <NextStep
        title="See the tools in context"
        text="Our tools hub explains how charting, session indicators and journaling fit together in Neal's daily routine — including what you can happily skip."
        href="/tools"
        cta="Explore the tools hub"
      />
    </>
  );
}
