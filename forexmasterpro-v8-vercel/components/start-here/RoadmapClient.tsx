'use client';

// Your Personal Trading Roadmap — interactive onboarding (Phase 1).
// Answers and step ticks live on this device only (localStorage);
// no account is needed and nothing is sent anywhere.
import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  BookOpen,
  ChartLine,
  Check,
  CirclePlay,
  Compass,
  ExternalLink,
  Layers,
  NotebookPen,
  RotateCcw,
  Scale,
  Sparkles,
  Target,
  Trophy,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';
import {
  AFFILIATE_DISCLOSURE,
  getPartner,
  partnerUrl,
} from '@/lib/affiliates';
import { RISK_WARNING } from '@/lib/data';
import { trackEvent } from '@/lib/analytics';

const STORAGE_KEY = 'fmp-roadmap-v1';

type Experience = 'beginner' | 'some-experience' | 'inconsistent' | 'prop-firms';
type Route = 'own-money' | 'prop-firm' | 'not-sure' | 'practice';

type RoadmapState = {
  experience: Experience | null;
  route: Route | null;
  done: string[];
};

const EXPERIENCE_OPTIONS: { value: Experience; label: string; blurb: string }[] = [
  {
    value: 'beginner',
    label: 'Complete beginner',
    blurb: 'New to trading — we will start right from the basics.',
  },
  {
    value: 'some-experience',
    label: 'Some trading experience',
    blurb: 'You know your way around a chart already.',
  },
  {
    value: 'inconsistent',
    label: 'Experienced but struggling with consistency',
    blurb: 'You can trade; sticking to one plan is the hard part.',
  },
  {
    value: 'prop-firms',
    label: 'Exploring prop firm evaluations',
    blurb: 'You have your eye on passing a firm’s evaluation.',
  },
];

const ROUTE_OPTIONS: { value: Route; label: string; blurb: string }[] = [
  {
    value: 'own-money',
    label: 'Trading with my own money',
    blurb: 'A small live account of your own, when you are ready.',
  },
  {
    value: 'prop-firm',
    label: 'Exploring prop firm trading',
    blurb: 'Pass an evaluation, then trade the firm’s capital.',
  },
  {
    value: 'not-sure',
    label: 'I’m not sure yet',
    blurb: 'Compare both paths properly before deciding anything.',
  },
  {
    value: 'practice',
    label: 'Learning and practising without risking money',
    blurb: 'Demo and replay only for now. A wise place to start.',
  },
];

const STEP_IDS = [
  'learn-fundamentals',
  'set-up-tradingview',
  'luxalgo-sessions',
  'learn-the-strategy',
  'trading-journal',
  'practise',
  'choose-pathway',
] as const;

const EXPERIENCE_PATH: Record<Experience, string> = {
  beginner:
    'You are starting from scratch — perfect, that is exactly who this roadmap was built for. Take the steps in order and do not skip the boring bits; they are the bits that protect your money later.',
  'some-experience':
    'You have traded a bit already, so skim what you genuinely know and spend your time on the setup, the strategy rules and the journal. That is where consistency is built.',
  inconsistent:
    'You already know the basics, so your edge now is consistency: one pair, one strategy, the same rules every day, and a journal that keeps you honest. This roadmap is built around exactly that.',
  'prop-firms':
    'You have your eye on a prop firm evaluation. We will get your process solid first, then look at firms with clear eyes in Step 7 — paying an evaluation fee before you have a proven routine is money down the drain.',
};

const ROUTE_PATH: Record<Route, string> = {
  'own-money':
    'Your route is trading with your own money, so Step 7 highlights the own-capital path: demo first, start tiny, and only ever risk money you can afford to lose.',
  'prop-firm':
    'Your route is exploring prop firm trading, so Step 7 highlights the prop firm path — including the honest bits about fees and rules that the adverts leave out.',
  'not-sure':
    'You have not decided on a route yet, and that is completely fine. Step 7 compares trading your own money with prop firms side by side, with no pressure either way.',
  practice:
    'Your route is learning and practising with nothing at risk. Step 7 highlights the no-pressure path, and you can revisit the decision whenever you feel ready — or never. Practising well is progress.',
};

function isExperience(value: unknown): value is Experience {
  return EXPERIENCE_OPTIONS.some((o) => o.value === value);
}

function isRoute(value: unknown): value is Route {
  return ROUTE_OPTIONS.some((o) => o.value === value);
}

type Chip = { label: string; tone?: 'free' | 'paid' };

function StepCard({
  id,
  num,
  icon: Icon,
  title,
  chips,
  why,
  done,
  onToggle,
  children,
}: {
  id: string;
  num: number;
  icon: LucideIcon;
  title: string;
  chips: Chip[];
  why: string;
  done: boolean;
  onToggle: (id: string) => void;
  children: ReactNode;
}) {
  return (
    <section className={`roadmap-step-card${done ? ' is-done' : ''}`} aria-labelledby={`${id}-title`}>
      <div className="roadmap-step-head">
        <span className="roadmap-step-num" aria-hidden="true">
          {done ? <Check size={22} strokeWidth={3} /> : num}
        </span>
        <div>
          <h2 id={`${id}-title`}>
            <Icon size={20} aria-hidden="true" style={{ verticalAlign: '-3px', marginRight: 8 }} />
            {title}
          </h2>
          <div className="step-meta">
            {chips.map((chip) => (
              <span key={chip.label} className={`step-chip${chip.tone ? ` ${chip.tone}` : ''}`}>
                {chip.label}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p>
        <strong>Why it matters:</strong> {why}
      </p>
      {children}
      <p style={{ marginTop: 18, marginBottom: 0 }}>
        <button
          type="button"
          className={done ? 'btn' : 'btn secondary'}
          aria-pressed={done}
          onClick={() => onToggle(id)}
        >
          {done ? (
            <>
              <Check size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} /> Step
              complete — tap to undo
            </>
          ) : (
            'Mark this step complete'
          )}
        </button>
      </p>
    </section>
  );
}

export default function RoadmapClient({
  totalLessons,
  stageOneLessons,
}: {
  totalLessons: number;
  stageOneLessons: number;
}) {
  const searchParams = useSearchParams();
  // Start empty so server and first client render match; load saved
  // answers from this device once mounted.
  const [state, setState] = useState<RoadmapState>({
    experience: null,
    route: null,
    done: [],
  });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let initial: RoadmapState = { experience: null, route: null, done: [] };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<RoadmapState>;
        initial = {
          experience: isExperience(parsed.experience) ? parsed.experience : null,
          route: isRoute(parsed.route) ? parsed.route : null,
          done: Array.isArray(parsed.done)
            ? parsed.done.filter(
                (id): id is string =>
                  typeof id === 'string' &&
                  (STEP_IDS as readonly string[]).includes(id),
              )
            : [],
        };
      }
    } catch {
      // Corrupt or unavailable storage: fall through with a fresh roadmap.
    }
    // Homepage entry points link here with ?experience=… — use it only
    // when this device has no saved answer yet.
    if (!initial.experience) {
      const fromUrl = searchParams.get('experience');
      if (isExperience(fromUrl)) initial.experience = fromUrl;
    }
    setState(initial);
    setLoaded(true);
    // Run once on mount; searchParams is only read for the initial answer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      window.dispatchEvent(new Event('fmp-progress-sync'));
    } catch {
      // Storage full or blocked: the roadmap still works for this visit.
    }
  }, [state, loaded]);

  const { experience, route, done } = state;
  const answered = experience !== null && route !== null;
  const doneCount = done.length;
  const percent = Math.round((doneCount / STEP_IDS.length) * 100);
  const tradingView = getPartner('tradingview');

  // Analytics (consent-gated in lib/analytics): first personalisation
  // answer counts as starting the roadmap, once per browser session.
  const trackRoadmapStart = () => {
    try {
      if (sessionStorage.getItem('fmp-roadmap-start-tracked')) return;
      sessionStorage.setItem('fmp-roadmap-start-tracked', '1');
    } catch {
      // Storage blocked: still fire; trackEvent no-ops without consent.
    }
    trackEvent('roadmap_start');
  };

  const toggleStep = (id: string) =>
    setState((s) => ({
      ...s,
      done: s.done.includes(id) ? s.done.filter((d) => d !== id) : [...s.done, id],
    }));

  const changeAnswers = () =>
    setState((s) => ({ ...s, experience: null, route: null }));

  const resetProgress = () => {
    if (window.confirm('Clear all your step ticks and start the roadmap again? Your answers will be kept.')) {
      setState((s) => ({ ...s, done: [] }));
    }
  };

  // Which Step 7 pathway matches the visitor's answers.
  const recommendedPathway: 'own-capital' | 'prop-firm' | 'not-sure' | null =
    route === 'own-money'
      ? 'own-capital'
      : route === 'prop-firm'
        ? 'prop-firm'
        : route === 'not-sure' || route === 'practice'
          ? 'not-sure'
          : experience === 'prop-firms'
            ? 'prop-firm'
            : null;

  return (
    <>
      {answered ? (
        <section className="card" aria-labelledby="your-path-title">
          <span className="card-icon" aria-hidden="true">
            <Sparkles size={24} strokeWidth={2} />
          </span>
          <h2 id="your-path-title">Your path</h2>
          <p>{EXPERIENCE_PATH[experience]}</p>
          <p>{ROUTE_PATH[route]}</p>
          <p className="small muted">
            Changed your mind, or further along than when you started?{' '}
            <button
              type="button"
              onClick={changeAnswers}
              style={{
                background: 'none',
                border: 0,
                padding: 0,
                font: 'inherit',
                color: 'inherit',
                textDecoration: 'underline',
                cursor: 'pointer',
              }}
            >
              Change my answers
            </button>{' '}
            — your step ticks below will be kept.
          </p>
        </section>
      ) : (
        <section className="card" aria-labelledby="personalise-title">
          <span className="card-icon" aria-hidden="true">
            <Compass size={24} strokeWidth={2} />
          </span>
          <h2 id="personalise-title">Two quick questions, so this fits you</h2>
          <p className="muted">
            No account, no email, nothing sent anywhere — your answers are saved
            on this device only, and you can change them whenever you like. You
            can also ignore the questions entirely and just work through the
            steps; they are the same seven steps either way.
          </p>
          <h3>Where are you starting from?</h3>
          <div className="choice-grid" role="group" aria-label="Your experience">
            {EXPERIENCE_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`choice-btn${experience === option.value ? ' is-selected' : ''}`}
                aria-pressed={experience === option.value}
                onClick={() => {
                  trackRoadmapStart();
                  setState((s) => ({ ...s, experience: option.value }));
                }}
              >
                <strong>{option.label}</strong>
                <span>{option.blurb}</span>
              </button>
            ))}
          </div>
          <h3>And where are you hoping to end up?</h3>
          <div className="choice-grid" role="group" aria-label="Your preferred route">
            {ROUTE_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`choice-btn${route === option.value ? ' is-selected' : ''}`}
                aria-pressed={route === option.value}
                onClick={() => {
                  trackRoadmapStart();
                  setState((s) => ({ ...s, route: option.value }));
                }}
              >
                <strong>{option.label}</strong>
                <span>{option.blurb}</span>
              </button>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="progress-title" style={{ margin: '28px 0 8px' }}>
        <h2 id="progress-title" style={{ marginBottom: 6 }}>
          Your progress — {doneCount} of {STEP_IDS.length} steps complete ({percent}%)
        </h2>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={STEP_IDS.length}
          aria-valuenow={doneCount}
          aria-label="Roadmap progress"
        >
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
        <p className="muted" style={{ marginTop: 10 }}>
          {doneCount === 0 &&
            'Tick each step off as you finish it. There is no rush and no deadline — an evening here and there is plenty.'}
          {doneCount > 0 && doneCount < STEP_IDS.length &&
            'Lovely — you are on your way. Keep going at your own pace; steady beats speedy in this game.'}
          {doneCount === STEP_IDS.length &&
            'All seven steps done. Now it is about repetition: keep practising, keep journalling, and keep it boring. Boring is where consistency lives.'}
        </p>
        {doneCount > 0 && (
          <p className="small">
            <button
              type="button"
              onClick={resetProgress}
              style={{
                background: 'none',
                border: 0,
                padding: 0,
                font: 'inherit',
                color: 'inherit',
                textDecoration: 'underline',
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={14} aria-hidden="true" style={{ verticalAlign: '-2px' }} /> Reset
              my progress
            </button>
          </p>
        )}
      </section>

      <StepCard
        id="learn-fundamentals"
        num={1}
        icon={BookOpen}
        title="Learn the fundamentals"
        chips={[
          { label: 'Required' },
          { label: 'About 2 hours, in your own time' },
          { label: 'Free', tone: 'free' },
        ]}
        why="Trading has its own language — pips, lots, spreads, leverage. If those words are fuzzy, everything after this step gets harder and riskier than it needs to be. A couple of hours here saves expensive confusion later."
        done={done.includes('learn-fundamentals')}
        onToggle={toggleStep}
      >
        <p>
          Start with <strong>Stage 1 of the Academy, Forex Foundations</strong> —{' '}
          {stageOneLessons} short lessons in plain English, part of {totalLessons}{' '}
          free lessons in total. Work through them in order; each one builds on
          the last, and the risk side is covered honestly from lesson one, not
          hidden at the end.
        </p>
        <p>A few good places to begin:</p>
        <ul>
          <li>
            <Link href="/academy/what-is-forex-trading">What is forex trading?</Link>{' '}
            — the market itself, without the hype.
          </li>
          <li>
            <Link href="/academy/currency-pairs">Understanding currency pairs</Link>{' '}
            — why we trade EUR/USD and what the numbers mean.
          </li>
          <li>
            <Link href="/academy/pips-and-pip-values">Pips, points and pip values</Link>{' '}
            — how price movements turn into money.
          </li>
          <li>
            <Link href="/academy/leverage-and-margin">
              Leverage, margin and margin calls
            </Link>{' '}
            — the part that catches beginners out. Read this one twice.
          </li>
        </ul>
        <p>
          <Link className="btn secondary" href="/academy">
            Open the free Academy
          </Link>
        </p>
        <p className="small muted">
          Already comfortable with all of that? Skim Stage 1 to check for gaps,
          then tick this step off and move on — no need to sit through what you
          know.
        </p>
      </StepCard>

      <StepCard
        id="set-up-tradingview"
        num={2}
        icon={ChartLine}
        title="Set up TradingView"
        chips={[
          { label: 'Required' },
          { label: 'About 30 minutes' },
          { label: 'Free to start', tone: 'free' },
        ]}
        why="You need a clean, reliable chart before anything else. TradingView is the charting platform Neal uses every day for analysis and practice, and its free plan is genuinely enough to get started — you do not need to pay for anything at this stage."
        done={done.includes('set-up-tradingview')}
        onToggle={toggleStep}
      >
        <p>Our step-by-step guide walks you through:</p>
        <ul>
          <li>Creating your free TradingView account.</li>
          <li>Opening a clean EUR/USD chart on the 5-minute timeframe.</li>
          <li>Saving your layout so your chart is ready every morning.</li>
          <li>
            The handful of drawing tools you will actually use — horizontal
            lines, rectangles and the long/short position tools.
          </li>
          <li>Watchlists and alerts, so the chart can come to you.</li>
        </ul>
        <p>
          Some TradingView features sit behind paid plans, and the guide
          explains which ones matter for this strategy and which you can safely
          ignore. Start free; upgrade later only if you find a real reason to.
        </p>
        <p style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link className="btn secondary" href="/tools/tradingview">
            Read the TradingView setup guide
          </Link>
          <a
            className="btn"
            href={partnerUrl(tradingView)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Set Up Your TradingView Account{' '}
            <ExternalLink size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} />
          </a>
        </p>
        <p className="disclosure">{AFFILIATE_DISCLOSURE}</p>
      </StepCard>

      <StepCard
        id="luxalgo-sessions"
        num={3}
        icon={Layers}
        title="Install and configure LuxAlgo Sessions"
        chips={[
          { label: 'Optional — manual alternative available' },
          { label: 'About 20 minutes' },
          { label: 'Potentially paid', tone: 'paid' },
        ]}
        why="The whole strategy hangs off one thing: the high and low of the Sydney session range. LuxAlgo Sessions is the TradingView indicator Neal uses to draw that range on his chart automatically, so the levels are there at a glance every morning."
        done={done.includes('luxalgo-sessions')}
        onToggle={toggleStep}
      >
        <p>
          Be clear on what it is, though: a <strong>visual aid, not a signal</strong>.
          It draws a box around a session; it does not tell you to buy or sell,
          and it cannot make a bad trade good. The decision rules in Step 4 are
          yours to follow.
        </p>
        <p>
          Our guide covers adding the indicator to your chart and setting it up
          the way Neal uses it. Access and pricing are set by LuxAlgo, so check
          their site for the current terms before paying for anything.
        </p>
        <p>
          <strong>No indicator? No problem.</strong> You can mark the Sydney
          session’s highest and lowest prices yourself with a rectangle and two
          horizontal lines. It takes a minute each morning and the strategy
          works exactly the same — the levels matter, not the tool that drew
          them. Plenty of traders prefer doing it by hand.
        </p>
        <p>
          <Link className="btn secondary" href="/tools/luxalgo-sessions">
            Read the LuxAlgo Sessions guide
          </Link>
        </p>
      </StepCard>

      <StepCard
        id="learn-the-strategy"
        num={4}
        icon={Target}
        title="Learn the Sydney Breakout Strategy"
        chips={[
          { label: 'Required' },
          { label: 'About 45 minutes' },
          { label: 'Free', tone: 'free' },
        ]}
        why="This is the heart of ForexMasterProFX: one pair, one possible trade a day, and a fixed set of rules you can follow without second-guessing yourself. Simple, mechanical and provable — no opinions, no predictions, no gut feeling."
        done={done.includes('learn-the-strategy')}
        onToggle={toggleStep}
      >
        <p>The rules, in brief:</p>
        <ul>
          <li>
            <strong>One pair, one trade a day:</strong> EUR/USD only, and at most
            one trade per day. Some days there is no trade at all, and that is
            the strategy working as designed.
          </li>
          <li>
            <strong>Mark the Sydney range:</strong> the highest and lowest prices
            of the Sydney session form the range you watch.
          </li>
          <li>
            <strong>Wait for confirmation:</strong> a 5-minute candle must close
            outside the range with its body beyond the level. A wick poking
            through does not count.
          </li>
          <li>
            <strong>A retracement does not cancel it:</strong> if price comes
            back inside the range after that confirming close, the trade idea
            still stands.
          </li>
          <li>
            <strong>Stop loss:</strong> the most recent defined swing back
            inside the range.
          </li>
          <li>
            <strong>Target:</strong> twice the risk — a 1:2 reward-to-risk
            ratio, set when you enter.
          </li>
          <li>
            <strong>Cut-off:</strong> if the range has not broken by 12:00 UK
            time, it is a no-trade day. Close the chart and get on with your
            day.
          </li>
        </ul>
        <p>
          Neal backtested these exact rules over 227 trades: 99 wins, 128 losses,
          a net +70R, a 43.61% win rate and a profit factor of 1.55, before
          trading costs. His live diary so far stands at 11 trades, 7 wins and 4
          losses, +10R — a small sample, shared honestly, win or lose. Neither
          figure is a promise of future results; they are there so you can judge
          the approach with your eyes open.
        </p>
        <p style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link className="btn secondary" href="/strategy">
            Read the full strategy
          </Link>
          <Link className="btn secondary" href="/academy/the-sydney-breakout-strategy">
            Take the strategy lesson
          </Link>
        </p>
        <p className="small muted">
          Everything here is education only. We do not send signals or trade
          calls, and nobody here will ever tell you to take a trade.
        </p>
      </StepCard>

      <StepCard
        id="trading-journal"
        num={5}
        icon={NotebookPen}
        title="Set up your trading journal"
        chips={[
          { label: 'Required' },
          { label: 'About 15 minutes' },
          { label: 'Free', tone: 'free' },
        ]}
        why="Memory lies; a journal does not. Neal spent years bouncing from one idea to the next before things turned around, and writing every trade down is a big part of what changed. Your journal is how you prove to yourself whether you are actually following the rules."
        done={done.includes('trading-journal')}
        onToggle={toggleStep}
      >
        <p>
          Set up your free personal journal now, before your first practice
          trade, so recording becomes a habit from day one. For every trade —
          practice or live — note:
        </p>
        <ul>
          <li>Date and pair (EUR/USD, if you are following the strategy).</li>
          <li>Entry and exit prices, plus your stop loss and target.</li>
          <li>How much you risked, as a percentage of your account.</li>
          <li>The result in R — your net gain or loss measured against your risk.</li>
          <li>A screenshot of the chart, before and after if you can.</li>
          <li>
            <strong>Did you follow the plan?</strong> Yes or no, honestly. This
            matters more than whether the trade won.
          </li>
          <li>How you felt — calm, rushed, frustrated, tempted to move the stop.</li>
          <li>Mistakes you made and the lesson you are taking from them.</li>
        </ul>
        <p>
          Review it weekly. Patterns you cannot see in the moment — entering
          early, skipping the journal after losses, trading on no-trade days —
          jump off the page after a few weeks.
        </p>
        <p>
          <Link className="btn secondary" href="/journal">
            Open your free trading journal
          </Link>
        </p>
      </StepCard>

      <StepCard
        id="practise"
        num={6}
        icon={CirclePlay}
        title="Practise the strategy"
        chips={[
          { label: 'Required before live or prop trading' },
          { label: 'Ongoing' },
          { label: 'Free — optional paid features', tone: 'free' },
        ]}
        why="Knowing the rules and following them under pressure are two different skills. Practice is where you build the second one while mistakes cost nothing. Nobody should be paying prop firm fees or risking real money on a strategy they have only read about."
        done={done.includes('practise')}
        onToggle={toggleStep}
      >
        <p>
          <strong>TradingView Bar Replay</strong> is the main tool here. Pick a
          past day on the EUR/USD 5-minute chart, hide everything after the
          Sydney session, then play the day forward candle by candle: mark the
          range, wait for a 5-minute body close outside it, set your stop at
          the swing inside the range, target 1:2 — or recognise a no-trade day
          and walk away. Journal every practice trade exactly as if it were
          real, including the ones you correctly skipped.
        </p>
        <p>
          Start with our <Link href="/replay">guided replay exercises</Link> — ten
          step-by-step chart exercises covering marking the range, spotting the
          confirmation candle, placing stops and targets, and recognising no-trade
          days. In the interests of honesty: licensed historical data is not
          connected yet, so those exercises use clearly labelled illustrative
          charts for learning the mechanics — useful, but not real market history,
          so do not read anything into their results. Bar Replay on TradingView is
          where your serious practice happens for now. Check what your
          TradingView plan includes, as replay features can sit behind paid
          plans; you may not need them to begin.
        </p>
        <p>
          Want structure? The free{' '}
          <Link href="/programme">30-Day Trader Development Programme</Link> turns
          all of this into a day-by-day plan, and the{' '}
          <Link href="/calculators">calculators</Link> check your position sizing,
          expectancy and losing-streak maths as you go.
        </p>
        <p>
          <strong>When are you ready to move on?</strong> There is no magic
          number, but good signs are: you can state the rules without looking,
          marking the range feels routine, your journal shows you following the
          plan trade after trade — including sitting out no-trade days — and a
          losing practice trade no longer makes you want to change everything.
          If in doubt, practise longer. The market is not going anywhere.
        </p>
        <p style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link className="btn secondary" href="/replay">
            Guided replay exercises
          </Link>
          <Link className="btn secondary" href="/programme">
            30-Day Programme
          </Link>
        </p>
      </StepCard>

      <StepCard
        id="choose-pathway"
        num={7}
        icon={Compass}
        title="Choose your trading pathway"
        chips={[
          { label: 'Decide when you are ready' },
          { label: 'About 30 minutes of reading' },
          { label: 'Potentially paid', tone: 'paid' },
        ]}
        why="Once the process is solid, there are two main ways to trade it for real: your own money with a broker, or a prop firm’s capital after passing their evaluation. Neither is better for everyone, and there is no prize for rushing this decision."
        done={done.includes('choose-pathway')}
        onToggle={toggleStep}
      >
        <div className="pathway-grid">
          <article
            className={`pathway-card${recommendedPathway === 'own-capital' ? ' is-recommended' : ''}`}
          >
            <span className="card-icon" aria-hidden="true">
              <Wallet size={24} strokeWidth={2} />
            </span>
            <h3>Pathway A — Trade your own capital</h3>
            {recommendedPathway === 'own-capital' && (
              <p>
                <span className="step-chip free">Matches your answers</span>
              </p>
            )}
            <p>
              Open an account with a broker and trade your own money. You keep
              all of any profit, set your own rules, and answer to nobody — but
              every loss comes straight out of your pocket.
            </p>
            <ul>
              <li>
                <strong>Demo first, always.</strong> Learn the platform and prove
                your routine on a demo account before a penny goes live.
              </li>
              <li>
                Understand the real costs: spreads, commissions and overnight
                charges all eat into a 1:2 strategy if you ignore them.
              </li>
              <li>
                Check the broker is properly regulated for your country, and
                read the terms before depositing.
              </li>
              <li>
                Start tiny, with money you can genuinely afford to lose. You can
                always add more later; you cannot un-lose it.
              </li>
            </ul>
            <p>
              <Link href="/brokers">Read our broker education guides →</Link>
            </p>
          </article>

          <article
            className={`pathway-card${recommendedPathway === 'prop-firm' ? ' is-recommended' : ''}`}
          >
            <span className="card-icon" aria-hidden="true">
              <Trophy size={24} strokeWidth={2} />
            </span>
            <h3>Pathway B — Trade with a prop firm</h3>
            {recommendedPathway === 'prop-firm' && (
              <p>
                <span className="step-chip free">Matches your answers</span>
              </p>
            )}
            <p>
              A prop firm lets you trade their capital — after you pass an
              evaluation. Typically you pay a fee, trade a simulated account to
              a profit target within strict rules (such as maximum drawdown
              limits), and if you pass, you trade a funded account and keep an
              agreed share of any profits.
            </p>
            <ul>
              <li>
                <strong>The fee can be lost.</strong> Fail the evaluation or
                break a rule and the fee is gone, with nothing to show for it.
              </li>
              <li>
                The rules are the firm’s, not yours — drawdown limits, time
                limits and payout conditions vary, so read the current terms
                carefully before paying.
              </li>
              <li>
                Funding is never guaranteed, and passing once does not mean
                keeping the account.
              </li>
              <li>
                Only consider an evaluation once Step 6 practice shows you
                following the plan consistently. The evaluation is not the place
                to learn.
              </li>
            </ul>
            <p>
              <Link href="/prop-firms">Read our prop firm education guides →</Link>
            </p>
          </article>

          <article
            className={`pathway-card${recommendedPathway === 'not-sure' ? ' is-recommended' : ''}`}
          >
            <span className="card-icon" aria-hidden="true">
              <Scale size={24} strokeWidth={2} />
            </span>
            <h3>Pathway C — Not sure yet</h3>
            {recommendedPathway === 'not-sure' && (
              <p>
                <span className="step-chip free">Matches your answers</span>
              </p>
            )}
            <p>
              Then do not decide yet. Here is the honest comparison, and the
              free demo-and-replay path stays open for as long as you want it —
              weeks, months, forever. There is no pressure from us, ever.
            </p>
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr>
                    <th scope="col"></th>
                    <th scope="col">Your own money</th>
                    <th scope="col">Prop firm</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Capital at risk</th>
                    <td>Your deposit — losses are yours</td>
                    <td>The evaluation fee — it can be lost entirely</td>
                  </tr>
                  <tr>
                    <th scope="row">Costs</th>
                    <td>Spreads, commissions, overnight charges</td>
                    <td>Evaluation fee, plus trading costs within their account</td>
                  </tr>
                  <tr>
                    <th scope="row">Rules</th>
                    <td>Your own — discipline is entirely on you</td>
                    <td>The firm’s — drawdown and other limits, strictly enforced</td>
                  </tr>
                  <tr>
                    <th scope="row">Payouts</th>
                    <td>You keep all profit and can withdraw your money</td>
                    <td>An agreed profit share, under the firm’s payout terms</td>
                  </tr>
                  <tr>
                    <th scope="row">Pressure</th>
                    <td>Watching your own balance move</td>
                    <td>Targets and rule limits, with the fee on the line</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Many traders practise free for a good while, then start small with
              their own money or try one evaluation with eyes open. Either way,
              the decision can wait until your journal says you are ready.
            </p>
          </article>
        </div>
        <p className="small muted">
          Whichever pathway you choose, leveraged forex trading is high-risk and
          most retail traders lose money. Education first, small stakes, and
          never money you need for anything else.
        </p>
      </StepCard>

      <CommunityInvite line="Stuck on a step?" />

      <p className="small muted" style={{ marginTop: 24 }}>
        {RISK_WARNING}
      </p>

      <NextStep
        title={
          doneCount === STEP_IDS.length
            ? 'Keep the momentum going'
            : 'Begin with Step 1'
        }
        text={
          doneCount === STEP_IDS.length
            ? 'You have worked through the whole roadmap. Revisit the Academy whenever a rule feels fuzzy, keep practising, and keep that journal honest — that is the job now.'
            : 'Your first step is the free Academy: Stage 1, Forex Foundations, in plain English and at your own pace. Tick it off above when you are done, then come back for Step 2.'
        }
        href="/academy"
        cta="Open the free Academy"
      />
    </>
  );
}
