import Link from 'next/link';
import {
  Briefcase,
  ClipboardCheck,
  TrendingDown,
  Target,
  ListChecks,
  CircleAlert,
  ExternalLink,
} from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';
import { AFFILIATE_DISCLOSURE, partnersByCategory, partnerUrl } from '@/lib/affiliates';
import { RISK_WARNING } from '@/lib/data';

export const metadata = {
  title: 'Prop Firms Explained — ForexMasterProFX',
  description:
    'What prop firms are, how evaluations and drawdown rules work, why traders fail, and a readiness checklist — with educational profiles of FTMO, Blue Guardian and The 5%ers.',
};

const CONCEPTS = [
  {
    title: 'Simulated vs live funded accounts',
    body: 'This distinction matters more than most people realise. Many prop firm accounts are simulated: you trade in a demo-like environment, the firm may copy or mirror trades at its own discretion, and any "profits" are paid out by the firm under its rules rather than coming from real market positions in your name. Some firms offer genuinely live funded accounts at some stage. Neither is automatically good or bad, but you should know exactly which you are buying, because it affects how payouts, rules and the firm\'s incentives work. The provider\'s own terms are the only reliable source.',
  },
  {
    title: 'Daily drawdown vs overall drawdown',
    body: 'Almost every evaluation limits how much you can lose in two ways. A daily drawdown (daily loss limit) caps how much you can lose in a single day; an overall (maximum) drawdown caps your total loss from the starting point. Breach either one and the account is typically closed, however well you were doing before. For a one-trade-a-day strategy with small fixed risk, these limits should rarely bite — if your normal trading comes anywhere near them, your risk per trade is too big for that account.',
  },
  {
    title: 'Static vs trailing drawdown',
    body: 'A static drawdown is measured from your starting balance and never moves. A trailing drawdown follows your account upwards as it grows — sometimes based on balance, sometimes on equity including open trades — so the floor rises beneath you and yesterday\'s profits become part of what you must protect. Trailing rules are generally stricter in practice and catch out traders who do not understand them. Always check which type applies, and exactly how it is calculated, before paying for an evaluation.',
  },
  {
    title: 'Consistency rules',
    body: 'Some firms require your profits to be spread reasonably evenly — for example, limiting how much of your total profit can come from a single day or a single trade. The idea is to reward steady trading rather than one lucky gamble. A mechanical one-trade-a-day approach fits that spirit well, but the exact rule, if any, varies by firm and programme, so read it carefully and plan around it rather than discovering it at payout time.',
  },
  {
    title: 'Profit targets',
    body: 'Evaluations usually ask you to reach a profit target within the rules — sometimes in one phase, sometimes across two or more phases, sometimes with minimum trading days attached. A target is a hurdle, not a promise: reaching it qualifies you for the next stage under the firm\'s terms, and missing it usually means the fee is gone. Resist the urge to force trades to chase a target near a deadline; that is how accounts get blown.',
  },
  {
    title: 'Why traders fail evaluations',
    body: 'Rarely because of one bad trade. The usual culprits are risking too much per trade, revenge trading after a loss, breaking their own rules under pressure, misunderstanding the drawdown calculation, or buying an evaluation before they were consistent on demo. In other words: psychology and preparation, not strategy secrets. That is encouraging, really — those are things you can work on for free before spending anything.',
  },
  {
    title: 'Payout restrictions',
    body: 'Passing an evaluation is not the same as being paid. Payouts are governed by the firm\'s terms: there may be minimum trading days, consistency conditions, identity checks, payout schedules, and rules about how and when profits can be withdrawn. Funding and payouts are never guaranteed, and terms can change. Read the payout rules before you buy, not after you pass — and keep records of everything.',
  },
];

const READINESS = [
  'You have traded your strategy on demo, following the rules exactly, for a sustained period — and your journal proves it.',
  'You can state your risk per trade without hesitating, and it is small enough that a normal losing streak would not breach a daily or overall drawdown limit.',
  'You have practised trading as if drawdown limits applied, including stopping for the day after your one trade, win or lose.',
  'You have read the specific firm\'s current rules in full: drawdown type, daily loss, consistency, news and weekend rules, and payout terms.',
  'You understand whether the account is simulated or live, and what that means for payouts.',
  'You can afford to lose the evaluation fee entirely, without it affecting your life or your judgement.',
  'You are buying the evaluation to test disciplined execution — not because you need the money or feel pressure to pass.',
];

export default function PropFirms() {
  const firms = partnersByCategory('Prop firm');

  return (
    <>
      <SectionHeader
        icon={Briefcase}
        eyebrow="Prop firm education"
        title="Prop firms, explained honestly"
        sub="How evaluations, drawdown rules and payouts really work — and why demo consistency should always come first."
      />
      <p>
        A proprietary trading firm — a &ldquo;prop firm&rdquo; — offers traders the
        chance to trade a larger account than they could fund themselves, in
        exchange for following strict risk rules and sharing any profits under the
        firm&apos;s terms. For retail traders, the usual route in is an evaluation:
        you pay a fee, trade a simulated account against a profit target and
        drawdown limits, and if you pass, you may qualify for a funded account.
      </p>
      <p>
        It can sound like a shortcut, so let us be plain: evaluation fees can be
        lost, most people who attempt evaluations do not pass them, and funding
        and payouts are never guaranteed. A prop firm does not make an unproven
        trader profitable — it simply gives a disciplined, consistent trader a
        bigger account to be disciplined with. That is why this page spends more
        time on rules and readiness than on firms.
      </p>

      <p className="disclosure">
        {AFFILIATE_DISCLOSURE} The three firms below are listed because they are
        well-known names our members ask about; the order is not a ranking, and we
        never rank firms by commission. Always read the provider&apos;s current
        rules before paying for anything.
      </p>

      <h2 style={{ marginTop: 28 }}>The concepts you must understand first</h2>
      <div className="grid">
        {CONCEPTS.map((c) => (
          <div className="card" key={c.title}>
            <span className="card-icon" aria-hidden="true">
              <TrendingDown size={24} strokeWidth={2} />
            </span>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </div>
        ))}
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <CircleAlert size={24} strokeWidth={2} />
          </span>
          <h3>Fees can be lost — plan for it</h3>
          <p>
            Treat an evaluation fee as money spent on a test, not an investment
            that must pay you back. If losing the fee would hurt, or would pressure
            you into over-trading to &ldquo;win it back&rdquo;, you are not ready to
            buy one yet. Demo practice costs nothing and builds exactly the skills
            evaluations measure.
          </p>
        </div>
      </div>

      <h2 style={{ marginTop: 28 }}>Firms our members ask about</h2>
      <p>
        Educational profiles, in no particular order. Each explains what the firm
        offers in general terms and how to evaluate it against your own readiness —
        current fees, targets and rules live on the provider&apos;s site, because
        they change.
      </p>
      <div className="grid">
        {firms.map((partner) => (
          <div className="card partner-card" key={partner.id}>
            <h3>{partner.name}</h3>
            <p className="muted small">{partner.category}</p>
            <p>{partner.blurb}</p>
            <div className="partner-actions">
              {partner.guidePath ? (
                <Link className="btn secondary" href={partner.guidePath}>
                  Read our {partner.name} guide
                </Link>
              ) : null}
              <a
                className="btn"
                href={partnerUrl(partner)}
                target="_blank"
                rel="noopener sponsored"
              >
                Visit {partner.name}{' '}
                <ExternalLink size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} />
              </a>
            </div>
          </div>
        ))}
      </div>
      <p className="disclosure">{AFFILIATE_DISCLOSURE}</p>

      <h2 style={{ marginTop: 28 }}>Comparing firms: compare the rules, not the marketing</h2>
      <p>
        Evaluation structures come in a few broad types — single-phase, two-phase,
        and longer-term growth-style programmes are all common in this market — but
        the details that decide whether an account suits you are firm-specific and
        change over time. Use this table as a checklist and fill in each cell from
        the provider&apos;s current rules before you spend anything.
      </p>
      <table>
        <thead>
          <tr>
            <th>Rule to check</th>
            <th>FTMO</th>
            <th>Blue Guardian</th>
            <th>The 5%ers</th>
          </tr>
        </thead>
        <tbody>
          {[
            'Evaluation structure and phases',
            'Profit target(s) and minimum trading days',
            'Daily loss limit',
            'Overall drawdown — static or trailing, and how it is calculated',
            'Consistency rules',
            'News trading and weekend holding rules',
            'Simulated or live funded account',
            'Payout terms, schedule and restrictions',
            'Evaluation fee and any refund conditions',
          ].map((row) => (
            <tr key={row}>
              <td>{row}</td>
              <td>See provider for current rules</td>
              <td>See provider for current rules</td>
              <td>See provider for current rules</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={{ marginTop: 28 }}>
        <ListChecks size={22} aria-hidden="true" style={{ verticalAlign: '-4px', marginRight: 8 }} />
        Readiness checklist
      </h2>
      <p>
        Be honest with yourself here — nobody else can do this part for you. If you
        cannot tick every box, the kindest and cheapest next step is more demo
        practice, not an evaluation fee.
      </p>
      <ul className="rule-list">
        {READINESS.map((item) => (
          <li key={item}>
            <span className="rule-icon" aria-hidden="true">
              <ClipboardCheck size={20} strokeWidth={2} />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <p>
        <Target size={18} aria-hidden="true" style={{ verticalAlign: '-3px', marginRight: 6 }} />
        Our own approach is deliberately unglamorous: one EUR/USD trade a day, a
        mechanical 1:2 setup, everything journalled — 11 diary trades so far, 7
        wins and 4 losses for +10R. That kind of steady, rules-based record is
        exactly what evaluations are designed to test.
      </p>

      <CommunityInvite line="Trying to get your head around drawdown rules before risking a fee?" />

      <div className="warn">
        <strong>Risk warning:</strong> {RISK_WARNING} Prop firm evaluations involve
        fees that can be lost, and purchasing an evaluation does not guarantee
        funding, profits or payouts. Education only — nothing here is personalised
        advice.
      </div>

      <NextStep
        title="Build the consistency first"
        text="Our free roadmap takes you from foundations to demo practice in the right order, so an evaluation — if you ever choose one — tests skills you already have."
        href="/start-here"
        cta="Open your free roadmap"
      />
    </>
  );
}
