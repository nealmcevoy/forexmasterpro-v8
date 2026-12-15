import Link from 'next/link';
import { User, BarChart3, Layers, NotebookPen, Crosshair } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import FounderIntro from '@/components/FounderIntro';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';
import { getPartner, partnerUrl, AFFILIATE_DISCLOSURE } from '@/lib/affiliates';

export const metadata = {
  title: 'Meet the Founder — Neal McEvoy, ForexMasterProFX',
  description:
    'Trader, business owner and professional overthinker. Neal, a dad of two from Plymouth, on why he built ForexMasterProFX — one strategy, one trade a day, no hype.',
};

export default function About() {
  const tradingView = getPartner('tradingview');
  return (
    <>
      <SectionHeader
        icon={User}
        eyebrow="Meet the founder"
        title="Trader, Business Owner and Professional Overthinker"
        sub="Let's make trading a little less complicated — and hopefully a lot less lonely."
      />

      <FounderIntro variant="full" />

      <h2 style={{ marginTop: 32 }}>The tools I genuinely use</h2>
      <p>
        No shelf of shiny indicators here — just the few things that earn their place
        in my own trading, every day. You don&apos;t need to buy anything to learn
        with us; the free options are plenty to get started.
      </p>
      <div className="grid">
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <BarChart3 size={24} strokeWidth={2} />
          </span>
          <h3>TradingView</h3>
          <p>
            Where I do my charting, mark up the Sydney range and practise on
            historical charts. The free plan is enough to get started — it&apos;s
            what I&apos;d point any beginner to first.
          </p>
          <p>
            <a href={partnerUrl(tradingView)} target="_blank" rel="noopener noreferrer">
              Visit TradingView →
            </a>
          </p>
          <p>
            <Link href="/tools">See how I set it up →</Link>
          </p>
        </div>
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <Layers size={24} strokeWidth={2} />
          </span>
          <h3>LuxAlgo Sessions</h3>
          <p>
            The TradingView indicator I use to draw the Sydney session range on my
            charts. It&apos;s a visual aid, not a signal — it simply keeps the range
            clear so the rules stay mechanical.
          </p>
          <p>
            <Link href="/tools">Read about it in Tools →</Link>
          </p>
        </div>
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <NotebookPen size={24} strokeWidth={2} />
          </span>
          <h3>My trading journal</h3>
          <p>
            Every trade logged, win or lose. The journal is what stops you lying to
            yourself — and it&apos;s the same one you get here, free. My live diary
            so far: 11 trades, 7 wins, 4 losses, +10R, shared after the fact.
          </p>
          <p>
            <Link href="/journal">Open the free journal →</Link>
          </p>
        </div>
      </div>
      <p className="disclosure">{AFFILIATE_DISCLOSURE}</p>

      <h2 style={{ marginTop: 32 }}>
        <Crosshair
          size={22}
          strokeWidth={2}
          aria-hidden="true"
          style={{ verticalAlign: '-3px', marginRight: 8 }}
        />
        Why one strategy?
      </h2>
      <p>
        Because one strategy can be learned properly. You can backtest it, know its
        losing streaks before they arrive, and follow it on the days your gut is
        screaming at you to do something else. EUR/USD, the Sydney range, a confirmed
        5-minute candle body-close outside that range, a stop at the most recent
        defined swing inside it, a 1:2 target — and if the range hasn&apos;t broken
        by 12:00 UK time, it&apos;s a no-trade day. Simple, mechanical and provable.
      </p>
      <p>
        The backtest behind it is there for anyone to check: 99 wins and 128 losses
        across 227 trades, +70R before costs. A win rate below half, and still
        positive — that&apos;s what a 1:2 plan does when you actually stick to it.
        Past performance doesn&apos;t guarantee future results, which is exactly why
        the diary keeps going, trade by trade, in public view of the community.
      </p>
      <p>
        <Link href="/strategy">See the full strategy →</Link>
        {'  ·  '}
        <Link href="/results">Check the backtest →</Link>
      </p>

      <CommunityInvite line="Want a helping hand while you learn?" />

      <NextStep
        title="Start where I wish I had"
        text="The free roadmap walks you through the Academy, your workspace setup and your first practice exercises, step by step — no account or payment needed."
        href="/start-here"
        cta="Start Your Free Trading Journey"
      />
    </>
  );
}
