import Link from 'next/link';
import { BookOpenCheck, ChartCandlestick, MonitorSmartphone, NotebookPen, Wrench } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';
import WorkspaceGuide from '@/components/WorkspaceGuide';
import { AFFILIATE_DISCLOSURE, getPartner, partnerUrl } from '@/lib/affiliates';
import { RISK_WARNING } from '@/lib/data';

export const metadata = {
  title: 'Recommended Trading Tools — ForexMasterProFX',
  description:
    'The simple workspace Neal genuinely uses: TradingView for charts, LuxAlgo Sessions for the Sydney range, MT5 for demo practice and execution, and the free ForexMasterProFX journal. Free options first — no expensive subscriptions needed.',
};

export default function Tools() {
  const tradingView = getPartner('tradingview');
  const luxAlgo = getPartner('luxalgo');

  return (
    <>
      <SectionHeader
        icon={Wrench}
        eyebrow="Simple tools, honestly explained"
        title="Recommended Trading Tools"
        sub="Four tools, each with one clear job. This is the workspace Neal genuinely uses every trading day — nothing fancy, and most of it free."
      />

      <p>
        When you are starting out, it is easy to believe you need a wall of monitors,
        five subscriptions and a piece of software that promises to do the thinking
        for you. You don&apos;t. Our strategy is one pair (EUR/USD), one trade a day,
        same mechanical rules every time — so the tools only need to do a few things
        well: show you a clean chart, mark the Sydney session range, let you practise
        safely, and help you keep an honest record.
      </p>
      <p>
        Below is exactly what Neal uses and why, how each piece fits with the others,
        and the free alternative for every single one. If a tool ever stops earning
        its place, drop it — the rules matter, not the software.
      </p>

      <div className="grid">
        <article className="card partner-card">
          <span className="card-icon" aria-hidden="true">
            <ChartCandlestick size={24} strokeWidth={2} />
          </span>
          <h3>TradingView — your charts</h3>
          <p>
            <strong>Why:</strong> this is where Neal does all of his chart analysis.
            The charts are clear, the drawing tools are simple, and Bar Replay lets
            you practise the strategy on historical price action, candle by candle,
            without risking a penny.
          </p>
          <p>
            <strong>How it fits:</strong> TradingView is the &ldquo;looking&rdquo; part
            of the workspace. You mark the Sydney range here and watch for the
            confirming 5-minute close. It sits alongside your broker or prop firm
            account; it is not where trades are placed.
          </p>
          <p>
            <strong>Free alternative:</strong> the free TradingView plan is enough to
            get started, and other charting platforms exist too — most brokers offer
            charting of their own. What matters is a clean EUR/USD chart you can read
            properly.
          </p>
          <div className="partner-actions">
            <Link className="btn" href="/tools/tradingview">
              TradingView setup guide
            </Link>
            <a
              className="btn secondary"
              href={partnerUrl(tradingView)}
              target="_blank"
              rel="noopener noreferrer sponsored"
            >
              Visit TradingView
            </a>
          </div>
        </article>

        <article className="card partner-card">
          <span className="card-icon" aria-hidden="true">
            <BookOpenCheck size={24} strokeWidth={2} />
          </span>
          <h3>LuxAlgo Sessions — the Sydney range</h3>
          <p>
            <strong>Why:</strong> this TradingView indicator draws the Sydney session
            range on Neal&apos;s chart, so the high and low he is watching are clear
            at a glance. No squinting, no guesswork about where the range sits.
          </p>
          <p>
            <strong>How it fits:</strong> it runs inside TradingView, on top of your
            EUR/USD chart. It is a visual aid only — it does not predict direction,
            and it is not a buy or sell signal. The rules decide; the indicator just
            draws the lines.
          </p>
          <p>
            <strong>Free alternative:</strong> draw the range yourself with two
            horizontal lines at the session high and low. It takes a minute, costs
            nothing, and honestly teaches you to see the range properly. Our tutorial
            covers both ways.
          </p>
          <div className="partner-actions">
            <Link className="btn" href="/tools/luxalgo-sessions">
              LuxAlgo Sessions tutorial
            </Link>
            <a
              className="btn secondary"
              href={partnerUrl(luxAlgo)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit LuxAlgo (official site)
            </a>
          </div>
        </article>

        <article className="card partner-card">
          <span className="card-icon" aria-hidden="true">
            <MonitorSmartphone size={24} strokeWidth={2} />
          </span>
          <h3>MetaTrader 5 — practice and execution</h3>
          <p>
            <strong>Why:</strong> MT5 is the platform many brokers and prop firms use
            for their accounts. It is where demo practice happens, and — where your
            provider supports it — where live trades are actually placed.
          </p>
          <p>
            <strong>How it fits:</strong> think of it as the other side of the desk
            from TradingView. You analyse on TradingView, then, if the rules give you
            a trade, you place the order yourself on MT5 or whichever platform your
            broker or prop firm provides. There is no magic connection between the
            two, and you should never assume one exists.
          </p>
          <p>
            <strong>Free alternative:</strong> demo accounts are free, and your broker
            or prop firm will tell you which platforms they support — that might be
            MT5, an earlier version, or their own platform. Use what they support,
            and practise on demo until the routine is boring.
          </p>
        </article>

        <article className="card partner-card">
          <span className="card-icon" aria-hidden="true">
            <NotebookPen size={24} strokeWidth={2} />
          </span>
          <h3>ForexMasterProFX Journal — your honest record</h3>
          <p>
            <strong>Why:</strong> a journal stops you lying to yourself. Logging every
            trade — and every no-trade day — is how you prove to yourself whether you
            are following the rules, and it is the habit that separates traders who
            improve from traders who just remember their wins.
          </p>
          <p>
            <strong>How it fits:</strong> it sits alongside everything else. After the
            session, win, lose or no trade, you record what the rules said and what
            you actually did. Over weeks, that record becomes your real education.
          </p>
          <p>
            <strong>Free alternative:</strong> our journal is free, but a simple
            spreadsheet or even a notebook works too. The format does not matter —
            writing it down honestly does.
          </p>
          <div className="partner-actions">
            <Link className="btn" href="/journal">
              Open the free journal
            </Link>
          </div>
        </article>
      </div>

      <p className="disclosure">{AFFILIATE_DISCLOSURE}</p>

      <WorkspaceGuide />

      <p className="warn">{RISK_WARNING}</p>

      <CommunityInvite line="Not sure which of these you actually need, or stuck getting set up?" />

      <NextStep
        title="New to all of this? Start with the roadmap"
        text="The free Start Here roadmap puts learning, setup and practice in the right order, so you only set up each tool when you actually need it."
        href="/start-here"
        cta="Open your free roadmap"
      />
    </>
  );
}
