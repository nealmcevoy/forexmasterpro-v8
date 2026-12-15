import Link from 'next/link';
import {
  Landmark,
  ShieldCheck,
  Scale,
  Gauge,
  Coins,
  FlaskConical,
  Zap,
  MonitorSmartphone,
  Compass,
} from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';
import { AFFILIATE_DISCLOSURE, partnersByCategory, partnerUrl } from '@/lib/affiliates';
import { RISK_WARNING } from '@/lib/data';

export const metadata = {
  title: 'Brokers Explained — ForexMasterProFX',
  description:
    'What a forex broker is, how own-capital trading works, regulation, account types, leverage, costs and demo accounts — explained plainly, with educational profiles of IC Markets and Vantage.',
};

const TOPICS = [
  {
    icon: Compass,
    title: 'Choosing a broker',
    body: 'Start with the boring things, because they are the things that matter: is the firm regulated for clients in your country, are its costs clear, does it offer a demo account, and can you withdraw your money without a fuss? A flashy website and a big bonus offer tell you nothing about whether your funds are safe. Take your time, read the terms, and never feel rushed into depositing.',
  },
  {
    icon: ShieldCheck,
    title: 'Understanding regulation',
    body: 'Regulation is your safety net. In the UK, firms offering forex and CFDs to retail clients should be authorised and regulated by the Financial Conduct Authority (FCA) — you can check any firm on the FCA register before you deposit a penny. Regulated firms generally have to keep client money separate from their own funds, and UK retail clients usually get negative balance protection, which means you should not be able to lose more than you deposited. If a broker signs you up with an offshore entity instead, those UK protections may not apply at all. Always check which legal entity your account would actually be held with, and never try to get around protections that exist to keep you safe.',
  },
  {
    icon: Scale,
    title: 'Raw spread vs standard accounts',
    body: 'Most brokers offer two broad flavours of account. A standard account usually has no separate commission, but the spread — the gap between the buy and sell price — is wider. A raw-spread (sometimes called ECN-style) account shows tighter spreads but charges a commission per trade instead. Neither is automatically cheaper: what matters is the total cost of spread plus commission on the pair you trade, at the time of day you trade it. Compare like with like on a demo before you decide.',
  },
  {
    icon: Gauge,
    title: 'Leverage and margin',
    body: 'Leverage lets you control a position larger than your deposit, with a portion of your balance set aside as margin. It magnifies losses exactly as much as it magnifies gains, which is why most retail traders lose money. You do not need high leverage to trade a one-trade-a-day strategy with small, fixed risk — your position size should come from your risk plan, not from the maximum leverage on offer. If a broker is pushing very high leverage at you, treat that as a warning sign, not a perk.',
  },
  {
    icon: Coins,
    title: 'How costs affect a 1:2 strategy',
    body: 'Our Sydney breakout strategy aims for a 1:2 reward-to-risk ratio, and the backtest behind it (99 wins, 128 losses, +70R across 227 trades) was recorded before trading costs. In real life, every trade pays the spread, and sometimes commission and slippage too. Those costs quietly shave a little off every win and add a little to every loss, so keeping your total cost per trade low — and knowing exactly what it is — genuinely matters over hundreds of trades. It is one more reason to practise on demo and record your real costs in your journal.',
  },
  {
    icon: FlaskConical,
    title: 'Demo vs live',
    body: 'A demo account lets you practise with pretend money on live prices. It is perfect for learning the platform, testing your routine and proving you can follow the rules. What it cannot teach you is how it feels when real money is on the line — that part only comes with small, careful live trading, if and when you are ready. There is no prize for rushing: demo first, for as long as it takes, is the sensible order.',
  },
  {
    icon: Zap,
    title: 'Execution and slippage',
    body: 'Execution is how your order gets filled; slippage is the difference between the price you expected and the price you actually got. Around news releases or in quiet markets, spreads widen and fills can slip — for or against you. A mechanical strategy like ours depends on honest fills, so it is worth checking on demo how your broker behaves at the times you actually trade, and always using a stop loss so a fast market cannot turn one trade into a disaster.',
  },
  {
    icon: MonitorSmartphone,
    title: 'TradingView for analysis, MT5 for execution',
    body: 'Many traders split the job in two. TradingView is where Neal does his charting — marking the Sydney session range and planning the trade. MetaTrader 5 (MT5), the platform most brokers provide, is where orders are actually placed and managed. Using one tool for analysis and another for execution is completely normal; just make sure the prices you are looking at roughly match, and that you are comfortable placing, checking and closing orders before any real money is involved.',
  },
];

export default function Brokers() {
  const brokers = partnersByCategory('Broker');

  return (
    <>
      <SectionHeader
        icon={Landmark}
        eyebrow="Broker education"
        title="Brokers, explained plainly"
        sub="What a broker is, how trading with your own money works, and what to check before you ever open an account."
      />
      <p>
        A broker is the company that gives you access to the forex market. When you
        trade with your own capital, you deposit your own money into an account with
        them, and you place trades — usually CFDs or spot forex — through their
        platform. Your wins and losses are yours: the broker earns its money from
        spreads, commissions and other charges, not from sharing your profits.
      </p>
      <p>
        That simple fact shapes everything on this page. Because it is your money at
        risk, the broker&apos;s regulation, costs and reliability matter far more
        than its marketing. And because leveraged forex and CFDs are high-risk —
        most retail traders lose money — the goal here is education first, so you
        can make calm, informed decisions rather than rushed ones.
      </p>

      <h2 style={{ marginTop: 28 }}>The essentials, one topic at a time</h2>
      <div className="grid">
        {TOPICS.map((t) => (
          <div className="card" key={t.title}>
            <span className="card-icon" aria-hidden="true">
              <t.icon size={24} strokeWidth={2} />
            </span>
            <h3>{t.title}</h3>
            <p>{t.body}</p>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: 28 }}>Educational broker profiles</h2>
      <p>
        These are educational profiles to help you learn what to look for — not
        recommendations, and not a ranking. ForexMasterProFX has no affiliate
        partnership with either broker at present, so we earn nothing if you sign
        up. Always check regulation, account types and current terms for your own
        country on the provider&apos;s official site.
      </p>
      <div className="grid">
        {brokers.map((partner) => (
          <div className="card partner-card" key={partner.id}>
            <h3>{partner.name}</h3>
            <p className="muted small">{partner.category} · Educational profile</p>
            <p>{partner.blurb}</p>
            <div className="partner-actions">
              {partner.guidePath ? (
                <Link className="btn" href={partner.guidePath}>
                  Read the {partner.name} profile
                </Link>
              ) : null}
              <a
                className="btn secondary"
                href={partnerUrl(partner)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Official {partner.name} website
              </a>
            </div>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: 28 }}>A general comparison — and its limits</h2>
      <p>
        Broker offerings change, and they differ by country, so treat this table as
        a checklist of things to verify rather than a set of promises. Anything
        that matters to your decision should be confirmed on the provider&apos;s
        official site before you open an account.
      </p>
      <table>
        <thead>
          <tr>
            <th>Thing to check</th>
            <th>IC Markets</th>
            <th>Vantage</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Demo account</td>
            <td>Typically available — check provider</td>
            <td>Typically available — check provider</td>
          </tr>
          <tr>
            <td>Trading platforms</td>
            <td>MT4/MT5 commonly offered — check provider</td>
            <td>MT4/MT5 commonly offered — check provider</td>
          </tr>
          <tr>
            <td>Account types</td>
            <td>Standard and raw-spread styles commonly offered — check provider</td>
            <td>Standard and raw-spread styles commonly offered — check provider</td>
          </tr>
          <tr>
            <td>Regulation for your country</td>
            <td>Check provider — and verify on your regulator&apos;s register</td>
            <td>Check provider — and verify on your regulator&apos;s register</td>
          </tr>
          <tr>
            <td>Spreads, commissions and other costs</td>
            <td>Check provider for current figures</td>
            <td>Check provider for current figures</td>
          </tr>
          <tr>
            <td>Minimum deposit and leverage</td>
            <td>Check provider</td>
            <td>Check provider</td>
          </tr>
          <tr>
            <td>Affiliate link from ForexMasterProFX</td>
            <td>None — official-site link only</td>
            <td>None — official-site link only</td>
          </tr>
        </tbody>
      </table>

      <p className="disclosure">
        {AFFILIATE_DISCLOSURE} To be clear about this page in particular: no broker
        affiliate links are in place yet, so the broker links above go to the
        official sites and earn us nothing.
      </p>

      <CommunityInvite line="Not sure which account type suits a one-trade-a-day approach?" />

      <div className="warn">
        <strong>Risk warning:</strong> {RISK_WARNING} Leveraged forex and CFD
        trading can lose you money quickly. Never trade with money you cannot
        afford to lose, and consider whether you understand how CFDs work before
        opening a live account.
      </div>

      <NextStep
        title="New to all of this?"
        text="Our free roadmap walks you through learning, setup and demo practice step by step — broker choice comes after the foundations, not before."
        href="/start-here"
        cta="Open your free roadmap"
      />
    </>
  );
}
