'use client';
// Personal dashboard (Phase 3) — one honest view of your own progress.
// Progress lives on this device and, with a free account, syncs to your
// account so it follows you between devices. Nothing here is a signal or
// a promise of returns: it is simply your learning, organised.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Bookmark,
  CalendarDays,
  CloudUpload,
  Crown,
  GraduationCap,
  HardDrive,
  History,
  LayoutDashboard,
  NotebookPen,
  Route,
  ShieldCheck,
  Sparkles,
  Trophy,
  type LucideIcon,
} from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { ProgressBar } from '@/components/academy/progress';
import { evaluateAchievements, type Achievement } from '@/lib/achievements';
import {
  collectLocalProgress,
  getBookmarks,
  syncProgress,
  type ProgressState,
} from '@/lib/progress-sync';
import { supabase, supabaseConfigured } from '@/lib/supabase';

export type DashboardLesson = {
  slug: string;
  title: string;
  number: number;
  stage: number;
  stageTitle: string;
};

type Props = {
  lessons: DashboardLesson[];
  stageSlugs: string[][];
  totalLessons: number;
  replayExercises: { slug: string; title: string; number: number }[];
  programmeDays: { day: number; title: string }[];
};

type SyncStatus = 'synced' | 'signed-out' | 'unavailable';
type ResultMap = Record<
  string,
  { best?: number; total?: number; attempts?: number; passed?: boolean } | undefined
>;
type Recommendation = { title: string; blurb: string; href: string; cta: string };

// The seven Start Here roadmap steps, in order (ids match fmp-roadmap-v1).
const ROADMAP_STEPS = [
  { id: 'learn-fundamentals', title: 'Learn the fundamentals' },
  { id: 'set-up-tradingview', title: 'Set up TradingView' },
  { id: 'luxalgo-sessions', title: 'Install and configure LuxAlgo Sessions' },
  { id: 'learn-the-strategy', title: 'Learn the Sydney Breakout Strategy' },
  { id: 'trading-journal', title: 'Set up your trading journal' },
  { id: 'practise', title: 'Practise the strategy' },
  { id: 'choose-pathway', title: 'Choose your trading pathway' },
] as const;

const ASSESSMENTS = [
  { id: 'stage-1', label: 'Stage 1 assessment' },
  { id: 'stage-2', label: 'Stage 2 assessment' },
  { id: 'stage-3', label: 'Stage 3 assessment' },
  { id: 'stage-4', label: 'Stage 4 assessment' },
  { id: 'final', label: 'Final assessment' },
] as const;

function stringList(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((x): x is string => typeof x === 'string') : [];
}

function pct(done: number, total: number): number {
  return total > 0 ? (done / total) * 100 : 0;
}

function CardHead({
  icon: Icon,
  title,
  count,
}: {
  icon: LucideIcon;
  title: string;
  count?: string;
}) {
  return (
    <div className="dash-card-head">
      <span className="card-icon" aria-hidden="true">
        <Icon size={24} strokeWidth={2} />
      </span>
      <h3>{title}</h3>
      {count ? <span className="dash-count">{count}</span> : null}
    </div>
  );
}

function BarRow({ label, done, total }: { label: string; done: number; total: number }) {
  return (
    <div className="dash-bar-row">
      <div className="dash-bar-head">
        <span>{label}</span>
        <strong>
          {done} of {total}
        </strong>
      </div>
      <ProgressBar value={pct(done, total)} label={`${label}: ${done} of ${total}`} />
    </div>
  );
}

export default function DashboardClient({
  lessons,
  stageSlugs,
  totalLessons,
  replayExercises,
  programmeDays,
}: Props) {
  const [progress, setProgress] = useState<ProgressState | null>(null);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [user, setUser] = useState<{ id: string; email: string | null } | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [syncStatus, setSyncStatus] = useState<SyncStatus | null>(null);
  const [trades, setTrades] = useState<{ result_r: number | null }[] | null>(null);
  const [tradesError, setTradesError] = useState(false);
  const stageSlugsRef = useRef(stageSlugs);
  stageSlugsRef.current = stageSlugs;

  const refresh = useCallback(() => {
    try {
      setProgress(collectLocalProgress());
    } catch {
      // Progress reading should never break the page; keep what we have.
    }
    try {
      setBookmarks(getBookmarks());
    } catch {
      setBookmarks([]);
    }
    try {
      setAchievements(evaluateAchievements(stageSlugsRef.current));
    } catch {
      setAchievements([]);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    refresh();

    (async () => {
      if (supabaseConfigured) {
        try {
          const { data } = await supabase.auth.getSession();
          if (!cancelled && data.session?.user) {
            setUser({ id: data.session.user.id, email: data.session.user.email ?? null });
          }
        } catch {
          // Signed-out view is the safe fallback.
        }
      }
      if (!cancelled) setAuthChecked(true);
      try {
        const status = await syncProgress();
        if (!cancelled) setSyncStatus(status);
      } catch {
        if (!cancelled) setSyncStatus('unavailable');
      }
      if (!cancelled) refresh();
    })();

    const events = ['fmp-learning', 'fmp-progress-sync', 'fmp-academy-progress', 'storage'];
    events.forEach((e) => window.addEventListener(e, refresh));
    return () => {
      cancelled = true;
      events.forEach((e) => window.removeEventListener(e, refresh));
    };
  }, [refresh]);

  useEffect(() => {
    if (!user || !supabaseConfigured) {
      setTrades(null);
      setTradesError(false);
      return;
    }
    let cancelled = false;
    supabase
      .from('trades')
      .select('result_r')
      .eq('user_id', user.id)
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error || !data) {
          setTradesError(true);
          setTrades(null);
        } else {
          setTradesError(false);
          setTrades(data as { result_r: number | null }[]);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [user]);

  const derived = useMemo(() => {
    const lessonBySlug = new Map(lessons.map((l) => [l.slug, l]));
    const completed = new Set(
      stringList(progress?.academy?.completed).filter((s) => lessonBySlug.has(s)),
    );
    const lastSlug =
      typeof progress?.academy?.last === 'string' && lessonBySlug.has(progress.academy.last)
        ? progress.academy.last
        : null;
    const quizzes = (progress?.quizzes ?? {}) as unknown as ResultMap;
    const assessments = (progress?.assessments ?? {}) as unknown as ResultMap;
    const quizzesPassed = lessons.filter((l) => quizzes[l.slug]?.passed).length;

    const roadmapDone = new Set(
      stringList(progress?.roadmap?.done).filter((id) =>
        ROADMAP_STEPS.some((s) => s.id === id),
      ),
    );
    const nextRoadmapStep = ROADMAP_STEPS.find((s) => !roadmapDone.has(s.id));

    const programmeDone = new Set(
      (Array.isArray(progress?.programme?.completed) ? progress.programme.completed : []).filter(
        (d): d is number => typeof d === 'number' && d >= 1 && d <= programmeDays.length,
      ),
    );
    const nextProgrammeDay = programmeDays.find((d) => !programmeDone.has(d.day));

    const replayDone = new Set(
      stringList(progress?.replay?.completed).filter((slug) =>
        replayExercises.some((e) => e.slug === slug),
      ),
    );
    const nextReplay = replayExercises.find((e) => !replayDone.has(e.slug));

    const bookmarkedLessons = bookmarks
      .map((slug) => lessonBySlug.get(slug))
      .filter((l): l is DashboardLesson => Boolean(l));

    const stageComplete = stageSlugs.map(
      (slugs) => slugs.length > 0 && slugs.every((s) => completed.has(s)),
    );
    const allLessonsComplete = totalLessons > 0 && completed.size >= totalLessons;
    const finalPassed = Boolean(assessments['final']?.passed);
    const certificateEligible = allLessonsComplete && finalPassed;

    const nextLesson =
      (lastSlug && !completed.has(lastSlug) ? lessonBySlug.get(lastSlug) : undefined) ??
      lessons.find((l) => !completed.has(l.slug));

    const recommendations: Recommendation[] = [];
    if (certificateEligible) {
      recommendations.push({
        title: 'Your certificate is ready',
        blurb:
          'Every lesson complete and the final assessment passed — that is real work, honestly done. Claim your certificate of completion.',
        href: '/certificate',
        cta: 'Claim your certificate',
      });
    } else {
      const unpassedStage = stageComplete.findIndex(
        (done, i) => done && !assessments[`stage-${i + 1}`]?.passed,
      );
      if (unpassedStage >= 0) {
        recommendations.push({
          title: `Sit the Stage ${unpassedStage + 1} assessment`,
          blurb:
            'You have finished every lesson in this stage. Ten questions, 70% to pass, retake it as often as you like — it is there to check the learning stuck.',
          href: `/academy/assessment/stage-${unpassedStage + 1}`,
          cta: 'Take the assessment',
        });
      } else if (allLessonsComplete && !finalPassed) {
        recommendations.push({
          title: 'Sit the final assessment',
          blurb:
            'All 44 lessons complete. The final assessment is the last step before your certificate — 70% to pass, no time limit, retakes allowed.',
          href: '/academy/assessment/final',
          cta: 'Take the final assessment',
        });
      }
    }
    if (nextLesson) {
      const continuing = lastSlug === nextLesson.slug && completed.size > 0;
      recommendations.push({
        title: continuing
          ? `Pick up where you left off: ${nextLesson.title}`
          : completed.size === 0
            ? `Start with Lesson ${nextLesson.number}: ${nextLesson.title}`
            : `Next lesson: ${nextLesson.title}`,
        blurb: `Lesson ${nextLesson.number} of ${totalLessons}, Stage ${nextLesson.stage} — ${nextLesson.stageTitle}. One lesson at a time is exactly how this is meant to be done.`,
        href: `/academy/${nextLesson.slug}`,
        cta: continuing ? 'Continue the lesson' : 'Open the lesson',
      });
    }
    if (nextRoadmapStep) {
      recommendations.push({
        title: `Roadmap: ${nextRoadmapStep.title}`,
        blurb: `Step ${ROADMAP_STEPS.indexOf(nextRoadmapStep) + 1} of ${ROADMAP_STEPS.length} on your Start Here roadmap. The steps are in order for a reason — boring bits first, they protect your money later.`,
        href: `/start-here#${nextRoadmapStep.id}-title`,
        cta: 'Go to this step',
      });
    }
    if (nextProgrammeDay && programmeDone.size > 0) {
      recommendations.push({
        title: `Programme Day ${nextProgrammeDay.day}: ${nextProgrammeDay.title}`,
        blurb: `You are ${programmeDone.size} of ${programmeDays.length} days in. Same time tomorrow, same small step — consistency over excitement.`,
        href: '/programme',
        cta: 'Open the programme',
      });
    }
    if (recommendations.length < 2 && nextReplay) {
      recommendations.push({
        title: `Replay practice: ${nextReplay.title}`,
        blurb:
          'Practise the rules on illustrative charts where mistakes cost nothing. Decision-making first, real money much later.',
        href: `/replay/${nextReplay.slug}`,
        cta: 'Start the exercise',
      });
    }
    if (recommendations.length < 2 && !nextLesson && !certificateEligible) {
      recommendations.push({
        title: 'Keep the journal habit going',
        blurb:
          'Log every trade — demo or live, win or lose, including the no-trade days you followed properly. The journal is where honesty lives.',
        href: '/journal',
        cta: 'Open your journal',
      });
    }

    return {
      completed,
      quizzesPassed,
      assessments,
      roadmapDone,
      nextRoadmapStep,
      programmeDone,
      nextProgrammeDay,
      replayDone,
      nextReplay,
      bookmarkedLessons,
      recommendations: recommendations.slice(0, 3),
    };
  }, [progress, bookmarks, lessons, stageSlugs, totalLessons, replayExercises, programmeDays]);

  const earnedAchievements = achievements.filter((a) => a.earned);
  const journalStats = useMemo(() => {
    if (!trades) return null;
    const withResult = trades.filter((t) => typeof t.result_r === 'number');
    const wins = withResult.filter((t) => (t.result_r ?? 0) > 0).length;
    const netR = withResult.reduce((s, t) => s + (t.result_r ?? 0), 0);
    return {
      logged: trades.length,
      withResult: withResult.length,
      winRate: withResult.length ? Math.round((wins / withResult.length) * 100) : null,
      netR,
    };
  }, [trades]);

  const signedIn = Boolean(user);
  const greeting = signedIn
    ? `Welcome back${user?.email ? `, ${user.email}` : ''}. Here is where everything stands — your learning, your practice and your journal, in one place.`
    : 'Your progress on this device — lessons, roadmap, programme, practice and achievements, all in one place. No account needed to learn; everything here is free.';

  return (
    <>
      <SectionHeader
        icon={LayoutDashboard}
        eyebrow="Your space"
        title="Your Dashboard"
        sub={greeting}
      />

      {authChecked && !signedIn && (
        <section className="dash-banner" aria-label="Free account">
          <span className="card-icon" aria-hidden="true">
            <HardDrive size={24} strokeWidth={2} />
          </span>
          <div className="dash-banner-main">
            <h2>Your progress currently lives on this device only</h2>
            <p>
              That is absolutely fine for learning — the Academy, strategy, calculators and
              programme are free either way. A <strong>free account</strong> adds two things:
              your trading journal saved safely to your account, and your progress synced across
              your devices, so starting a lesson on your phone and finishing it on your laptop
              just works. Clear this browser&apos;s storage without an account and on-device
              progress goes with it.
            </p>
            <p className="muted small">
              <ShieldCheck
                size={15}
                aria-hidden="true"
                style={{ verticalAlign: '-2px', marginRight: 4 }}
              />
              Your progress is stored in your account for you alone. It is never sold, and it is
              never used to send you signals — education only, always.
            </p>
            <div className="dash-actions">
              <Link className="btn" href="/journal">
                Create a free account
              </Link>
              <Link className="btn secondary" href="/journal">
                Sign in
              </Link>
            </div>
          </div>
        </section>
      )}

      {signedIn && syncStatus && (
        <p className="dash-sync" role="status">
          <CloudUpload size={16} aria-hidden="true" />
          {syncStatus === 'synced'
            ? 'Your progress is synced to your account, so it follows you between devices.'
            : 'Sync is not available just yet — your progress is safe on this device and will sync as soon as it is.'}
        </p>
      )}

      {!progress ? (
        <div className="card">
          <p className="muted" style={{ margin: 0 }}>
            Loading your progress…
          </p>
        </div>
      ) : (
        <>
          <h2 className="dash-section-title">
            <Sparkles size={20} aria-hidden="true" /> Continue where you left off
          </h2>
          <div className="grid">
            {derived.recommendations.map((rec) => (
              <Link key={rec.href + rec.title} className="entry-point" href={rec.href}>
                <h3>{rec.title}</h3>
                <p>{rec.blurb}</p>
                <strong>
                  {rec.cta} <ArrowRight size={15} aria-hidden="true" style={{ verticalAlign: '-2px' }} />
                </strong>
              </Link>
            ))}
          </div>

          <h2 className="dash-section-title">Your progress</h2>
          <div className="grid">
            <section className="card" aria-label="Academy progress">
              <CardHead
                icon={GraduationCap}
                title="Forex Academy"
                count={`${derived.completed.size}/${totalLessons}`}
              />
              <BarRow label="Lessons complete" done={derived.completed.size} total={totalLessons} />
              <BarRow label="Lesson quizzes passed" done={derived.quizzesPassed} total={totalLessons} />
              <div className="dash-assessments">
                {ASSESSMENTS.map((a) => {
                  const result = derived.assessments[a.id];
                  const passed = Boolean(result?.passed);
                  return (
                    <div className="dash-status-row" key={a.id}>
                      <span>{a.label}</span>
                      <span className="dash-status-right">
                        {result && !passed && typeof result.best === 'number' && result.total ? (
                          <span className="muted small">
                            best {result.best}/{result.total}
                          </span>
                        ) : null}
                        <span className={passed ? 'status-pass' : 'status-todo'}>
                          {passed ? 'Passed' : result ? 'Not yet' : 'Not taken'}
                        </span>
                        <Link href={`/academy/assessment/${a.id}`}>{passed ? 'Retake' : 'Take'}</Link>
                      </span>
                    </div>
                  );
                })}
              </div>
              <p style={{ marginBottom: 0 }}>
                <Link href="/academy">Open the Academy →</Link>
              </p>
            </section>

            <section className="card" aria-label="Roadmap progress">
              <CardHead
                icon={Route}
                title="Start Here roadmap"
                count={`${derived.roadmapDone.size}/${ROADMAP_STEPS.length}`}
              />
              <BarRow label="Steps complete" done={derived.roadmapDone.size} total={ROADMAP_STEPS.length} />
              <p className="muted">
                {derived.nextRoadmapStep
                  ? `Next step: ${derived.nextRoadmapStep.title}. Seven steps, in order, at your own pace.`
                  : 'All seven steps done. Now it is about repetition: keep practising, keep journalling, keep it boring.'}
              </p>
              <p style={{ marginBottom: 0 }}>
                <Link href="/start-here">Open your roadmap →</Link>
              </p>
            </section>

            <section className="card" aria-label="Programme progress">
              <CardHead
                icon={CalendarDays}
                title="30-Day Programme"
                count={`${derived.programmeDone.size}/${programmeDays.length}`}
              />
              <BarRow label="Days complete" done={derived.programmeDone.size} total={programmeDays.length} />
              <p className="muted">
                {derived.programmeDone.size === 0
                  ? 'Not started yet. Thirty days of foundations, strategy, demo practice and honest review — free, and demo-only throughout.'
                  : derived.nextProgrammeDay
                    ? `Next up: Day ${derived.nextProgrammeDay.day} — ${derived.nextProgrammeDay.title}.`
                    : 'Programme complete. Thirty days done — now review honestly and plan the next thirty.'}
              </p>
              <p style={{ marginBottom: 0 }}>
                <Link href="/programme">
                  {derived.programmeDone.size === 0 ? 'Start Day 1 →' : 'Open the programme →'}
                </Link>
              </p>
            </section>

            <section className="card" aria-label="Replay practice progress">
              <CardHead
                icon={History}
                title="Replay practice"
                count={`${derived.replayDone.size}/${replayExercises.length}`}
              />
              <BarRow label="Exercises complete" done={derived.replayDone.size} total={replayExercises.length} />
              <p className="muted">
                {derived.nextReplay
                  ? `Next exercise: ${derived.nextReplay.title}. Illustrative charts, real decisions, no money at risk.`
                  : 'Every exercise complete. Revisit any of them whenever you want a refresher — the rules do not change.'}
              </p>
              <p style={{ marginBottom: 0 }}>
                <Link href="/replay">Open replay practice →</Link>
              </p>
            </section>

            <section className="card" aria-label="Achievements">
              <CardHead
                icon={Trophy}
                title="Achievements"
                count={`${earnedAchievements.length}/${achievements.length || 10}`}
              />
              <BarRow
                label="Milestones earned"
                done={earnedAchievements.length}
                total={achievements.length || 10}
              />
              {earnedAchievements.length > 0 ? (
                <ul className="dash-chip-list">
                  {earnedAchievements.map((a) => (
                    <li key={a.id} className="dash-chip">
                      <Award size={14} aria-hidden="true" /> {a.title}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted">
                  None yet — and that is fine. Complete your first lesson and the first one is
                  yours. Small milestones, honestly earned.
                </p>
              )}
              <p style={{ marginBottom: 0 }}>
                <Link href="/academy">See all achievements →</Link>
              </p>
            </section>

            <section className="card" aria-label="Bookmarked lessons">
              <CardHead icon={Bookmark} title="Bookmarked lessons" count={String(derived.bookmarkedLessons.length)} />
              {derived.bookmarkedLessons.length > 0 ? (
                <ul className="dash-bookmark-list">
                  {derived.bookmarkedLessons.map((lesson) => (
                    <li key={lesson.slug}>
                      <Link href={`/academy/${lesson.slug}`}>
                        Lesson {lesson.number}: {lesson.title}
                      </Link>
                      <span className="muted small">
                        Stage {lesson.stage} — {lesson.stageTitle}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted">
                  No bookmarks yet. Tap <strong>Bookmark</strong> on any Academy lesson you want
                  to come back to, and it will wait for you here.
                </p>
              )}
              <p style={{ marginBottom: 0 }}>
                <Link href="/academy">Browse lessons →</Link>
              </p>
            </section>

            <section className="card" aria-label="Trading journal summary">
              <CardHead icon={NotebookPen} title="Trading journal" />
              {!signedIn ? (
                <>
                  <p className="muted">
                    Your journal needs a free account, so your trades are saved to you — not just
                    to this browser. It takes a minute, and journalling honestly is half the
                    whole game.
                  </p>
                  <div className="dash-actions">
                    <Link className="btn" href="/journal">
                      Create a free account
                    </Link>
                  </div>
                </>
              ) : tradesError ? (
                <p className="muted">
                  We could not load your journal just now. Your entries are safe in your account —
                  try again in a moment, or open the journal directly.
                </p>
              ) : !journalStats ? (
                <p className="muted">Loading your journal…</p>
              ) : journalStats.logged === 0 ? (
                <p className="muted">
                  No trades logged yet. Log your first one — demo trades absolutely count, and a
                  no-trade day followed properly is a success worth writing down.
                </p>
              ) : (
                <>
                  <div className="dash-journal-stats">
                    <div>
                      <span className="stat">{journalStats.logged}</span>
                      <p>trades logged</p>
                    </div>
                    <div>
                      <span className="stat">
                        {journalStats.winRate === null ? '—' : `${journalStats.winRate}%`}
                      </span>
                      <p>win rate</p>
                    </div>
                    <div>
                      <span className="stat">
                        {journalStats.netR > 0 ? '+' : ''}
                        {journalStats.netR.toFixed(2)}R
                      </span>
                      <p>net result</p>
                    </div>
                  </div>
                  <p className="muted small">
                    From your own journal entries
                    {journalStats.withResult < journalStats.logged
                      ? ` (${journalStats.withResult} with a recorded result)`
                      : ''}
                    . Your numbers, honestly kept — past results never guarantee future ones.
                  </p>
                </>
              )}
              <p style={{ marginBottom: 0 }}>
                <Link href="/journal">Open your journal →</Link>
                {signedIn ? (
                  <>
                    {' · '}
                    <Link href="/performance">Performance Centre →</Link>
                  </>
                ) : null}
              </p>
            </section>

            <section className="card" aria-label="Membership">
              <CardHead icon={Crown} title="Membership" />
              {signedIn ? (
                <p>
                  <span className="tag">Free account</span>{' '}
                  <span className="muted">{user?.email}</span>
                </p>
              ) : (
                <p>
                  <span className="tag">No account yet</span>
                </p>
              )}
              <p className="muted">
                The Academy, strategy, journal, calculators and programme are free forever —
                that does not change. Premium adds the private community: daily trade diary and
                breakdowns, accountability and member Q&amp;A, for £9.99/month for the first 100
                founding members.
              </p>
              <p className="muted small">
                Premium membership is verified by the owner; if you have joined, your community
                access is activated manually — this page will never guess at it.
              </p>
              <p style={{ marginBottom: 0 }}>
                <Link href="/pricing">See Premium →</Link>
                {' · '}
                <Link href="/hub">Premium Members&apos; Hub →</Link>
              </p>
            </section>
          </div>
        </>
      )}
    </>
  );
}
