import Link from 'next/link';
import {
  Building2,
  ShieldCheck,
  ListChecks,
  FlaskConical,
  Scale,
  CircleAlert,
  ExternalLink,
} from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';
import { getPartner, partnerUrl } from '@/lib/affiliates';
import { RISK_WARNING } from '@/lib/data';

export const metadata = {
  title: 'Vantage — Educational Profile | ForexMasterProFX',
  description:
    'An honest educational profile of Vantage: what to check before opening an account, regulation, account types, costs, platforms and demo-first guidance. No affiliate link.',
};

export default function Vantage() {
  const partner = getPartner('vantage');
  const verified = new Date(`${partner.lastVerified}T00:00:00Z`).toLocaleDateString(
    'en-GB',
    { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' },
  );

  return (
    <>
      <SectionHeader
        icon={Building2}
        eyebrow="Broker profile · Education only"
        title="Vantage"
        sub="A retail forex and CFD broker, profiled here so you know what to check — not as a recommendation."
      />

      <p className="disclosure">
        ForexMasterProFX has no affiliate partnership with Vantage at present and
        earns nothing if you sign up. This is an educational profile; the link below
        goes to the official website. <span className="verified">Last verified: {verified}</span>
      </p>

      <h2>What Vantage is, in general terms</h2>
      <p>
        Vantage is a retail broker offering forex and CFD trading to individual
        traders in a number of countries. Brokers of this kind typically offer a
        range of account types — from standard accounts where trading costs are
        built into the spread, to raw-spread style accounts with tighter spreads
        plus a commission — and access through familiar platforms such as
        MetaTrader. What is actually available to you, and on what terms, depends
        on your country of residence and can change, so confirm everything on the
        official site rather than relying on summaries like this one.
      </p>
      <p>
        A broker&apos;s job is simply to give you market access and look after your
        money properly. Judge Vantage — or any broker — on regulation, total costs,
        platform reliability and how it treats withdrawals, not on promotions or
        how the website looks.
      </p>

      <h2>What to check before opening an account</h2>
      <ul className="rule-list">
        <li>
          <span className="rule-icon" aria-hidden="true"><ShieldCheck size={20} strokeWidth={2} /></span>
          <span>
            <strong>Regulation for your country.</strong> Find out exactly which
            legal entity your account would be held with. UK readers should check
            whether that entity is authorised and regulated by the FCA — verifiable
            on the FCA register — and what that means for client-money protection
            and negative balance protection. Accounts held with offshore entities
            may not come with UK protections, so understand the structure before
            depositing, and never try to get around safeguards.
          </span>
        </li>
        <li>
          <span className="rule-icon" aria-hidden="true"><Scale size={20} strokeWidth={2} /></span>
          <span>
            <strong>Account types and total costs.</strong> Work out the full cost
            per trade on EUR/USD — spread plus any commission — for each account
            type, at the time of day you trade. Check overnight (swap) charges,
            inactivity fees and any deposit or withdrawal fees in the current terms
            too; small costs add up over hundreds of one-a-day trades.
          </span>
        </li>
        <li>
          <span className="rule-icon" aria-hidden="true"><ListChecks size={20} strokeWidth={2} /></span>
          <span>
            <strong>Platforms and practicalities.</strong> Confirm the platforms
            offered in your country (MT4/MT5 are commonly available), the deposit
            and withdrawal methods and timescales, and the identity checks involved.
            Ask support a basic question before you deposit and see how clear and
            helpful the answer is.
          </span>
        </li>
        <li>
          <span className="rule-icon" aria-hidden="true"><FlaskConical size={20} strokeWidth={2} /></span>
          <span>
            <strong>Demo first, always.</strong> Practise the full routine on a demo
            account: mark the Sydney range, wait for the confirmed break, place the
            order with its stop and 1:2 target, and journal the result. Demo
            consistency comes first — live money, if ever, comes a long way second
            and starts small.
          </span>
        </li>
      </ul>

      <h2>General considerations</h2>
      <p>
        These are general points to weigh up with any retail broker, not verified
        claims about Vantage specifically:
      </p>
      <div className="grid">
        <div className="card">
          <h3>Possible advantages to check</h3>
          <ul>
            <li>Several account types, letting you compare total costs for your style</li>
            <li>Well-known MetaTrader platforms with lots of learning material around</li>
            <li>Demo trading so you can practise the routine risk-free</li>
            <li>An established retail broker with information you can cross-check</li>
          </ul>
        </div>
        <div className="card">
          <h3>Possible drawbacks to check</h3>
          <ul>
            <li>Entity and regulation depend on your country — protections may differ</li>
            <li>Headline spreads rarely tell the whole cost story; add commissions</li>
            <li>Promotions can distract from the checks that actually protect you</li>
            <li>Terms, leverage and availability change — re-check before deciding</li>
          </ul>
        </div>
      </div>

      <h2>Our honest take</h2>
      <p>
        The ForexMasterProFX approach — one mechanical EUR/USD trade a day, small
        fixed risk, everything journalled — does not need a particular broker. It
        needs a properly regulated one with fair, transparent costs and a platform
        you can operate calmly. If Vantage is on your shortlist, run the checks
        above, spend real time on demo, and decide from evidence in your journal
        rather than from anyone&apos;s marketing, including ours.
      </p>
      <p>
        <a
          className="btn"
          href={partnerUrl(partner)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit the official {partner.name} website{' '}
          <ExternalLink size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} />
        </a>
      </p>
      <p className="small muted">
        Official-site link only — no affiliate partnership is in place, so we earn
        nothing if you sign up. Last verified: {verified}. Terms change; check the
        provider for current details.
      </p>

      <CommunityInvite line="Comparing brokers and want a second pair of eyes on the basics?" />

      <div className="warn">
        <strong>Risk warning:</strong> {RISK_WARNING} Leveraged forex and CFDs are
        high-risk and most retail traders lose money. Education only — this profile
        is not personalised advice or a recommendation to open an account.
        <CircleAlert size={16} aria-hidden="true" style={{ verticalAlign: '-3px', marginLeft: 6 }} />
      </div>

      <NextStep
        title="Start with the foundations"
        text="Broker choice makes far more sense once the strategy, risk rules and demo routine are clear. Our free roadmap puts everything in the right order."
        href="/start-here"
        cta="Open your free roadmap"
      />
      <p className="small muted">
        Or revisit the <Link href="/brokers">broker education hub</Link> for
        regulation, account types and costs explained.
      </p>
    </>
  );
}
