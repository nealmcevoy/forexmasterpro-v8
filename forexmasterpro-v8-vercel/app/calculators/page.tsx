import Link from 'next/link';
import { Calculator } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';
import { CALCULATORS } from '@/lib/calculators';
import { CALCULATOR_ICONS } from '@/components/calculators/icons';
import { RISK_WARNING } from '@/lib/data';

export const metadata = {
  title: 'Free Trading Calculators — ForexMasterProFX',
  description:
    'Ten free, plain-English calculators for EUR/USD traders: position size, pip value, risk-to-reward, margin, profit and loss, drawdown recovery, losing streaks, expectancy, account growth and a prop firm readiness checklist. Every tool shows its working.',
};

export default function CalculatorsHub() {
  return (
    <>
      <SectionHeader
        icon={Calculator}
        eyebrow="Free tools, honest sums"
        title="Trading Calculators"
        sub="Ten small tools that do the arithmetic of trading for you — and show their working, so you learn the sum as well as the answer."
      />

      <p>
        Good trading is mostly simple maths done calmly, before you enter: how much
        am I risking, what is a pip worth at this size, what win rate do I need to
        break even? None of it is difficult, but all of it is easy to get wrong in
        the heat of the moment. That is what these calculators are for.
      </p>
      <p>
        Every tool is free, works in pounds, dollars or euros where money is
        involved, and explains its formula with your own numbers substituted in.
        Several start from Neal&apos;s real backtest figures — a 43.61% win rate
        (99 wins, 128 losses, +70R over 227 trades) at 1:2 risk-to-reward — so you
        can see what an honest, mechanical strategy actually looks like in numbers.
        If you only use one, make it the position size calculator: it is the sum
        that protects your account.
      </p>

      <div className="calc-grid">
        {CALCULATORS.map((calc) => {
          const Icon = CALCULATOR_ICONS[calc.slug] ?? Calculator;
          return (
            <Link key={calc.slug} href={`/calculators/${calc.slug}`} className="card calc-card">
              <span className="card-icon" aria-hidden="true">
                <Icon size={24} strokeWidth={2} />
              </span>
              <h3>{calc.title}</h3>
              <p>{calc.blurb}</p>
              <span className="step-chip free">Free tool</span>
            </Link>
          );
        })}
      </div>

      <h2>How to use these well</h2>
      <p>
        Use the calculators <em>before</em> a trade, not to justify one afterwards.
        Work out your position size from your planned risk, check the pip value so
        a normal move holds no surprises, and glance at the losing streak and
        drawdown tools whenever a rough patch makes you doubt a sound plan — the
        numbers are usually kinder than your feelings, and more honest.
      </p>
      <p>
        The figures here assume standard EUR/USD contract sizes (one lot = 100,000
        units, one pip = 0.0001, $10 per pip per standard lot) and exclude spread,
        commission and swap unless stated. Illustrative only — check your
        broker&apos;s contract specifications before trading.
      </p>

      <p className="warn">{RISK_WARNING}</p>

      <CommunityInvite line="Not sure which of these sums matters most, or want a second pair of eyes on your numbers?" />

      <NextStep
        title="Start with the sum that protects your account"
        text="The position size calculator turns your balance, risk percentage and stop distance into an exact lot size — rounded down, so you never risk more than you planned."
        href="/calculators/position-size"
        cta="Open the position size calculator"
      />
    </>
  );
}
