'use client';
// Premium Members' Hub (Phase 5 refresh).
// Structure for the member diary, breakdowns and weekly review lives here
// with honest empty states until Neal publishes each day's entry — nothing
// is invented, and completed trades are only ever reviewed after the fact.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  CalendarRange,
  Crown,
  LayoutDashboard,
  ListChecks,
  NotebookPen,
  Presentation,
  TrendingUp,
  Trophy,
  Users,
} from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import MembershipStatus from '@/components/membership/MembershipStatus';
import { supabase } from '@/lib/supabase';
import type { Trade } from '@/lib/data';

export default function Hub() {
  const [user, setUser] = useState<any>(null);
  const [trades, setTrades] = useState<Trade[]>([]);
  const [checklist, setChecklist] = useState<string[]>([]);
  const items = [
    'Marked the Sydney range',
    'Waited for a confirmed 5-minute close',
    'Risk decided before entry',
    'One trade only today',
    'Logged the trade, win or lose',
  ];
  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data }) => setUser(data.session?.user ?? null));
  }, []);
  useEffect(() => {
    if (user)
      supabase
        .from('trades')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false })
        .then(({ data }) => data && setTrades(data as Trade[]));
  }, [user]);
  const totalR = trades.reduce((s, t) => s + (t.result_r || 0), 0);

  return (
    <>
      <SectionHeader
        icon={Crown}
        eyebrow="Premium"
        title="Premium Members' Hub"
        sub="One strategy. One trade a day. One community."
      />
      {user ? (
        <p>Welcome back, {user.email}.</p>
      ) : (
        <p>
          <Link href="/journal">Sign in via the Journal</Link> to see your
          personal hub. Premium features are for paying members —{' '}
          <Link href="/community">become a Founding Member</Link> for
          £9.99/month (first 100 members).
        </p>
      )}

      <div style={{ margin: '24px 0' }}>
        <MembershipStatus />
      </div>

      <h2 style={{ marginTop: 32 }}>Daily diary &amp; breakdowns</h2>
      <p className="muted">
        Every trading day, Neal publishes his diary and breaks down the
        completed trade for members — win or lose, after the fact, for
        education. Never live signals or instructions to enter trades. The
        public diary so far stands at 11 trades: 7 wins, 4 losses, net +10R.
      </p>
      <div className="grid">
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <NotebookPen size={24} strokeWidth={2} />
          </span>
          <h3>Today&apos;s diary</h3>
          <p className="muted">
            Nothing here yet today. Neal publishes the diary once the
            day&apos;s trade is complete — or records an honest no-trade day
            when the range never breaks. Members read the full entry in the
            private community.
          </p>
          <Link href="/reviews">Daily diary &amp; reviews →</Link>
        </div>
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <Presentation size={24} strokeWidth={2} />
          </span>
          <h3>Latest breakdown</h3>
          <p className="muted">
            No breakdown published here yet. Each one walks through the setup,
            what the rules said, and whether they were followed — the losing
            days included, because that is where the learning is.
          </p>
          <Link href="/reviews">See trade reviews →</Link>
        </div>
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <CalendarRange size={24} strokeWidth={2} />
          </span>
          <h3>Weekly review</h3>
          <p className="muted">
            The week in one honest page: trades taken, rules followed, lessons
            carried into next week. Published for members at the end of the
            trading week — nothing to show here until the first one lands.
          </p>
          <Link href="/reviews">Daily diary &amp; reviews →</Link>
        </div>
      </div>

      <h2 style={{ marginTop: 32 }}>Your trading, organised</h2>
      <div className="grid">
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <LayoutDashboard size={24} strokeWidth={2} />
          </span>
          <h3>Your learning dashboard</h3>
          <p>
            Academy lessons, roadmap, programme, replay practice, achievements
            and bookmarks — your whole journey in one place, free for everyone.
          </p>
          <Link href="/dashboard">Open your dashboard →</Link>
        </div>
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <TrendingUp size={24} strokeWidth={2} />
          </span>
          <h3>Your performance</h3>
          <p>
            <strong>
              {trades.length} trades · {totalR > 0 ? '+' : ''}
              {totalR.toFixed(2)}R
            </strong>
          </p>
          <Link href="/performance">Open Performance Centre →</Link>
        </div>
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <ListChecks size={24} strokeWidth={2} />
          </span>
          <h3>Daily discipline checklist</h3>
          {items.map((i) => (
            <label key={i} style={{ display: 'block', fontWeight: 400 }}>
              <input
                type="checkbox"
                checked={checklist.includes(i)}
                onChange={() =>
                  setChecklist(
                    checklist.includes(i)
                      ? checklist.filter((x) => x !== i)
                      : [...checklist, i],
                  )
                }
                style={{ width: 'auto', marginRight: 8 }}
              />
              {i}
            </label>
          ))}
        </div>
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <Trophy size={24} strokeWidth={2} />
          </span>
          <h3>Achievements &amp; milestones</h3>
          <p>
            Your own achievements — lessons finished, assessments passed,
            journal streaks — live on your dashboard, earned honestly as you
            go. Community milestones will be celebrated here as they genuinely
            happen; we are at the beginning, so there are none to dress up
            yet.
          </p>
          <Link href="/dashboard">See your achievements →</Link>
        </div>
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <Users size={24} strokeWidth={2} />
          </span>
          <h3>Community</h3>
          <p>
            Private Discord — Premium members only, invite issued privately
            after verification. No public invite link.
          </p>
          <Link href="/community">Community →</Link>
        </div>
      </div>

      <div className="warn">
        Premium access is verified against your membership record — this page
        never guesses at it. If you have paid via Stripe and your membership
        does not show above yet, Neal verifies new members manually until
        automation is fully switched on; make sure you are signed in with the
        email you paid with, or email{' '}
        <a href="mailto:support@forexmasterprofx.com">
          support@forexmasterprofx.com
        </a>
        .
      </div>
    </>
  );
}
