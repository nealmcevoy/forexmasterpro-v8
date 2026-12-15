import Link from 'next/link';
import {
  CalendarRange,
  NotebookPen,
  Presentation,
} from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import MembershipStatus from '@/components/membership/MembershipStatus';
import { RISK_WARNING } from '@/lib/data';

// Daily trade reviews are published by the owner (admin) in Supabase `reviews`.
// This page shows the structure: a public preview, full breakdown for Premium.
// Until reviews are published, it shows honest empty states — no invented trades.
export default function Reviews() {
  return (
    <>
      <SectionHeader
        icon={Presentation}
        eyebrow="Every trading day"
        title="Daily Trade Reviews"
        sub="The diary, win or lose — shared after the fact, for education."
      />
      <p>
        Completed trades, reviewed after the fact for education. Never live
        signals or instructions to enter trades. One strategy, one trade a
        day, same rules every time — and the diary speaks for itself: so far
        it stands at 11 trades, 7 wins, 4 losses, net +10R.
      </p>

      <h2 style={{ marginTop: 32 }}>What members get each day</h2>
      <div className="grid">
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <NotebookPen size={24} strokeWidth={2} />
          </span>
          <h3>Today&apos;s diary entry</h3>
          <p className="muted">
            Nothing published here yet today. Neal writes the diary once the
            day&apos;s trade is complete — or records an honest no-trade day
            when the Sydney range never breaks. The full entry is for Premium
            members in the private community.
          </p>
        </div>
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <Presentation size={24} strokeWidth={2} />
          </span>
          <h3>Latest trade breakdown</h3>
          <p className="muted">
            No breakdown published here yet. Each one walks through the setup,
            the entry, stop and target, what the rules said and whether they
            were followed — winning and losing trades alike, because hiding
            the losing days would defeat the whole point.
          </p>
        </div>
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <CalendarRange size={24} strokeWidth={2} />
          </span>
          <h3>Weekly review</h3>
          <p className="muted">
            The trading week in one honest page for members: trades taken,
            rules followed, lessons carried forward. Nothing to show here
            until the first weekly review is published.
          </p>
        </div>
      </div>

      <h2 style={{ marginTop: 32 }}>A genuine example</h2>
      <div className="card">
        <h3>Example — Tue 1 Dec 2026, EUR/USD long, WIN +2R</h3>
        <p>
          Entry 1.08984 · Stop 1.08900 · Take profit 1.09152 · Entered 07:30 ·
          TP hit 08:30
        </p>
        <p>
          Public preview: a Sydney breakout long, confirmed 5-minute close,
          1:2 target reached.
        </p>
        <p>
          <strong>Full breakdown — Premium members only.</strong>{' '}
          <Link href="/community">Become a Founding Member</Link> (£9.99/month
          for the first 100 members) to see the complete setup, reasoning and
          lessons learned, every trading day.
        </p>
      </div>
      <p className="muted">
        More reviews appear here as Neal publishes them. Filter by result,
        market condition, setup type and date once the archive grows.
      </p>

      <div style={{ margin: '24px 0' }}>
        <MembershipStatus showDiscordForm={false} />
      </div>

      <div className="warn">{RISK_WARNING}</div>
    </>
  );
}
