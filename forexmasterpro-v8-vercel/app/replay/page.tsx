import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, Play } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';
import ExerciseList from '@/components/replay/ExerciseList';
import { AFFILIATE_DISCLOSURE, getPartner, partnerUrl } from '@/lib/affiliates';
import { RISK_WARNING } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Replay Academy — Guided Bar Replay Practice | ForexMasterProFX',
  description:
    'Ten guided practice exercises for the Sydney breakout strategy: mark the range, spot the body-break confirmation, place the swing stop, set the 1:2 target and journal the result. Illustrative charts, honest scoring — process over outcome.',
  alternates: { canonical: '/replay' },
};

export default function Replay() {
  const tradingView = getPartner('tradingview');
  return (
    <>
      <SectionHeader
        icon={Play}
        eyebrow="Practise without risk"
        title="Replay Academy"
        sub="Ten short, guided exercises that walk you through the Sydney breakout rules one decision at a time — before you ever risk a penny."
      />

      <div className="warn">
        <strong>An honest note on the charts.</strong> Licensed historical EUR/USD 5-minute data
        is not yet connected, so these guided exercises use clearly labelled illustrative charts
        — every one is marked &ldquo;Illustrative example — not real market data&rdquo;. They teach
        the rules faithfully, but they are not real market history. For practice on genuine
        historical charts, TradingView&rsquo;s Bar Replay is the real route (see below), and
        licensed data exercises will join this page once the data is imported.
      </div>

      <h2>Guided exercises</h2>
      <p>
        Each exercise asks you to make the call first — where is the range, is that candle
        confirmation, where does the stop go — then reveals the correct read and why. Work in
        order: the later exercises assume the earlier ones, and the final walkthrough runs a
        full winning day and a full losing day under identical rules.
      </p>
      <ExerciseList />

      <div className="card">
        <h3>How scoring works</h3>
        <p>
          Correct execution of the strategy scores better than a profitable outcome. A valid
          losing trade — range marked, body-break confirmation, stop at the swing, 1:2 target,
          hands off — scores better than a profitable trade that breaks the rules. That is not
          just philosophy: the genuine backtest behind this strategy won 99 and lost 128 of 227
          trades and still finished +70R, because wins pay double. Judge yourself on process and
          the outcomes take care of themselves.
        </p>
      </div>

      <h2>Practise on real history with TradingView Bar Replay</h2>
      <p>
        Once the rules feel familiar here, take them to real charts. TradingView&rsquo;s Bar
        Replay lets you step through historical EUR/USD candles one by one without seeing what
        comes next: mark the Sydney session range, wait for a 5-minute body close outside it,
        place the stop at the most recent swing inside, target 1:2 — and if nothing breaks by
        12:00 UK time, log a no-trade day and move on. Our{' '}
        <Link href="/tools/tradingview">TradingView tutorial</Link> walks you through setting it
        up, and the <Link href="/academy/the-sydney-breakout-strategy">strategy lesson</Link>{' '}
        has the rules in full.
      </p>
      <p>
        <a
          className="btn"
          href={partnerUrl(tradingView)}
          target="_blank"
          rel="noopener noreferrer sponsored"
        >
          Open TradingView <ExternalLink size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} />
        </a>{' '}
        <Link className="btn secondary" href="/tools/tradingview">
          Read the Bar Replay tutorial first
        </Link>
      </p>
      <p className="disclosure">{AFFILIATE_DISCLOSURE}</p>

      <CommunityInvite line="Stuck on an exercise, or want a second pair of eyes on your replay journal?" />

      <NextStep
        title="Start with exercise 1: mark the Sydney range"
        text="Five minutes, three decisions, and the two lines every trade begins with. Then work your way down the list — the full set takes about an hour."
        href="/replay/mark-the-sydney-range"
        cta="Begin exercise 1"
      />

      <p className="warn">{RISK_WARNING}</p>
    </>
  );
}
