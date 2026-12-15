'use client';
// Academy progress stored on this device only (Stage 1).
// Account-synced progress is a later stage.
import { useCallback, useEffect, useState } from 'react';

const KEY = 'fmp-academy-progress-v1';

type Progress = { completed: string[]; last: string | null };

function read(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { completed: [], last: null };
    const parsed = JSON.parse(raw);
    return {
      completed: Array.isArray(parsed.completed) ? parsed.completed.filter((x: unknown) => typeof x === 'string') : [],
      last: typeof parsed.last === 'string' ? parsed.last : null,
    };
  } catch {
    return { completed: [], last: null };
  }
}

function write(p: Progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
    window.dispatchEvent(new Event('fmp-academy-progress'));
  } catch {}
}

export function useAcademyProgress() {
  const [progress, setProgress] = useState<Progress>({ completed: [], last: null });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setProgress(read());
    setReady(true);
    const sync = () => setProgress(read());
    window.addEventListener('fmp-academy-progress', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('fmp-academy-progress', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const toggleComplete = useCallback((slug: string) => {
    const p = read();
    const completed = p.completed.includes(slug)
      ? p.completed.filter((s) => s !== slug)
      : [...p.completed, slug];
    write({ ...p, completed });
  }, []);

  const recordVisit = useCallback((slug: string) => {
    const p = read();
    if (p.last !== slug) write({ ...p, last: slug });
  }, []);

  return { progress, ready, toggleComplete, recordVisit };
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="progress-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className="progress-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}
