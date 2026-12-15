'use client';
// Phase 3 progress sync — localStorage stays the source of truth on this
// device. When a member is signed in, their progress is also kept in step
// with a single row in Supabase (public.user_progress, see
// supabase/phase3-progress.sql) so it follows them between devices.
// Sync is best-effort and silent: if Supabase is not configured, the
// member is signed out, or the table has not been created yet, everything
// keeps working locally and nothing is shown to the member.

import { supabase, supabaseConfigured } from '@/lib/supabase';
import type { QuizResult } from '@/lib/learning-store';

export type ProgressState = {
  version: 1;
  academy: { completed: string[]; last: string | null };
  quizzes: Record<string, QuizResult>;
  assessments: Record<string, QuizResult>;
  roadmap: { experience: string | null; route: string | null; done: string[] };
  programme: {
    completed: number[];
    notes: Record<string, string>;
    startedAt: string | null;
  };
  replay: { completed: string[] };
  achievements: Record<string, string>;
  bookmarks: string[];
  certificateName: string;
  journalCount: number;
  calculatorUsed: boolean;
  updatedAt: string;
};

/* ---------- localStorage keys (shared with the rest of the site) ---------- */

const ACADEMY_KEY = 'fmp-academy-progress-v1';
const QUIZ_KEY = 'fmp-quiz-scores-v1';
const ASSESSMENT_KEY = 'fmp-assessments-v1';
const ROADMAP_KEY = 'fmp-roadmap-v1';
const PROGRAMME_KEY = 'fmp-programme-v1';
const REPLAY_KEY = 'fmp-replay-v1';
const ACHIEVEMENTS_KEY = 'fmp-achievements-v1';
const BOOKMARKS_KEY = 'fmp-bookmarks-v1';
const CERTIFICATE_NAME_KEY = 'fmp-certificate-name-v1';
const JOURNAL_COUNT_KEY = 'fmp-journal-count-v1';
const CALCULATOR_KEY = 'fmp-calculator-used-v1';

const CHANGE_EVENTS = ['fmp-learning', 'fmp-academy-progress', 'fmp-progress-sync'] as const;

const EPOCH = '1970-01-01T00:00:00.000Z';

/* ---------- Defensive reading / sanitising ---------- */

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function readJson(key: string): unknown {
  try {
    if (typeof window === 'undefined') return undefined;
    const raw = window.localStorage.getItem(key);
    if (!raw) return undefined;
    return JSON.parse(raw) as unknown;
  } catch {
    return undefined;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or unavailable — local progress simply stays as it was.
  }
}

function dispatchChangeEvents() {
  try {
    if (typeof window === 'undefined') return;
    for (const name of CHANGE_EVENTS) window.dispatchEvent(new Event(name));
  } catch {}
}

function stringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const out: string[] = [];
  for (const item of value) {
    if (typeof item === 'string' && item && !out.includes(item)) out.push(item);
  }
  return out;
}

function numberArray(value: unknown): number[] {
  if (!Array.isArray(value)) return [];
  const out: number[] = [];
  for (const item of value) {
    if (typeof item === 'number' && Number.isFinite(item) && !out.includes(item)) {
      out.push(item);
    }
  }
  return out;
}

function nullableString(value: unknown): string | null {
  return typeof value === 'string' && value ? value : null;
}

function nonNegativeNumber(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : 0;
}

function quizResults(value: unknown): Record<string, QuizResult> {
  const out: Record<string, QuizResult> = {};
  if (!isRecord(value)) return out;
  for (const [id, entry] of Object.entries(value)) {
    if (!isRecord(entry)) continue;
    out[id] = {
      best: nonNegativeNumber(entry.best),
      total: nonNegativeNumber(entry.total),
      attempts: nonNegativeNumber(entry.attempts),
      passed: entry.passed === true,
    };
  }
  return out;
}

function stringRecord(value: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (!isRecord(value)) return out;
  for (const [id, entry] of Object.entries(value)) {
    if (typeof entry === 'string') out[id] = entry;
  }
  return out;
}

/** Turn anything (a Supabase row, an older save, a half-empty object) into a
 *  complete ProgressState, treating missing or malformed fields as empty. */
function normaliseProgress(raw: unknown): ProgressState {
  const root = isRecord(raw) ? raw : {};
  const academy = isRecord(root.academy) ? root.academy : {};
  const roadmap = isRecord(root.roadmap) ? root.roadmap : {};
  const programme = isRecord(root.programme) ? root.programme : {};
  const replay = isRecord(root.replay) ? root.replay : {};
  return {
    version: 1,
    academy: {
      completed: stringArray(academy.completed),
      last: nullableString(academy.last),
    },
    quizzes: quizResults(root.quizzes),
    assessments: quizResults(root.assessments),
    roadmap: {
      experience: nullableString(roadmap.experience),
      route: nullableString(roadmap.route),
      done: stringArray(roadmap.done),
    },
    programme: {
      completed: numberArray(programme.completed),
      notes: stringRecord(programme.notes),
      startedAt: nullableString(programme.startedAt),
    },
    replay: { completed: stringArray(replay.completed) },
    achievements: stringRecord(root.achievements),
    bookmarks: stringArray(root.bookmarks),
    certificateName: typeof root.certificateName === 'string' ? root.certificateName : '',
    journalCount: nonNegativeNumber(root.journalCount),
    calculatorUsed: root.calculatorUsed === true,
    updatedAt:
      typeof root.updatedAt === 'string' && root.updatedAt ? root.updatedAt : EPOCH,
  };
}

/* ---------- Collect / apply ---------- */

export function collectLocalProgress(): ProgressState {
  const academy = readJson(ACADEMY_KEY);
  const roadmap = readJson(ROADMAP_KEY);
  const programme = readJson(PROGRAMME_KEY);
  const replay = readJson(REPLAY_KEY);

  // The certificate name is stored as a JSON string; tolerate a plain
  // unquoted string too, in case it was ever written that way.
  let certificateName = '';
  try {
    if (typeof window !== 'undefined') {
      const raw = window.localStorage.getItem(CERTIFICATE_NAME_KEY);
      if (raw) {
        try {
          const parsed = JSON.parse(raw) as unknown;
          certificateName = typeof parsed === 'string' ? parsed : '';
        } catch {
          certificateName = raw;
        }
      }
    }
  } catch {}

  return normaliseProgress({
    version: 1,
    academy: isRecord(academy) ? academy : {},
    quizzes: readJson(QUIZ_KEY),
    assessments: readJson(ASSESSMENT_KEY),
    roadmap: isRecord(roadmap) ? roadmap : {},
    programme: isRecord(programme) ? programme : {},
    replay: isRecord(replay) ? replay : {},
    achievements: readJson(ACHIEVEMENTS_KEY),
    bookmarks: readJson(BOOKMARKS_KEY),
    certificateName,
    journalCount: readJson(JOURNAL_COUNT_KEY),
    calculatorUsed: readJson(CALCULATOR_KEY),
    updatedAt: new Date().toISOString(),
  });
}

export function applyProgress(state: ProgressState): void {
  const s = normaliseProgress(state);
  writeJson(ACADEMY_KEY, s.academy);
  writeJson(QUIZ_KEY, s.quizzes);
  writeJson(ASSESSMENT_KEY, s.assessments);
  writeJson(ROADMAP_KEY, s.roadmap);
  writeJson(PROGRAMME_KEY, s.programme);
  writeJson(REPLAY_KEY, s.replay);
  writeJson(ACHIEVEMENTS_KEY, s.achievements);
  writeJson(BOOKMARKS_KEY, s.bookmarks);
  writeJson(CERTIFICATE_NAME_KEY, s.certificateName);
  writeJson(JOURNAL_COUNT_KEY, s.journalCount);
  writeJson(CALCULATOR_KEY, s.calculatorUsed);
  dispatchChangeEvents();
}

/* ---------- Merge (pure — union / max, never loses progress) ---------- */

function timeOf(value: string): number {
  const t = Date.parse(value);
  return Number.isFinite(t) ? t : 0;
}

function unionStrings(a: string[], b: string[]): string[] {
  const out = [...a];
  for (const item of b) if (!out.includes(item)) out.push(item);
  return out;
}

function mergeQuizResults(
  a: Record<string, QuizResult>,
  b: Record<string, QuizResult>,
): Record<string, QuizResult> {
  const out: Record<string, QuizResult> = {};
  for (const id of unionStrings(Object.keys(a), Object.keys(b))) {
    const x = a[id];
    const y = b[id];
    if (!x) {
      out[id] = { ...y };
    } else if (!y) {
      out[id] = { ...x };
    } else {
      out[id] = {
        best: Math.max(x.best, y.best),
        total: Math.max(x.total, y.total),
        attempts: Math.max(x.attempts, y.attempts),
        passed: x.passed || y.passed,
      };
    }
  }
  return out;
}

function earliestDate(a: string, b: string): string {
  const ta = timeOf(a);
  const tb = timeOf(b);
  if (ta && tb) return ta <= tb ? a : b;
  if (ta) return a;
  if (tb) return b;
  return a <= b ? a : b;
}

export function mergeProgress(a: ProgressState, b: ProgressState): ProgressState {
  const left = normaliseProgress(a);
  const right = normaliseProgress(b);
  const newer = timeOf(left.updatedAt) >= timeOf(right.updatedAt) ? left : right;
  const older = newer === left ? right : left;

  // Programme notes: keep every note; a non-empty note beats an empty one,
  // and where both sides wrote something the newer state's note wins.
  const notes: Record<string, string> = {};
  for (const day of unionStrings(
    Object.keys(older.programme.notes),
    Object.keys(newer.programme.notes),
  )) {
    const olderNote = older.programme.notes[day];
    const newerNote = newer.programme.notes[day];
    if (newerNote && newerNote.trim()) notes[day] = newerNote;
    else if (olderNote && olderNote.trim()) notes[day] = olderNote;
    else if (newerNote !== undefined) notes[day] = newerNote;
    else if (olderNote !== undefined) notes[day] = olderNote;
  }

  // Achievements keep the earliest date each one was earned.
  const achievements: Record<string, string> = {};
  for (const id of unionStrings(
    Object.keys(left.achievements),
    Object.keys(right.achievements),
  )) {
    const x = left.achievements[id];
    const y = right.achievements[id];
    achievements[id] = x && y ? earliestDate(x, y) : (x ?? y);
  }

  const startedAt =
    left.programme.startedAt && right.programme.startedAt
      ? earliestDate(left.programme.startedAt, right.programme.startedAt)
      : (left.programme.startedAt ?? right.programme.startedAt);

  return {
    version: 1,
    academy: {
      completed: unionStrings(left.academy.completed, right.academy.completed),
      last: newer.academy.last ?? older.academy.last,
    },
    quizzes: mergeQuizResults(left.quizzes, right.quizzes),
    assessments: mergeQuizResults(left.assessments, right.assessments),
    roadmap: {
      experience: newer.roadmap.experience ?? older.roadmap.experience,
      route: newer.roadmap.route ?? older.roadmap.route,
      done: unionStrings(left.roadmap.done, right.roadmap.done),
    },
    programme: {
      completed: numberArray([
        ...left.programme.completed,
        ...right.programme.completed,
      ]).sort((x, y) => x - y),
      notes,
      startedAt,
    },
    replay: {
      completed: unionStrings(left.replay.completed, right.replay.completed),
    },
    achievements,
    bookmarks: unionStrings(left.bookmarks, right.bookmarks),
    certificateName: newer.certificateName.trim()
      ? newer.certificateName
      : older.certificateName,
    journalCount: Math.max(left.journalCount, right.journalCount),
    calculatorUsed: left.calculatorUsed || right.calculatorUsed,
    updatedAt: newer.updatedAt,
  };
}

/* ---------- Bookmarks + certificate name ---------- */

export function getBookmarks(): string[] {
  return stringArray(readJson(BOOKMARKS_KEY));
}

export function toggleBookmark(slug: string): string[] {
  const current = getBookmarks();
  const next = current.includes(slug)
    ? current.filter((s) => s !== slug)
    : [...current, slug];
  writeJson(BOOKMARKS_KEY, next);
  dispatchChangeEvents();
  return next;
}

export function getCertificateName(): string {
  return collectLocalProgress().certificateName;
}

export function setCertificateName(name: string): void {
  writeJson(CERTIFICATE_NAME_KEY, typeof name === 'string' ? name : '');
  dispatchChangeEvents();
}

/* ---------- Supabase sync (best-effort, silent, never throws) ---------- */

/** Canonical form for change detection: sorted keys, sorted primitive
 *  arrays, and no updatedAt (which changes on every collect). */
function canonical(state: ProgressState): string {
  const sortValue = (value: unknown): unknown => {
    if (Array.isArray(value)) {
      const items = value.map(sortValue);
      if (items.every((i) => typeof i === 'string' || typeof i === 'number')) {
        return [...items].sort();
      }
      return items;
    }
    if (isRecord(value)) {
      const out: Record<string, unknown> = {};
      for (const key of Object.keys(value).sort()) out[key] = sortValue(value[key]);
      return out;
    }
    return value;
  };
  const { updatedAt: _ignored, ...rest } = normaliseProgress(state);
  return JSON.stringify(sortValue(rest));
}

/** The last state a sync applied (whether the upload landed or not), so the
 *  change events fired by applying it do not trigger another sync. A real
 *  change afterwards differs from this and syncs as normal. */
let lastSyncedCanonical: string | null = null;
let syncInFlight: Promise<'synced' | 'signed-out' | 'unavailable'> | null = null;

export function syncProgress(): Promise<'synced' | 'signed-out' | 'unavailable'> {
  if (syncInFlight) return syncInFlight;
  syncInFlight = (async (): Promise<'synced' | 'signed-out' | 'unavailable'> => {
    try {
      if (!supabaseConfigured) return 'unavailable';

      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();
      if (sessionError) return 'unavailable';
      const user = sessionData.session?.user;
      if (!user) return 'signed-out';

      const { data, error } = await supabase
        .from('user_progress')
        .select('progress')
        .eq('user_id', user.id)
        .maybeSingle();
      // Table not created yet (migration not run) or any other problem:
      // stay silent and keep working locally.
      if (error) return 'unavailable';

      const remote = normaliseProgress(isRecord(data) ? data.progress : undefined);
      const merged = mergeProgress(remote, collectLocalProgress());

      // Record before applying, so the events applyProgress fires are
      // recognised as our own and do not loop back into another sync —
      // even if the upload below fails.
      lastSyncedCanonical = canonical(merged);
      applyProgress(merged);

      const { error: upsertError } = await supabase.from('user_progress').upsert(
        {
          user_id: user.id,
          progress: merged,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id' },
      );
      if (upsertError) return 'unavailable';

      return 'synced';
    } catch {
      return 'unavailable';
    } finally {
      syncInFlight = null;
    }
  })();
  return syncInFlight;
}

/* ---------- Start / stop listening (idempotent singleton) ---------- */

let listenerRefCount = 0;
let teardownListeners: (() => void) | null = null;

export function startProgressSync(): () => void {
  if (typeof window === 'undefined') return () => {};

  if (!teardownListeners) {
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const onLocalChange = () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        debounceTimer = null;
        // Skip if nothing has changed since the last sync applied its
        // merged state — that is our own apply echoing back, not a
        // member doing something new.
        if (canonical(collectLocalProgress()) === lastSyncedCanonical) return;
        void syncProgress();
      }, 2500);
    };

    for (const name of CHANGE_EVENTS) window.addEventListener(name, onLocalChange);

    let unsubscribeAuth: (() => void) | null = null;
    if (supabaseConfigured) {
      try {
        const { data } = supabase.auth.onAuthStateChange((_event, session) => {
          if (!session?.user) return;
          // Defer out of the auth callback before calling Supabase again.
          setTimeout(() => void syncProgress(), 0);
        });
        unsubscribeAuth = () => data.subscription.unsubscribe();
      } catch {
        unsubscribeAuth = null;
      }
    }

    teardownListeners = () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = null;
      for (const name of CHANGE_EVENTS) {
        window.removeEventListener(name, onLocalChange);
      }
      try {
        unsubscribeAuth?.();
      } catch {}
    };
  }

  listenerRefCount += 1;
  let cleanedUp = false;
  return () => {
    if (cleanedUp) return;
    cleanedUp = true;
    listenerRefCount -= 1;
    if (listenerRefCount <= 0) {
      listenerRefCount = 0;
      teardownListeners?.();
      teardownListeners = null;
    }
  };
}
