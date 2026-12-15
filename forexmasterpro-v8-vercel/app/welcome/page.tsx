import type { Metadata } from 'next';
import Link from 'next/link';
import { PartyPopper } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import NextStep from '@/components/NextStep';
import MembershipStatus from '@/components/membership/MembershipStatus';
import WelcomeChecklist from '@/components/membership/WelcomeChecklist';
import { RISK_WARNING } from '@/lib/data';

// Member onboarding page — for people who have just joined, not for search
// engines. Kept out of the sitemap and disallowed in robots.txt as well.
export const metadata: Metadata = {
  title: 'Welcome to ForexMasterProFX',
  description:
    'Welcome, founding member. Your first steps: confirm your membership, link Discord for your private community invite, and start the roadmap.',
  robots: { index: false, follow: false },
};

export default function Welcome() {
  return (
    <>
      <SectionHeader
        icon={PartyPopper}
        eyebrow="Founding members"
        title="Welcome aboard"
        sub="One strategy. One trade a day. One community."
      />

      <p>
        Thank you for joining — genuinely. This community is being built from
        scratch, and founding members like you are the people shaping what it
        becomes. There is no pretending otherwise, and no pressure to do
        everything at once.
      </p>
      <p>
        Here is the short version of what happens next: check your membership
        below, link your Discord so your private invite can be issued after
        verification, then work through the checklist at your own pace. If
        anything does not look right, email{' '}
        <a href="mailto:support@forexmasterprofx.com">
          support@forexmasterprofx.com
        </a>{' '}
        and Neal will sort it out personally.
      </p>

      <div style={{ margin: '24px 0' }}>
        <MembershipStatus />
      </div>

      <WelcomeChecklist />

      <h2 style={{ marginTop: 32 }}>While you wait for your invite</h2>
      <p>
        Everything free is already yours: the{' '}
        <Link href="/academy">Academy</Link>, the{' '}
        <Link href="/strategy">Sydney breakout strategy</Link>, the{' '}
        <Link href="/results">backtesting results</Link> and your{' '}
        <Link href="/journal">journal</Link>. Members also get the daily diary
        and trade breakdowns in the{' '}
        <Link href="/hub">Premium Members&apos; Hub</Link> — win or lose, every
        trading day, shared after the fact for education. Never signals,
        never trade calls.
      </p>

      <div className="warn">{RISK_WARNING}</div>

      <NextStep
        title="Start with step 1"
        text="The Start Here roadmap is the calmest way in: fundamentals first, then your tools, then the strategy — one step at a time, no overwhelm."
        href="/start-here"
        cta="Open the Start Here roadmap"
      />
    </>
  );
}
