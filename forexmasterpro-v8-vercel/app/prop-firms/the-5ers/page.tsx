import Link from 'next/link';
import {
  Sprout,
  ListChecks,
  ShieldCheck,
  CircleAlert,
  ExternalLink,
  Timer,
} from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';
import { AFFILIATE_DISCLOSURE, getPartner, partnerUrl } from '@/lib/affiliates';
import { RISK_WARNING } from '@/lib/data';

export const metadata = {
  title: 'The 5%ers — Educational Guide | ForexMasterProFX',
  description:
    'What The 5%ers offers in general terms, the longer-term growth angle to look for in this market, and how to evaluate rules before paying for any programme.',
};

export default function The5ers() {
  const partner = getPartner('the-5ers');
  const verified = new Date(`${partner.lastVerified}T00:00:00Z`).toLocaleDateString(
    'en-GB',
    { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' },
  );

  return (
    <>
      <SectionHeader
        icon={Sprout}
        eyebrow="Prop firm guide · Education only"
        title="The 5%ers"
        sub="A prop firm to study through a longer-term lens: in this market, some programmes are built around gradual growth rather than a quick pass."
      />

      <p className="disclosure">
        {AFFILIATE_DISCLOSURE} <span className="verified">Last verified: {verified}</span>
      </p>

      <h2>What The 5%ers offers, in general terms</h2>
      <p>
        The 5%ers is a prop firm offering evaluation and funding programmes: you pay
        a fee, trade within set targets and loss limits, and may qualify for a
        funded account under the firm&apos;s terms if you meet them. It is worth
        knowing that this corner of the market includes longer-term,
        growth-oriented programme designs — where the emphasis is on steady
        performance over time and gradually earning a larger account, rather than
        clearing a single hurdle as fast as possible. Whether any particular
        programme works that way, and on what exact terms, is something to confirm
        on the provider&apos;s official site, because designs and rules change.
      </p>
      <p>
        That longer-term framing suits how we think about trading here: one
        mechanical EUR/USD trade a day, small fixed risk, everything journalled.
        Growth that comes from consistency is slower than growth that comes from
        gambling — and far more likely to still be there next year.
      </p>

      <h2>How to evaluate it properly</h2>
      <p>
        Whichever programme you look at, judge it as a long-term working
        relationship, not a lottery ticket:
      </p>
      <ul className="rule-list">
        <li>
          <span className="rule-icon" aria-hidden="true"><Timer size={20} strokeWidth={2} /></span>
          <span>
            <strong>Timescales and growth conditions.</strong> How is progress
            measured, over what period, and what must you achieve to grow the
            account? Check minimum trading days and any consistency requirements,
            and ask whether the pace demanded matches your one-trade-a-day
            routine.
          </span>
        </li>
        <li>
          <span className="rule-icon" aria-hidden="true"><ListChecks size={20} strokeWidth={2} /></span>
          <span>
            <strong>Drawdown and daily loss.</strong> What are the daily and overall
            loss limits, is drawdown static or trailing, and is it based on balance
            or equity? A growth programme only works if a normal losing streak —
            and every strategy has them — cannot end the account.
          </span>
        </li>
        <li>
          <span className="rule-icon" aria-hidden="true"><ShieldCheck size={20} strokeWidth={2} /></span>
          <span>
            <strong>Trading rules.</strong> Check the current rules on consistency,
            news trading, weekend holding and prohibited strategies. Your ordinary
            routine should fit comfortably; if passing requires trading unlike
            yourself, it is the wrong programme.
          </span>
        </li>
        <li>
          <span className="rule-icon" aria-hidden="true"><CircleAlert size={20} strokeWidth={2} /></span>
          <span>
            <strong>Simulated vs live, and payouts.</strong> Understand whether
            accounts are simulated or live at each stage, how payouts work, and
            what conditions apply over the long term. Read the payout terms before
            you buy, not when you first request one.
          </span>
        </li>
      </ul>

      <h2>Who it may — and may not — suit</h2>
      <div className="grid">
        <div className="card">
          <h3>May suit you educationally if…</h3>
          <ul>
            <li>You think in months and years, not in single trades</li>
            <li>You are already consistent on demo, with the journal to show it</li>
            <li>Small, steady progress genuinely satisfies you</li>
            <li>You can afford to lose the fee and keep your routine unchanged</li>
          </ul>
        </div>
        <div className="card">
          <h3>Probably not yet if…</h3>
          <ul>
            <li>You want a large account quickly, or income by a deadline</li>
            <li>Slow months frustrate you into over-trading</li>
            <li>You have not yet proved your rules on demo over a sustained period</li>
            <li>Losing the fee would put real pressure on your trading</li>
          </ul>
        </div>
      </div>
      <p>
        Patience is not a consolation prize in trading; it is most of the skill.
        Neal&apos;s public diary — 11 trades, 7 wins, 4 losses, +10R — is
        deliberately ordinary, because ordinary and repeatable is what survives
        contact with real markets and real drawdown rules.
      </p>

      <h2>The risks, stated plainly</h2>
      <p>
        Purchasing an evaluation or programme does not guarantee funding, profits
        or payouts. Fees can be lost in full, a rule breach can close the account,
        and terms can change over the life of a long programme — another reason to
        keep your own records and re-read the rules periodically.
      </p>
      <p>
        <a
          className="btn"
          href={partnerUrl(partner)}
          target="_blank"
          rel="noopener sponsored"
        >
          Visit {partner.name} and read the current programme terms{' '}
          <ExternalLink size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} />
        </a>
      </p>
      <p className="small muted">
        Affiliate link — we may receive a commission if you purchase through it, at
        no extra cost to you. Last verified: {verified}. Check the provider for
        current programmes, fees and terms.
      </p>

      <CommunityInvite line="Thinking long-term about funding and want to talk it through?" />

      <div className="warn">
        <strong>Risk warning:</strong> {RISK_WARNING} Evaluation fees can be lost
        and funding is never guaranteed. Education only — not personalised advice
        or a recommendation to purchase.
      </div>

      <NextStep
        title="Compare the concepts before the firms"
        text="Our prop firm hub explains drawdown, consistency and payout rules, with a readiness checklist to complete before spending anything."
        href="/prop-firms"
        cta="Back to the prop firm hub"
      />
      <p className="small muted">
        Building the demo record first? Follow the{' '}
        <Link href="/start-here">free Start Here roadmap</Link>.
      </p>
    </>
  );
}
