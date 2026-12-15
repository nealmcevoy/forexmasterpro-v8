'use client';
// Phase 2 learning state — everything lives on this device (localStorage).
// Account-synced progress is a later phase; no Supabase changes here.

export const PASS_MARK = 0.7; // 70%

const QUIZ_KEY = 'fmp-quiz-scores-v1';
const ASSESSMENT_KEY = 'fmp-assessments-v1';
const PROGRAMME_KEY = 'fmp-programme-v1';
const ACHIEVEMENTS_KEY = 'fmp-achievements-v1';
const CALCULATOR_KEY = 'fmp-calculator-used-v1';
const JOURNAL_COUNT_KEY = 'fmp-journal-count-v1';

export const LEARNING_EVENT = 'fmp-learning';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(LEARNING_EVENT));
  } catch {}
}

/* ---------- Quiz and assessment results ---------- */

export type QuizResult = {
  /** Best score achieved (number correct). */
  best: number;
  total: number;
  attempts: number;
  /** Best score reached the 70% pass mark. */
  passed: boolean;
};

export type QuizResults = Record<string, QuizResult>;

export function getQuizResults(): QuizResults {
  return read<QuizResults>(QUIZ_KEY, {});
}

export function getAssessmentResults(): QuizResults {
  return read<QuizResults>(ASSESSMENT_KEY, {});
}

function recordResult(key: string, id: string, score: number, total: number): QuizResult {
  const all = read<QuizResults>(key, {});
  const prev = all[id];
  const best = Math.max(prev?.best ?? 0, score);
  const result: QuizResult = {
    best,
    total,
    attempts: (prev?.attempts ?? 0) + 1,
    passed: total > 0 && best / total >= PASS_MARK,
  };
  all[id] = result;
  write(key, all);
  return result;
}

export function recordQuizResult(slug: string, score: number, total: number): QuizResult {
  return recordResult(QUIZ_KEY, slug, score, total);
}

export function recordAssessmentResult(id: string, score: number, total: number): QuizResult {
  return recordResult(ASSESSMENT_KEY, id, score, total);
}

/* ---------- 30-day programme ---------- */

export type ProgrammeState = {
  completed: number[];
  notes: Record<string, string>;
  startedAt: string | null;
};

export function getProgrammeState(): ProgrammeState {
  const s = read<Partial<ProgrammeState>>(PROGRAMME_KEY, {});
  return {
    completed: Array.isArray(s.completed) ? s.completed.filter((n) => typeof n === 'number') : [],
    notes: s.notes && typeof s.notes === 'object' ? s.notes : {},
    startedAt: typeof s.startedAt === 'string' ? s.startedAt : null,
  };
}

export function saveProgrammeState(state: ProgrammeState) {
  write(PROGRAMME_KEY, state);
}

/* ---------- Calculator + journal counters (for achievements) ---------- */

export function markCalculatorUsed() {
  if (!getCalculatorUsed()) write(CALCULATOR_KEY, true);
}

export function getCalculatorUsed(): boolean {
  return read<boolean>(CALCULATOR_KEY, false) === true;
}

export function getJournalCount(): number {
  const n = read<number>(JOURNAL_COUNT_KEY, 0);
  return typeof n === 'number' && n > 0 ? n : 0;
}

/** Increment the local journal-entry counter, optionally seeding it from a
 *  known minimum (e.g. trades already loaded from the account). */
export function bumpJournalCount(minimum = 0) {
  const next = Math.max(getJournalCount() + 1, minimum);
  write(JOURNAL_COUNT_KEY, next);
}

export function seedJournalCount(count: number) {
  if (count > getJournalCount()) write(JOURNAL_COUNT_KEY, count);
}

/* ---------- Achievements (earned dates persisted so they are not revoked) ---------- */

export function getEarnedAchievements(): Record<string, string> {
  return read<Record<string, string>>(ACHIEVEMENTS_KEY, {});
}

export function saveEarnedAchievements(earned: Record<string, string>) {
  write(ACHIEVEMENTS_KEY, earned);
}
