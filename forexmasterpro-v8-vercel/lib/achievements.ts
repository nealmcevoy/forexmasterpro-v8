'use client';
// Basic achievements (Phase 2) — derived from on-device learning state.
// Earned dates are persisted so an achievement is never revoked by
// un-ticking a lesson or restarting the programme.
import {
  getAssessmentResults,
  getCalculatorUsed,
  getEarnedAchievements,
  getJournalCount,
  getProgrammeState,
  getQuizResults,
  saveEarnedAchievements,
} from './learning-store';

export type Achievement = {
  id: string;
  title: string;
  description: string;
  earned: boolean;
  earnedAt: string | null;
};

const DEFINITIONS: { id: string; title: string; description: string }[] = [
  { id: 'first-lesson', title: 'First steps', description: 'Complete your first Academy lesson.' },
  { id: 'stage-complete', title: 'Stage complete', description: 'Complete every lesson in one Academy stage.' },
  { id: 'academy-complete', title: 'Academy complete', description: 'Complete all 44 Academy lessons.' },
  { id: 'first-quiz-passed', title: 'Quiz passed', description: 'Pass your first end-of-lesson quiz (70% or more).' },
  { id: 'stage-assessments-all', title: 'Stage assessments passed', description: 'Pass all four stage assessments.' },
  { id: 'final-assessment-passed', title: 'Final assessment passed', description: 'Pass the final Academy assessment.' },
  { id: 'roadmap-complete', title: 'Roadmap complete', description: 'Complete all seven Start Here roadmap steps.' },
  { id: 'journal-7', title: 'Journal habit', description: 'Log seven entries in your trading journal.' },
  { id: 'programme-complete', title: '30 days done', description: 'Complete the 30-Day Trader Development Programme.' },
  { id: 'calculator-used', title: 'Numbers checked', description: 'Use one of the trading calculators.' },
];

const ROADMAP_STEP_IDS = [
  'learn-fundamentals',
  'set-up-tradingview',
  'luxalgo-sessions',
  'learn-the-strategy',
  'trading-journal',
  'practise',
  'choose-pathway',
];

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Evaluate achievements against current on-device state.
 * `stageSlugs` is the lesson slugs grouped by stage (from the catalogue).
 * Newly earned achievements are persisted with today's date.
 */
export function evaluateAchievements(stageSlugs: string[][]): Achievement[] {
  const academy = readJson<{ completed?: string[] }>('fmp-academy-progress-v1', {});
  const completed = new Set(Array.isArray(academy.completed) ? academy.completed : []);
  const roadmap = readJson<{ done?: string[] }>('fmp-roadmap-v1', {});
  const roadmapDone = new Set(Array.isArray(roadmap.done) ? roadmap.done : []);
  const quizzes = getQuizResults();
  const assessments = getAssessmentResults();
  const programme = getProgrammeState();

  const allSlugs = stageSlugs.flat();
  const checks: Record<string, boolean> = {
    'first-lesson': completed.size >= 1,
    'stage-complete': stageSlugs.some(
      (slugs) => slugs.length > 0 && slugs.every((s) => completed.has(s)),
    ),
    'academy-complete': allSlugs.length > 0 && allSlugs.every((s) => completed.has(s)),
    'first-quiz-passed': Object.values(quizzes).some((r) => r.passed),
    'stage-assessments-all': ['stage-1', 'stage-2', 'stage-3', 'stage-4'].every(
      (id) => assessments[id]?.passed,
    ),
    'final-assessment-passed': Boolean(assessments['final']?.passed),
    'roadmap-complete': ROADMAP_STEP_IDS.every((id) => roadmapDone.has(id)),
    'journal-7': getJournalCount() >= 7,
    'programme-complete': programme.completed.length >= 30,
    'calculator-used': getCalculatorUsed(),
  };

  const earned = getEarnedAchievements();
  let changed = false;
  for (const def of DEFINITIONS) {
    if (checks[def.id] && !earned[def.id]) {
      earned[def.id] = new Date().toISOString().slice(0, 10);
      changed = true;
    }
  }
  if (changed) saveEarnedAchievements(earned);

  return DEFINITIONS.map((def) => ({
    ...def,
    earned: Boolean(earned[def.id]),
    earnedAt: earned[def.id] ?? null,
  }));
}
