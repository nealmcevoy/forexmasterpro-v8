'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Circle, Clock } from 'lucide-react';
import { REPLAY_EXERCISES, REPLAY_PROGRESS_KEY } from '@/lib/replay-exercises';

/** Hub list of the guided exercises with completion ticks from localStorage. */
export default function ExerciseList() {
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(REPLAY_PROGRESS_KEY);
      const parsed = raw ? (JSON.parse(raw) as { completed?: string[] }) : null;
      setCompleted(parsed?.completed ?? []);
    } catch {
      setCompleted([]);
    }
  }, []);

  const doneCount = REPLAY_EXERCISES.filter((e) => completed.includes(e.slug)).length;

  return (
    <>
      <p className="muted" aria-live="polite">
        {doneCount === 0
          ? 'Work through them in order — each one builds on the last.'
          : doneCount === REPLAY_EXERCISES.length
            ? `All ${REPLAY_EXERCISES.length} exercises complete. Nicely done — now take the same rules to real charts.`
            : `${doneCount} of ${REPLAY_EXERCISES.length} exercises complete. Keep going.`}
      </p>
      <div className="replay-exercise-list">
        {REPLAY_EXERCISES.map((e) => {
          const done = completed.includes(e.slug);
          return (
            <article key={e.slug} className="card">
              <p style={{ marginTop: 0 }}>
                <span className="step-chip">Exercise {e.number}</span>{' '}
                <span className="small muted">
                  <Clock size={13} aria-hidden="true" style={{ verticalAlign: '-2px' }} /> about {e.minutes} minutes
                </span>
              </p>
              <h3>
                {done ? (
                  <CheckCircle2 size={18} aria-hidden="true" style={{ verticalAlign: '-3px', color: '#1d7a4d' }} />
                ) : (
                  <Circle size={18} aria-hidden="true" style={{ verticalAlign: '-3px', color: '#5a6b84' }} />
                )}{' '}
                <Link href={`/replay/${e.slug}`}>{e.title}</Link>
                {done ? <span className="small"> — completed</span> : null}
              </h3>
              <p className="muted" style={{ marginBottom: 0 }}>
                {e.skill}
              </p>
            </article>
          );
        })}
      </div>
    </>
  );
}
