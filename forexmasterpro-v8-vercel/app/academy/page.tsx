import type { Metadata } from 'next';
import Link from 'next/link';
import { Award, BookOpen, Crosshair, GraduationCap, Shield, TrendingUp } from 'lucide-react';
import { STAGES, TOTAL_HOURS, TOTAL_LESSONS, catalog, stageMinutes } from '@/lib/academy';
import { ASSESSMENTS } from '@/lib/academy/assessments';
import { RISK_WARNING } from '@/lib/data';
import { ProgressDashboard, StageSections } from '@/components/academy/AcademyClient';
import { AssessmentStatus, QuizProgressLine } from '@/components/academy/AssessmentStatus';
import AchievementsPanel from '@/components/achievements/AchievementsPanel';
import NextStep from '@/components/NextStep';
import EmailCapture from '@/components/EmailCapture';

export const metadata: Metadata = {
  title: 'Free Forex Academy — ForexMasterProFX',
  description:
    'A complete free forex education: 44 structured lessons in 4 stages, from absolute beginner to a disciplined, mechanical trading plan. No signals, no hype.',
};

const STAGE_ICONS = [BookOpen, Shield, Crosshair, TrendingUp];

export default function AcademyPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'ForexMasterProFX Academy',
    description: `A complete free forex education: ${TOTAL_LESSONS} structured lessons in 4 stages, from absolute beginner to a disciplined, mechanical trading plan built around one EUR/USD strategy. Education only — no signals, no hype.`,
    url: 'https://forexmasterprofx.com/academy',
    provider: {
      '@type': 'Organization',
      name: 'ForexMasterProFX',
      url: 'https://forexmasterprofx.com',
    },
    educationalLevel: 'Beginner',
    isAccessibleForFree: true,
    inLanguage: 'en-GB',
    teaches: [
      'Forex foundations: pairs, pips, spreads, leverage and trading sessions',
      'Reading charts, market structure and breakouts',
      'Risk management, position sizing and the maths of an edge',
      'The Sydney Breakout strategy and honest backtesting',
      'Trading psychology, journaling and discipline',
    ],
    hasCourseInstance: {
      '@type': 'CourseInstance',
      courseMode: 'online',
      courseWorkload: `PT${TOTAL_HOURS}H`,
      instructor: { '@type': 'Person', name: 'Neal McEvoy' },
    },
    offers: {
      '@type': 'Offer',
      category: 'Free',
      price: 0,
      priceCurrency: 'GBP',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <section className="hero academy-hero">
        <p className="section-eyebrow">Free, forever — no account needed</p>
        <h1>The ForexMasterPro Academy</h1>
        <p>
          Know Your Edge Before You Trade. {TOTAL_LESSONS} structured lessons in 4 stages —
          about {TOTAL_HOURS} hours of learning — taking you from never having seen a chart
          to understanding risk, probability and one mechanical strategy, properly.
        </p>
        <p className="academy-hero-points">
          One Strategy. One Trade a Day. No Signals. No Hype.
        </p>
      </section>

      <ProgressDashboard catalog={catalog()} />
      <QuizProgressLine totalLessons={TOTAL_LESSONS} />

      <section aria-label="Your learning roadmap" style={{ margin: '24px 0' }}>
        <h2>Your roadmap</h2>
        <div className="roadmap">
          {STAGES.map((stage, i) => {
            const Icon = STAGE_ICONS[i] || BookOpen;
            return (
              <div key={stage.stage} className="roadmap-step">
                <span className="card-icon" aria-hidden="true"><Icon size={24} strokeWidth={2} /></span>
                <p className="roadmap-stage">Stage {stage.stage}</p>
                <h3>{stage.title}</h3>
                <p className="muted small">{stage.tagline}</p>
                <p className="muted small">{stage.lessons.length} lessons · about {stageMinutes(stage)} min</p>
              </div>
            );
          })}
        </div>
        <div className="card" style={{ marginTop: 16 }}>
          <h3><GraduationCap size={20} aria-hidden="true" style={{ verticalAlign: -3, marginRight: 6 }} />What you will learn</h3>
          <ul className="academy-learn-list">
            <li>How the forex market actually works — pairs, pips, spreads, leverage and sessions, in plain English.</li>
            <li>How to read charts, market structure and breakouts without indicator overload.</li>
            <li>The maths of an edge: risk-to-reward, expectancy, position sizing and surviving losing streaks.</li>
            <li>The complete Sydney Breakout strategy — the exact rules, with honest backtest results and limitations.</li>
            <li>The discipline side: psychology, journaling, routine, prop-firm risks and recognising scams.</li>
          </ul>
          <p className="muted">
            Every lesson is free and open — work through them in order, mark each one complete,
            and practise on a demo account as you go.
          </p>
        </div>
      </section>

      <StageSections catalog={catalog()} />

      <AssessmentStatus
        assessments={ASSESSMENTS.map((a) => ({
          id: a.id,
          title: a.title,
          description: a.description,
          questionCount: a.questions.length,
        }))}
      />

      <section className="card" style={{ margin: '28px 0' }} aria-label="Certificate of Completion">
        <h3>
          <Award size={20} aria-hidden="true" style={{ verticalAlign: -3, marginRight: 6 }} />
          Earn your Certificate of Completion
        </h3>
        <p className="muted">
          Complete all {TOTAL_LESSONS} lessons and pass the final assessment to earn your
          completion certificate — printable, with your name on it. It is an educational
          completion certificate, not a qualification.
        </p>
        <p style={{ marginBottom: 0 }}>
          <Link className="btn secondary" href="/certificate">See your certificate progress</Link>
        </p>
      </section>

      <section aria-label="Practice tools" style={{ margin: '28px 0' }}>
        <h2>Learn it, then practise it</h2>
        <div className="entry-points">
          <Link className="entry-point" href="/programme">
            <h3>30-Day Trader Development Programme</h3>
            <p>A day-by-day plan — learn, set up, practise on demo, journal and review, with ticks and reflections saved on this device.</p>
            <strong>Start the programme →</strong>
          </Link>
          <Link className="entry-point" href="/replay">
            <h3>Guided replay exercises</h3>
            <p>Ten step-by-step chart exercises for the Sydney breakout: mark the range, spot confirmation, place stops and targets, call no-trade days.</p>
            <strong>Practise the strategy →</strong>
          </Link>
          <Link className="entry-point" href="/calculators">
            <h3>Trading calculators</h3>
            <p>Position size, pip value, expectancy, losing streaks and more — with the formula explained every time, not just the answer.</p>
            <strong>Open the calculators →</strong>
          </Link>
        </div>
      </section>

      <AchievementsPanel
        stageSlugs={catalog().stages.map((s) => s.lessons.map((l) => l.slug))}
      />

      <section className="card member-card" style={{ marginTop: 24 }} aria-label="Premium community">
        <h2>Learning is free. You do not have to do it alone.</h2>
        <p>
          The Academy, the strategy and the tools are completely free, always. If you would
          like company while you practise — daily trade breakdowns, accountability and a
          community keeping you on the straight and narrow — that is what Premium is for:
          the first 100 Founding members join at £9.99/month, locked in while you stay subscribed.
        </p>
        <p><Link className="btn" href="/pricing">See Premium membership</Link></p>
      </section>

      <EmailCapture variant="academy" />

      <p className="warn">{RISK_WARNING}</p>

      <NextStep
        title="Put the lessons into practice"
        text="Learning is step one. The free roadmap walks you through setting up your charts, learning the strategy and practising it safely."
        href="/start-here"
        cta="Open your free roadmap"
      />
    </>
  );
}
