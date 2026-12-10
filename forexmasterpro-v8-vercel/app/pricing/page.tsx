import Link from 'next/link';
import { Crown, Gift } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { PRICING_TIERS, STRIPE_CHECKOUT_URL } from '@/lib/data';
export default function Pricing() {
  return (<>
    <SectionHeader icon={Crown} eyebrow="Free forever · Founding £9.99/month" title="Go Premium" />
    <p><strong>Don&apos;t Trade Alone. Trade With a Purpose.</strong></p>
    <div className="card"><span className="card-icon" aria-hidden="true"><Gift size={24} strokeWidth={2} /></span><h2>Free — £0 forever</h2><ul><li>20 educational lessons</li><li>Complete Sydney breakout strategy</li><li>Historical backtesting results</li><li>Personal cloud trading journal</li><li>Risk and position calculators</li><li>TradingView charts, session clocks, glossary</li><li><strong>No private community access</strong></li></ul></div>
    <div className="card" style={{marginTop:16}}><span className="card-icon" aria-hidden="true"><Crown size={24} strokeWidth={2} /></span><h2>Founding Premium — £9.99/month</h2>
      <p>First 100 paying members, locked in while continuously subscribed. Everything in Free, plus: exclusive private Discord, founder&apos;s daily trading diary, daily trade breakdowns, winning and losing trade reviews, community discussions, accountability group, member Q&amp;A, new and updated strategies first, Founding member status. Trading is lonely on your own — for less than a couple of coffees a month, you&apos;re not on your own anymore.</p>
      <p><Link className="btn" href={STRIPE_CHECKOUT_URL}>Become a Founding Member — £9.99/month</Link></p>
      <p className="small muted">No long-term contract, cancel anytime. Cancelled or expired subscriptions lose private community access.</p></div>
    <h2 style={{marginTop:24}}>Pricing as we grow</h2>
    <table><thead><tr><th>Stage</th><th>Monthly price</th><th>Note</th></tr></thead><tbody>
      {PRICING_TIERS.map(t => <tr key={t.name}><td>{t.name} — {t.limit}</td><td>£{t.price.toFixed(2)}</td><td>{t.note}</td></tr>)}
    </tbody></table>
    <p className="muted">A higher-priced Elite membership (£49.99–£79.99) may be introduced in the future. It is not an existing product and is not advertised as one. Existing members keep their original price while continuously subscribed.</p>
    <p className="small muted">Illustrative only: 500 members at £19.99 = £9,995/month, £119,940/year gross, before expenses, tax and cancellations.</p>
  </>);
}
