import Link from 'next/link';
import {
  Layers,
  ListChecks,
  ShieldCheck,
  CircleAlert,
  ExternalLink,
  Compass,
} from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';
import { AFFILIATE_DISCLOSURE, getPartner, partnerUrl } from '@/lib/affiliates';
import { RISK_WARNING } from '@/lib/data';

export const metadata = {
  title: 'Blue Guardian — Educational Guide | ForexMasterProFX',
  description:
    'What Blue Guardian offers in general terms, why programme variety means comparing rules carefully, and who an evaluation may or may not suit.',
};

export default function BlueGuardian() {
  const partner = getPartner('blue-guardian');
  const verified = new Date(`${partner.lastVerified}T00:00:00Z`).toLocaleDateString(
    'en-GB',
    { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' },
  );

  return (
    <>
      <SectionHeader
        icon={Layers}
        eyebrow="Prop firm guide · Education only"
        title="Blue Guardian"
        sub="A prop firm where the interesting question is not just whether to try an evaluation, but which programme — if any — fits how you trade."
      />

      <p className="disclosure">
        {AFFILIATE_DISCLOSURE} <span className="verified">Last verified: {verified}</span>
      </p>

      <h2>What Blue Guardian offers, in general terms</h2>
      <p>
        Blue Guardian is a prop firm offering evaluation accounts: you pay a fee,
        trade a simulated account within set profit targets and loss limits, and
        may qualify for a funded account under the firm&apos;s terms if you pass.
        Firms in this part of the market often run several programmes side by side,
        with different structures — for example, different numbers of phases,
        different drawdown styles, or different balances between target and risk
        limits. That variety is exactly why this guide focuses on comparison: the
        right question is rarely &ldquo;is this firm good?&rdquo; and usually
        &ldquo;does this specific programme&apos;s rulebook fit my routine?&rdquo;
      </p>
      <p>
        Programme details, fees and rules change, and they differ between
        programmes, so we do not reproduce figures here. The provider&apos;s
        official site is the only place to confirm what is currently on offer.
      </p>

      <h2>How to evaluate it properly</h2>
      <p>
        If you look at Blue Guardian, compare its programmes against each other —
        and against your own journal — before comparing it with any other firm:
      </p>
      <ul className="rule-list">
        <li>
          <span className="rule-icon" aria-hidden="true"><Compass size={20} strokeWidth={2} /></span>
          <span>
            <strong>Programme structure.</strong> How many phases does each
            programme have, what are the profit targets and minimum trading days,
            and is there a time limit? A programme that demands fast profits is a
            poor match for a patient one-trade-a-day routine, however attractive
            the headline account size looks.
          </span>
        </li>
        <li>
          <span className="rule-icon" aria-hidden="true"><ListChecks size={20} strokeWidth={2} /></span>
          <span>
            <strong>Drawdown and daily loss.</strong> For each programme, check the
            daily loss limit and whether overall drawdown is static or trailing,
            and whether it is calculated from balance or equity. Trailing drawdown
            in particular changes how you must manage open trades — understand it
            before, not after, you pay.
          </span>
        </li>
        <li>
          <span className="rule-icon" aria-hidden="true"><ShieldCheck size={20} strokeWidth={2} /></span>
          <span>
            <strong>Consistency, news and weekend rules.</strong> Check whether
            profits must be spread across days, whether trading around news is
            restricted, and whether positions can be held over the weekend. Your
            normal routine should fit the rules as it is — do not plan to trade
            differently just to pass.
          </span>
        </li>
        <li>
          <span className="rule-icon" aria-hidden="true"><CircleAlert size={20} strokeWidth={2} /></span>
          <span>
            <strong>Simulated vs live, and payouts.</strong> Confirm whether funded
            accounts are simulated or live, the payout conditions and schedule, and
            any restrictions that apply after funding. The cheapest evaluation is
            not good value if the payout terms do not suit you.
          </span>
        </li>
      </ul>

      <h2>Who it may — and may not — suit</h2>
      <div className="grid">
        <div className="card">
          <h3>May suit you educationally if…</h3>
          <ul>
            <li>You are consistent on demo and want to compare programme structures</li>
            <li>You enjoy reading rulebooks carefully and planning around them</li>
            <li>Your risk per trade is small and fixed, whatever the account size</li>
            <li>Losing the fee would be annoying, not harmful</li>
          </ul>
        </div>
        <div className="card">
          <h3>Probably not yet if…</h3>
          <ul>
            <li>Choice leaves you dithering, or you would pick on headline size alone</li>
            <li>You are still proving your strategy, or your journal has gaps</li>
            <li>You would need to trade bigger or faster than your rules allow</li>
            <li>The fee is money you cannot comfortably afford to lose</li>
          </ul>
        </div>
      </div>
      <p>
        A useful exercise, whichever firm you are considering: take your last
        stretch of demo trades and replay them against the programme&apos;s rules
        on paper. Would you have breached the daily limit? Broken a consistency
        rule? That honest rehearsal costs nothing and tells you more than any
        review could.
      </p>

      <h2>The risks, stated plainly</h2>
      <p>
        Purchasing an evaluation does not guarantee funding, profits or payouts.
        Fees can be lost in full, one rule breach can end the account, and
        programme terms can change. Choose slowly, read everything, and never let
        a promotion rush you past the readiness questions.
      </p>
      <p>
        <a
          className="btn"
          href={partnerUrl(partner)}
          target="_blank"
          rel="noopener sponsored"
        >
          Visit {partner.name} and compare the current programmes{' '}
          <ExternalLink size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} />
        </a>
      </p>
      <p className="small muted">
        Affiliate link — we may receive a commission if you purchase through it, at
        no extra cost to you. Last verified: {verified}. Check the provider for
        current programmes, fees and terms.
      </p>

      <CommunityInvite line="Comparing programmes and unsure which rules would suit your style?" />

      <div className="warn">
        <strong>Risk warning:</strong> {RISK_WARNING} Evaluation fees can be lost
        and funding is never guaranteed. Education only — not personalised advice
        or a recommendation to purchase.
      </div>

      <NextStep
        title="Start with the concepts, not the firms"
        text="Our prop firm hub explains evaluation structures, drawdown types and payout restrictions, plus a readiness checklist to work through first."
        href="/prop-firms"
        cta="Back to the prop firm hub"
      />
      <p className="small muted">
        Still building consistency? The{' '}
        <Link href="/start-here">free Start Here roadmap</Link> is the right place
        to be.
      </p>
    </>
  );
}
