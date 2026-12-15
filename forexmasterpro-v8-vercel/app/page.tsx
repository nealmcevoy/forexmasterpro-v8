import Link from 'next/link';
import Image from 'next/image';
import {
  GraduationCap,
  Crosshair,
  BarChart3,
  NotebookPen,
  Users,
  Sprout,
  Compass,
  Landmark,
  BookOpen,
  Monitor,
  History,
  TrendingUp,
} from 'lucide-react';
import { STRIPE_CHECKOUT_URL, RISK_WARNING, backtestTotals } from '@/lib/data';
import { TOTAL_LESSONS, TOTAL_HOURS, STAGES } from '@/lib/academy';
import HeroChart from '@/components/HeroChart';
import FounderIntro from '@/components/FounderIntro';
import EmailCapture from '@/components/EmailCapture';

export const metadata = {
  title: 'ForexMasterProFX — One Strategy. One Trade a Day. No Signals. No Hype.',
  description:
    'Everything you need to start your forex journey: a free Academy, the Sydney Breakout Strategy, honest backtesting, a personal trading journal and an optional founding-member community.',
};

const ENTRY_POINTS = [
  {
    icon: Sprout,
    title: "I'm completely new to forex",
    text: "Start right at the beginning, in plain English. No experience needed, and no question is too basic.",
    href: '/start-here?experience=beginner',
    cta: 'Start from scratch',
  },
  {
    icon: Compass,
    title: 'I already trade but struggle with consistency',
    text: 'Swap strategy-hopping for one mechanical plan, clear rules and a journal that keeps you honest.',
    href: '/start-here?experience=inconsistent',
    cta: 'Find your consistency',
  },
  {
    icon: Landmark,
    title: 'I want to explore prop firm trading',
    text: 'Learn how evaluations really work — the rules, the fees and the risks — before you spend a penny.',
    href: '/start-here?experience=prop-firms',
    cta: 'Explore prop firms',
  },
];

const JOURNEY = [
  {
    icon: BookOpen,
    title: 'Learn through the free Academy',
    text: `${TOTAL_LESSONS} lessons that take you from the basics to a proper trading plan.`,
  },
  {
    icon: Monitor,
    title: 'Set up your trading workspace',
    text: 'Charts, sessions and tools, set up step by step so everything is ready before you trade.',
  },
  {
    icon: Crosshair,
    title: 'Learn the Sydney Breakout Strategy',
    text: 'One EUR/USD setup with clear, mechanical rules — the same plan every single day.',
  },
  {
    icon: History,
    title: 'Practise using guided historical exercises',
    text: 'Work through past charts and prove the rules to yourself before risking real money.',
  },
  {
    icon: NotebookPen,
    title: 'Record your performance in the trading journal',
    text: 'Log every trade, win or lose, so your progress is measured — not guessed.',
  },
  {
    icon: TrendingUp,
    title: 'Develop your skills and discipline',
    text: 'Build the patience and consistency that actually make the difference over time.',
  },
  {
    icon: Users,
    title: 'Access optional community support',
    text: 'If you want company along the way, the founding-member community is there.',
  },
];

export default function Home() {
  const t = backtestTotals();
  return (
    <>
      <section className="hero hero-center">
        <Image
          className="hero-logo"
          src="/logo.png"
          alt="ForexMasterPro — bull and bear logo"
          width={168}
          height={168}
        />
        <p className="tag">ForexMasterProFX</p>
        <h1>One Strategy. One Trade a Day. No Signals. No Hype.</h1>
        <p>
          Everything you need to start your forex journey. Learn the fundamentals, set
          up your trading tools, practise a structured strategy and develop your own
          trading process — with additional community support whenever you need a
          helping hand.
        </p>
        <p>
          <Link className="btn" href="/start-here">
            Start Your Free Trading Journey
          </Link>{' '}
          <Link className="btn ghost" href={STRIPE_CHECKOUT_URL}>
            Become a Founding Member
          </Link>
        </p>
        <HeroChart />
      </section>

      <h2>Where are you starting from?</h2>
      <p className="muted">
        Everyone arrives here at a different point. Pick the one that sounds like you
        and we&apos;ll point you down the right path — free, whichever you choose.
      </p>
      <div className="entry-points">
        {ENTRY_POINTS.map((entry) => (
          <Link key={entry.href} className="entry-point" href={entry.href}>
            <span className="card-icon" aria-hidden="true">
              <entry.icon size={24} strokeWidth={2} />
            </span>
            <h3>{entry.title}</h3>
            <p>{entry.text}</p>
            <span>{entry.cta} →</span>
          </Link>
        ))}
      </div>

      <h2>Your journey, step by step</h2>
      <p className="muted">
        No rushing, no skipping ahead. This is the order that works — learn it, set it
        up, practise it, then prove it in your journal.
      </p>
      <div className="journey">
        {JOURNEY.map((step, i) => (
          <div key={step.title} className="journey-step">
            <span className="journey-num" aria-hidden="true">
              {i + 1}
            </span>
            <span className="card-icon" aria-hidden="true">
              <step.icon size={22} strokeWidth={2} />
            </span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>

      <div className="stat-row">
        <div className="stat-card">
          <div className="stat">{TOTAL_LESSONS}</div>
          <p>free Academy lessons</p>
        </div>
        <div className="stat-card">
          <div className="stat">{STAGES.length}</div>
          <p>stages, basics to discipline</p>
        </div>
        <div className="stat-card">
          <div className="stat">~{TOTAL_HOURS} hours</div>
          <p>of structured learning</p>
        </div>
        <div className="stat-card">
          <div className="stat">
            {t.netR > 0 ? '+' : ''}
            {t.netR}R
          </div>
          <p>backtest result over {t.total} trades, before costs</p>
        </div>
      </div>

      <div className="grid" style={{ marginTop: 16 }}>
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <GraduationCap size={24} strokeWidth={2} />
          </span>
          <h3>Academy</h3>
          <p>
            {TOTAL_LESSONS} lessons in {STAGES.length} stages — about {TOTAL_HOURS}{' '}
            hours from forex foundations to a disciplined, mechanical trading plan.
            Free, forever.
          </p>
          <Link href="/academy">Open the Academy →</Link>
        </div>
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <Crosshair size={24} strokeWidth={2} />
          </span>
          <h3>Strategy</h3>
          <p>
            The Sydney breakout: EUR/USD, a confirmed 5-minute candle body-close
            outside the range, stop at the most recent defined swing inside the range,
            1:2 target, one trade a day. No break by 12:00 UK time means no trade.
          </p>
          <Link href="/strategy">See the strategy →</Link>
        </div>
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <BarChart3 size={24} strokeWidth={2} />
          </span>
          <h3>Results</h3>
          <p>
            Honest backtesting: {t.wins} wins / {t.losses} losses across {t.total}{' '}
            trades, {t.netR > 0 ? '+' : ''}
            {t.netR}R before costs — losing months included. Test it yourself; the
            full breakdown is on the Results page.
          </p>
          <Link href="/results">See the results →</Link>
        </div>
        <div className="card">
          <span className="card-icon" aria-hidden="true">
            <NotebookPen size={24} strokeWidth={2} />
          </span>
          <h3>Journal</h3>
          <p>
            Your free trading journal — keep on top of your trades, spot your habits
            and prove your progress to yourself, one day at a time.
          </p>
          <Link href="/journal">Open the journal →</Link>
        </div>
      </div>

      <div style={{ marginTop: 16 }}>
        <FounderIntro variant="compact" />
      </div>

      <section className="card member-card" style={{ marginTop: 16 }}>
        <span className="card-icon" aria-hidden="true">
          <Users size={24} strokeWidth={2} />
        </span>
        <h2>Learn for free. Grow together.</h2>
        <p>
          <strong>You don&apos;t have to figure everything out alone.</strong> The
          tools and the strategy are completely free, always. But if you want help —
          and a community around you — I&apos;ve created one, and we&apos;re building
          it from the very beginning.
        </p>
        <p>
          Founding members join at the start: ask individual educational questions,
          get help with your setup, follow my daily trading diary and trade
          breakdowns, and help shape what this community becomes. I&apos;ll be in
          there with you, through the good days and the bad ones.
        </p>
        <p>
          For the price of a couple of cups of coffee a month —{' '}
          <strong>£9.99/month</strong>, around 33p a day — we&apos;ll keep you on the
          straight and narrow and help you achieve your goals. Having the tools for
          free is great, but having the community is priceless. At the end of the
          day, that&apos;s entirely up to you.
        </p>
        <p>
          <Link className="btn" href={STRIPE_CHECKOUT_URL}>
            Become a Founding Member — £9.99/month
          </Link>{' '}
          <Link className="btn ghost" href="/community">
            See What&apos;s Included
          </Link>
        </p>
        <p className="small muted">
          First 100 paying members at £9.99/month, locked in while continuously
          subscribed. Cancel anytime.
        </p>
      </section>

      <EmailCapture variant="homepage" />

      <div className="warn">{RISK_WARNING}</div>
    </>
  );
}
