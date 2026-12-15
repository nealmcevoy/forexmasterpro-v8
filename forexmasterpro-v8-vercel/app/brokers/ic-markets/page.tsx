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
  title: 'IC Markets — Educational Profile | ForexMasterProFX',
  description:
    'An honest educational profile of IC Markets: what to check before opening an account, regulation, account types, costs, platforms and demo-first guidance. No affiliate link.',
};

export default function IcMarkets() {
  const partner = getPartner('ic-markets');
  const verified = new Date(`${partner.lastVerified}T00:00:00Z`).toLocaleDateString(
    'en-GB',
    { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' },
  );

  return (
    <>
      <SectionHeader
        icon={Building2}
        eyebrow="Broker profile · Education only"
        title="IC Markets"
        sub="A large retail forex and CFD broker, profiled here so you know what to check — not as a recommendation."
      />

      <p className="disclosure">
        ForexMasterProFX has no affiliate partnership with IC Markets at present and
        earns nothing if you sign up. This is an educational profile; the link below
        goes to the official website. <span className="verified">Last verified: {verified}</span>
      </p>

      <h2>What IC Markets is, in general terms</h2>
      <p>
        IC Markets is a large, well-known retail broker offering forex and CFD
        trading to individual traders in many countries. Like other brokers of its
        kind, it typically offers a choice of account types — standard accounts
        where the cost is built into the spread, and raw-spread style accounts
        where tighter spreads come with a per-trade commission — along with the
        MetaTrader platforms most retail traders are familiar with. Exact account
        features, costs and availability depend on where you live and change over
        time, so treat everything here as a starting point and confirm the details
        on the official site.
      </p>
      <p>
        Being large and well known is not, on its own, a reason to choose any
        broker. What matters is whether the specific entity you would be signing up
        with is properly regulated for clients in your country, what your total
        trading costs would be, and whether the platform suits the way you trade.
      </p>

      <h2>What to check before opening an account</h2>
      <ul className="rule-list">
        <li>
          <span className="rule-icon" aria-hidden="true"><ShieldCheck size={20} strokeWidth={2} /></span>
          <span>
            <strong>Regulation for your country.</strong> Large brokers often operate
            through several legal entities in different jurisdictions. If you are in
            the UK, check whether your account would be held with an FCA-authorised
            firm — you can verify this on the FCA register — and what protections
            that gives you, such as segregated client money and negative balance
            protection. An offshore entity may not offer UK protections, so never
            accept an account structure you do not understand, and never try to
            circumvent protections.
          </span>
        </li>
        <li>
          <span className="rule-icon" aria-hidden="true"><Scale size={20} strokeWidth={2} /></span>
          <span>
            <strong>Account types and total costs.</strong> Compare the standard and
            raw-spread style accounts on total cost — spread plus any commission —
            for EUR/USD at the time of day you would actually trade. Also check for
            overnight (swap) charges, inactivity fees and withdrawal fees in the
            current terms.
          </span>
        </li>
        <li>
          <span className="rule-icon" aria-hidden="true"><ListChecks size={20} strokeWidth={2} /></span>
          <span>
            <strong>Platforms and practicalities.</strong> Confirm which platforms
            are offered to clients in your country (MT4/MT5 are commonly available),
            how deposits and withdrawals work, what identity checks are required,
            and how responsive support is when you have a question. Test support
            with a simple question before depositing — it tells you a lot.
          </span>
        </li>
        <li>
          <span className="rule-icon" aria-hidden="true"><FlaskConical size={20} strokeWidth={2} /></span>
          <span>
            <strong>Demo first, always.</strong> Open a demo account before any live
            account. Practise marking the Sydney range, placing orders with a stop
            loss and a 1:2 target, and recording every trade in your journal —
            including the no-trade days. Only consider live trading, with small
            size, once the routine is boringly consistent on demo.
          </span>
        </li>
      </ul>

      <h2>General considerations</h2>
      <p>
        These are general points to weigh up with any large broker, not verified
        claims about IC Markets specifically:
      </p>
      <div className="grid">
        <div className="card">
          <h3>Possible advantages to check</h3>
          <ul>
            <li>A choice of account types, so you can compare total costs properly</li>
            <li>Familiar MetaTrader platforms, widely documented and supported</li>
            <li>Demo accounts for practising without risking money</li>
            <li>An established name with plenty of independent information available</li>
          </ul>
        </div>
        <div className="card">
          <h3>Possible drawbacks to check</h3>
          <ul>
            <li>Your account may sit with an entity outside your country — check the protections</li>
            <li>Raw-spread accounts add commissions you must factor into every trade</li>
            <li>Choice can be overwhelming for beginners; more options is not always better</li>
            <li>Costs, leverage and terms vary by region and change — always re-check</li>
          </ul>
        </div>
      </div>

      <h2>Our honest take</h2>
      <p>
        Neal&apos;s approach does not depend on any particular broker: one EUR/USD
        trade a day, mechanical rules, small fixed risk. Any properly regulated
        broker with fair costs and a reliable platform can support that. If you
        look at IC Markets, do the regulation and cost checks above, spend proper
        time on demo, and let your journal — not marketing — tell you whether it
        suits you.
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

      <CommunityInvite line="Working through broker checks and not sure what to look for?" />

      <div className="warn">
        <strong>Risk warning:</strong> {RISK_WARNING} Leveraged forex and CFDs are
        high-risk and most retail traders lose money. Education only — this profile
        is not personalised advice or a recommendation to open an account.
        <CircleAlert size={16} aria-hidden="true" style={{ verticalAlign: '-3px', marginLeft: 6 }} />
      </div>

      <NextStep
        title="Compare the basics first"
        text="Our broker hub explains regulation, account types, leverage and costs in plain English, so you can judge any broker — including this one — with clear eyes."
        href="/brokers"
        cta="Back to the broker hub"
      />
      <p className="small muted">
        Or start from the beginning with the{' '}
        <Link href="/start-here">free Start Here roadmap</Link>.
      </p>
    </>
  );
}
