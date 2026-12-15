import Link from 'next/link';
import { Crown, Gift } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import NextStep from '@/components/NextStep';
import { PRICING_TIERS, STRIPE_CHECKOUT_URL } from '@/lib/data';
import { TOTAL_LESSONS, TOTAL_HOURS } from '@/lib/academy';

export const metadata = {
  title: 'Go Premium — ForexMasterProFX',
  description:
    'Learn for free, grow together. The Academy, strategy and journal are free forever. Founding Premium community membership is £9.99/month for the first 100 members.',
};

export default function Pricing() {
  return (
    <>
      <SectionHeader icon={Crown} eyebrow="Free forever · Founding £9.99/month" title="Go Premium" />
      <p>
        <strong>Learn for free. Grow together.</strong> Everything you need to learn
        is free, always. Premium is for the part that&apos;s hardest to do alone:
        psychology, accountability and having somewhere to turn when it gets
        confusing.
      </p>
      <div className="card">
        <span className="card-icon" aria-hidden="true"><Gift size={24} strokeWidth={2} /></span>
        <h2>Free — £0 forever</h2>
        <ul>
          <li>{TOTAL_LESSONS} Academy lessons across 4 stages (about {Math.round(TOTAL_HOURS)} hours)</li>
          <li>Start Here personal trading roadmap</li>
          <li>Complete Sydney breakout strategy</li>
          <li>Historical backtesting results</li>
          <li>Personal cloud trading journal</li>
          <li>Broker, prop firm and tools education</li>
          <li><strong>No private community access</strong></li>
        </ul>
      </div>
      <div className="card member-card" style={{ marginTop: 16 }}>
        <span className="card-icon" aria-hidden="true"><Crown size={24} strokeWidth={2} /></span>
        <h2>Founding Premium — £9.99/month</h2>
        <p>
          We&apos;re building this community from the beginning, and founding members
          join at the start: ask individual educational questions in the group, get
          help with your setup, learn alongside other traders and help shape what
          ForexMasterProFX becomes. Neal shares his trading diary every trading day
          and breaks down the trade, win or lose.
        </p>
        <p>
          First 100 paying members at £9.99/month — around 33p a day, less than a
          couple of coffees a month — locked in while continuously subscribed.
          Everything in Free, plus the private community, daily diary and trade
          breakdowns, winning and losing trade reviews, accountability group and
          member Q&amp;A.
        </p>
        <p>
          <Link className="btn" href={STRIPE_CHECKOUT_URL}>
            Become a Founding Member — £9.99/month
          </Link>
        </p>
        <p className="small muted">
          Billed monthly. No long-term contract, cancel anytime. Cancelled or expired
          subscriptions lose private community access.
        </p>
      </div>
      <h2 style={{ marginTop: 24 }}>Pricing as we grow</h2>
      <table>
        <thead>
          <tr><th>Stage</th><th>Monthly price</th><th>Note</th></tr>
        </thead>
        <tbody>
          {PRICING_TIERS.map((t) => (
            <tr key={t.name}>
              <td>{t.name} — {t.limit}</td>
              <td>£{t.price.toFixed(2)}</td>
              <td>{t.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="muted">
        Existing members keep their original price while continuously subscribed.
        You don&apos;t have to figure everything out alone — but the free education
        stands on its own whether you ever join or not.
      </p>
      <NextStep
        title="Not sure where to begin?"
        text="Start with the free roadmap. It walks you through learning, setup and practice step by step — no account or payment needed."
        href="/start-here"
        cta="Open your free roadmap"
      />
    </>
  );
}
