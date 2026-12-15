import Link from 'next/link';
import { Crosshair, Compass, Layers, ChartCandlestick, Shield, Target, Clock, CalendarDays, Ban } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';

export const metadata = {
  title: 'The Sydney Breakout Strategy — ForexMasterProFX',
  description:
    'One mechanical EUR/USD strategy: Sydney session range, confirmed 5-minute candle close, swing stop, 1:2 target, one trade a day. No signals, no hype.',
};

export default function Strategy() {
  return (
    <>
      <SectionHeader
        icon={Crosshair}
        eyebrow="One Strategy. One Trade a Day."
        title="The Sydney Breakout Strategy"
        sub="The exact mechanical rules Neal trades every day — simple, provable, and the same every time. No opinions, no predictions, no gut feeling."
      />
      <div className="card">
        <h2>The rules</h2>
        <ol className="rule-list">
          <li><span className="rule-icon" aria-hidden="true"><Compass size={20} strokeWidth={2} /></span><span><strong>Pair:</strong> EUR/USD as the primary instrument. One pair, learned properly.</span></li>
          <li><span className="rule-icon" aria-hidden="true"><Layers size={20} strokeWidth={2} /></span><span><strong>Range:</strong> Identify the Sydney session high and low. That range is the whole setup.</span></li>
          <li><span className="rule-icon" aria-hidden="true"><ChartCandlestick size={20} strokeWidth={2} /></span><span><strong>Confirmation:</strong> Wait for a five-minute candle to close outside the range with a body break — the candle body, not just a wick, must close beyond the high or low. Once it has, take the trade; a retracement back inside the range after that does not cancel it.</span></li>
          <li><span className="rule-icon" aria-hidden="true"><Shield size={20} strokeWidth={2} /></span><span><strong>Stop loss:</strong> When price breaks above or below the Sydney range, the stop loss is the most recent defined swing back inside the range.</span></li>
          <li><span className="rule-icon" aria-hidden="true"><Target size={20} strokeWidth={2} /></span><span><strong>Target:</strong> 1:2 risk-to-reward. Decided before the trade starts, every time.</span></li>
          <li><span className="rule-icon" aria-hidden="true"><Clock size={20} strokeWidth={2} /></span><span><strong>Cutoff:</strong> If the range hasn&apos;t broken by 12:00 UK time, it&apos;s a no-trade day. Some of the best trading days are the ones where you do nothing.</span></li>
          <li><span className="rule-icon" aria-hidden="true"><CalendarDays size={20} strokeWidth={2} /></span><span><strong>Frequency:</strong> Maximum one trade per day.</span></li>
          <li><span className="rule-icon" aria-hidden="true"><Ban size={20} strokeWidth={2} /></span><span><strong>Discipline:</strong> Avoid emotional entries, revenge trading and overtrading. The rules decide, not your mood.</span></li>
        </ol>
      </div>

      <h2 style={{ marginTop: 28 }}>Learn it properly, step by step</h2>
      <p>
        The full walkthrough — valid and invalid setups, worked examples and the
        honest limitations — is in the free Academy:{' '}
        <Link href="/academy/the-sydney-breakout-strategy">The Sydney Breakout Strategy lesson</Link>.
        To draw the range on your own charts the way Neal does, follow the{' '}
        <Link href="/tools/luxalgo-sessions">LuxAlgo Sessions setup tutorial</Link>,
        and check the numbers yourself on the <Link href="/results">Results page</Link>:
        99 wins, 128 losses, +70R across 227 backtested trades, before costs.
      </p>
      <p className="muted">
        These are Neal&apos;s stated rules, traded and journalled after the fact —
        never live trade calls. Backtesting shows what a strategy did in the past;
        it does not guarantee the future.
      </p>

      <CommunityInvite line="Not sure whether you've understood a valid breakout?" />

      <div className="warn">
        Education only — no signals, no trade calls. Forex is high-risk; most retail
        traders lose money.
      </div>

      <NextStep
        title="Practise it before you risk a penny"
        text="Work through the free roadmap: set up your charts, learn the rules, then practise on historical price action and record everything in your journal."
        href="/start-here"
        cta="Open your free roadmap"
      />
    </>
  );
}
