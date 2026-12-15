import Link from 'next/link';
import {
  Trophy,
  ListChecks,
  ShieldCheck,
  CircleAlert,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';
import { AFFILIATE_DISCLOSURE, getPartner, partnerUrl } from '@/lib/affiliates';
import { RISK_WARNING } from '@/lib/data';

export const metadata = {
  title: 'FTMO — Educational Guide | ForexMasterProFX',
  description:
    'What FTMO offers in general terms, how to evaluate its rules — drawdown, daily loss, consistency, news and payout terms — and who an evaluation may or may not suit.',
};

export default function Ftmo() {
  const partner = getPartner('ftmo');
  const verified = new Date(`${partner.lastVerified}T00:00:00Z`).toLocaleDateString(
    'en-GB',
    { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' },
  );

  return (
    <>
      <SectionHeader
        icon={Trophy}
        eyebrow="Prop firm guide · Education only"
        title="FTMO"
        sub="One of the best-known names in the evaluation world — useful to study, whether or not you ever buy one."
      />

      <p className="disclosure">
        {AFFILIATE_DISCLOSURE} <span className="verified">Last verified: {verified}</span>
      </p>

      <h2>What FTMO offers, in general terms</h2>
      <p>
        FTMO is a well-known prop firm built around the evaluation model: you pay a
        fee to trade a simulated account, aim to reach a profit target while
        staying inside daily and overall loss limits, and — if you pass every stage
        under the firm&apos;s terms — you may qualify for a funded account where
        profits are shared according to those terms. Because FTMO is so widely
        discussed, its structure is often the reference point people use when
        learning how evaluations work in general.
      </p>
      <p>
        We deliberately do not list fees, targets or payout percentages here: they
        vary by account size and programme, and they change. Anything that would
        influence your decision should be read on FTMO&apos;s official site, in
        its current form, before you pay for anything.
      </p>

      <h2>How to evaluate it properly</h2>
      <p>
        Treat the rulebook as the product — because, in effect, it is. Before
        considering an FTMO evaluation, work through these questions on the
        provider&apos;s site and write the answers down:
      </p>
      <ul className="rule-list">
        <li>
          <span className="rule-icon" aria-hidden="true"><ListChecks size={20} strokeWidth={2} /></span>
          <span>
            <strong>Drawdown and daily loss.</strong> What are the daily and overall
            loss limits, is the overall drawdown static or trailing, and is it
            measured on balance or equity (including open trades)? Then check your
            own risk per trade against those numbers honestly.
          </span>
        </li>
        <li>
          <span className="rule-icon" aria-hidden="true"><BookOpen size={20} strokeWidth={2} /></span>
          <span>
            <strong>Phases, targets and time.</strong> How many evaluation phases
            are there, what must you achieve in each, are there minimum trading
            days, and is there any time limit? A structure that forces rushed
            trading suits nobody.
          </span>
        </li>
        <li>
          <span className="rule-icon" aria-hidden="true"><ShieldCheck size={20} strokeWidth={2} /></span>
          <span>
            <strong>Trading rules.</strong> Check the current rules on consistency,
            news trading, holding positions over the weekend, and any prohibited
            strategies. Make sure your normal, mechanical routine fits inside them
            without contortions.
          </span>
        </li>
        <li>
          <span className="rule-icon" aria-hidden="true"><CircleAlert size={20} strokeWidth={2} /></span>
          <span>
            <strong>Simulated vs live, and payouts.</strong> Understand whether
            funded accounts are simulated or live, how and when payouts are made,
            what conditions attach to them, and what happens to the account after a
            payout. Passing is only the middle of the story.
          </span>
        </li>
      </ul>

      <h2>Who it may — and may not — suit</h2>
      <div className="grid">
        <div className="card">
          <h3>May suit you educationally if…</h3>
          <ul>
            <li>You are already consistent on demo, with a journal to prove it</li>
            <li>Your risk per trade sits comfortably inside typical loss limits</li>
            <li>You like clear, structured rules and can follow them under pressure</li>
            <li>You can afford to lose the fee without it changing your behaviour</li>
          </ul>
        </div>
        <div className="card">
          <h3>Probably not yet if…</h3>
          <ul>
            <li>You are still learning the basics or chopping and changing strategies</li>
            <li>You need the money, or passing feels urgent</li>
            <li>Losses tend to trigger revenge trading or bigger position sizes</li>
            <li>You have not read the current rules in full</li>
          </ul>
        </div>
      </div>
      <p>
        None of that is a judgement — most traders start in the second column, and
        demo practice is exactly how you move to the first. Neal&apos;s own diary
        is public for a reason: one mechanical EUR/USD trade a day, wins and losses
        shown, is the sort of steady record an evaluation is designed to test.
      </p>

      <h2>The risks, stated plainly</h2>
      <p>
        Purchasing an evaluation does not guarantee funding, profits or payouts.
        The fee can be lost in full, a single rule breach can close the account,
        and terms can change. Never buy an evaluation with money you cannot afford
        to lose, and never let a deadline talk you into trades your rules would not
        take.
      </p>
      <p>
        <a
          className="btn"
          href={partnerUrl(partner)}
          target="_blank"
          rel="noopener sponsored"
        >
          Visit {partner.name} and read the current rules{' '}
          <ExternalLink size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} />
        </a>
      </p>
      <p className="small muted">
        Affiliate link — we may receive a commission if you purchase through it, at
        no extra cost to you. Last verified: {verified}. Check the provider for
        current fees, targets and terms.
      </p>

      <CommunityInvite line="Reading evaluation rules and wondering how they would fit your routine?" />

      <div className="warn">
        <strong>Risk warning:</strong> {RISK_WARNING} Evaluation fees can be lost
        and funding is never guaranteed. Education only — not personalised advice
        or a recommendation to purchase.
      </div>

      <NextStep
        title="Understand the whole landscape first"
        text="Our prop firm hub explains drawdown types, consistency rules, payout restrictions and a readiness checklist — read it before comparing any firm."
        href="/prop-firms"
        cta="Back to the prop firm hub"
      />
      <p className="small muted">
        New to trading altogether? Start with the{' '}
        <Link href="/start-here">free Start Here roadmap</Link> instead.
      </p>
    </>
  );
}
