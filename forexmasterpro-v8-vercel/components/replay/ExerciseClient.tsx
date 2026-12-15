'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Eye, RotateCcw, XCircle } from 'lucide-react';
import type { ReplayExercise } from '@/lib/replay-exercises';
import { REPLAY_PROGRESS_KEY } from '@/lib/replay-exercises';
import ExerciseChart from './ExerciseChart';

/**
 * Step-by-step exercise player. Each step asks the learner to decide
 * (choice buttons where the step has them), then a reveal explains the
 * correct read. Finishing the final step records completion in
 * localStorage under REPLAY_PROGRESS_KEY as { completed: string[] }.
 */
export default function ExerciseClient({
  exercise,
  nextSlug,
  nextTitle,
}: {
  exercise: ReplayExercise;
  nextSlug?: string;
  nextTitle?: string;
}) {
  const total = exercise.steps.length;
  const [current, setCurrent] = useState(0);
  const [revealed, setRevealed] = useState<boolean[]>(() => exercise.steps.map(() => false));
  const [picked, setPicked] = useState<(number | null)[]>(() => exercise.steps.map(() => null));
  const [alreadyDone, setAlreadyDone] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(REPLAY_PROGRESS_KEY);
      const parsed = raw ? (JSON.parse(raw) as { completed?: string[] }) : null;
      setAlreadyDone(Boolean(parsed?.completed?.includes(exercise.slug)));
    } catch {
      setAlreadyDone(false);
    }
  }, [exercise.slug]);

  const finished = revealed[total - 1];

  function markComplete() {
    try {
      const raw = window.localStorage.getItem(REPLAY_PROGRESS_KEY);
      const parsed = raw ? (JSON.parse(raw) as { completed?: string[] }) : null;
      const completed = new Set(parsed?.completed ?? []);
      completed.add(exercise.slug);
      window.localStorage.setItem(
        REPLAY_PROGRESS_KEY,
        JSON.stringify({ completed: Array.from(completed) }),
      );
      window.dispatchEvent(new Event('fmp-progress-sync'));
      setAlreadyDone(true);
    } catch {
      // Storage unavailable (private mode etc.) — the exercise still works.
    }
  }

  function reveal(i: number) {
    setRevealed((prev) => {
      const next = [...prev];
      next[i] = true;
      return next;
    });
    if (i === total - 1) markComplete();
  }

  function restart() {
    setCurrent(0);
    setRevealed(exercise.steps.map(() => false));
    setPicked(exercise.steps.map(() => null));
  }

  const progressPct = Math.round((revealed.filter(Boolean).length / total) * 100);

  return (
    <div>
      <p className="small muted" aria-live="polite">
        Step {Math.min(current + 1, total)} of {total}
        {alreadyDone ? ' · Completed before — run it again any time' : ''}
      </p>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={revealed.filter(Boolean).length}
        aria-label={`Exercise progress: ${revealed.filter(Boolean).length} of ${total} steps revealed`}
        style={{
          height: 8,
          borderRadius: 999,
          background: '#eef2f8',
          border: '1px solid #d8d2bf',
          overflow: 'hidden',
          marginBottom: 8,
        }}
      >
        <div style={{ width: `${progressPct}%`, height: '100%', background: '#c9a227' }} />
      </div>

      {exercise.steps.map((step, i) => {
        if (i > current) return null;
        const choice = picked[i] !== null ? step.choices?.[picked[i] as number] : undefined;
        const canReveal = !step.choices || picked[i] !== null;
        return (
          <section key={i} className="replay-step" aria-label={`Step ${i + 1}: ${step.heading}`}>
            <h2>
              <span className="step-chip">Step {i + 1}</span> {step.heading}
            </h2>
            <p>{step.instruction}</p>
            {step.chart ? <ExerciseChart chart={step.chart} /> : null}

            {step.choices ? (
              <div className="choice-grid" role="group" aria-label="Choose your answer">
                {step.choices.map((c, ci) => {
                  const isPicked = picked[i] === ci;
                  return (
                    <button
                      key={ci}
                      type="button"
                      className="choice-btn"
                      aria-pressed={isPicked}
                      disabled={revealed[i]}
                      onClick={() =>
                        setPicked((prev) => {
                          const next = [...prev];
                          next[i] = ci;
                          return next;
                        })
                      }
                      style={
                        isPicked
                          ? { borderColor: c.correct ? '#1d7a4d' : '#b3261e', borderWidth: 2 }
                          : undefined
                      }
                    >
                      {isPicked ? (
                        c.correct ? (
                          <CheckCircle2 size={16} aria-hidden="true" style={{ verticalAlign: '-3px', color: '#1d7a4d' }} />
                        ) : (
                          <XCircle size={16} aria-hidden="true" style={{ verticalAlign: '-3px', color: '#b3261e' }} />
                        )
                      ) : null}{' '}
                      {c.label}
                      {isPicked ? <span className="small"> — {c.correct ? 'correct' : 'not quite'}</span> : null}
                    </button>
                  );
                })}
              </div>
            ) : null}

            {choice ? (
              <p aria-live="polite">
                <strong>{choice.correct ? 'Correct. ' : 'Not quite. '}</strong>
                {choice.feedback}
              </p>
            ) : null}

            {!revealed[i] ? (
              <p>
                <button
                  type="button"
                  className="btn"
                  disabled={!canReveal}
                  onClick={() => reveal(i)}
                >
                  <Eye size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} /> Reveal the read
                </button>
                {!canReveal ? <span className="small muted"> Choose an answer first.</span> : null}
              </p>
            ) : (
              <>
                <div className="card" style={{ margin: '14px 0' }}>
                  <h3>The read</h3>
                  <p style={{ marginBottom: step.link ? undefined : 0 }}>{step.reveal}</p>
                  {step.link ? (
                    <p style={{ marginBottom: 0 }}>
                      <Link href={step.link.href}>
                        {step.link.label} <ArrowRight size={15} aria-hidden="true" style={{ verticalAlign: '-2px' }} />
                      </Link>
                    </p>
                  ) : null}
                </div>
                {i < total - 1 && i === current ? (
                  <p>
                    <button type="button" className="btn" onClick={() => setCurrent(i + 1)}>
                      Next step <ArrowRight size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} />
                    </button>
                  </p>
                ) : null}
              </>
            )}
          </section>
        );
      })}

      {finished ? (
        <section className="card" aria-label="Exercise complete" style={{ marginTop: 20 }}>
          <h2>
            <CheckCircle2 size={22} aria-hidden="true" style={{ verticalAlign: '-4px', color: '#1d7a4d' }} />{' '}
            Exercise complete
          </h2>
          <p>
            <strong>Takeaway:</strong> {exercise.takeaway}
          </p>
          <p style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {nextSlug ? (
              <Link className="btn" href={`/replay/${nextSlug}`}>
                Next exercise: {nextTitle} <ArrowRight size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} />
              </Link>
            ) : (
              <Link className="btn" href="/replay">
                Back to all exercises <ArrowRight size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} />
              </Link>
            )}
            <button type="button" className="btn secondary" onClick={restart}>
              <RotateCcw size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} /> Run it again
            </button>
          </p>
        </section>
      ) : null}
    </div>
  );
}
