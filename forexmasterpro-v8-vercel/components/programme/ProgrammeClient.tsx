'use client';
// Interactive 30-Day Trader Development Programme.
// Progress and reflection notes are saved on this device only.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock, RotateCcw, Trophy } from 'lucide-react';
import { PROGRAMME_DAYS, PROGRAMME_WEEKS } from '@/lib/programme';
import {
  getProgrammeState,
  saveProgrammeState,
  type ProgrammeState,
} from '@/lib/learning-store';
import { ProgressBar } from '@/components/academy/progress';

const EMPTY: ProgrammeState = { completed: [], notes: {}, startedAt: null };

export default function ProgrammeClient() {
  const [state, setState] = useState<ProgrammeState>(EMPTY);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setState(getProgrammeState());
    setReady(true);
    const sync = () => setState(getProgrammeState());
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const update = (next: ProgrammeState) => {
    setState(next);
    saveProgrammeState(next);
  };

  const toggleDay = (day: number) => {
    const done = state.completed.includes(day);
    update({
      ...state,
      completed: done
        ? state.completed.filter((d) => d !== day)
        : [...state.completed, day].sort((a, b) => a - b),
      // The clock starts on the first completion, not on first viewing.
      startedAt: state.startedAt ?? new Date().toISOString(),
    });
  };

  const setNote = (day: number, value: string) => {
    // Keep typing responsive locally; persist on blur (see onBlur below).
    setState((prev) => ({ ...prev, notes: { ...prev.notes, [String(day)]: value } }));
  };

  const saveNote = (day: number) => {
    saveProgrammeState({
      ...state,
      notes: { ...state.notes, [String(day)]: state.notes[String(day)] ?? '' },
    });
  };

  const restart = () => {
    const ok = window.confirm(
      'Restart the programme? This clears every completed day and reflection note saved on this device. This cannot be undone.',
    );
    if (ok) update({ completed: [], notes: {}, startedAt: null });
  };

  const doneCount = state.completed.length;
  const allDone = doneCount >= PROGRAMME_DAYS.length;
  const startedLabel = state.startedAt
    ? new Date(state.startedAt).toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : null;

  return (
    <section aria-label="30-Day Trader Development Programme">
      <div className="card">
        <h2>Your progress</h2>
        <p aria-live="polite">
          <strong>
            {ready ? `${doneCount} of ${PROGRAMME_DAYS.length} days complete` : 'Loading your progress…'}
          </strong>
          {startedLabel ? <span className="muted"> · Started {startedLabel}</span> : null}
        </p>
        <ProgressBar
          value={(doneCount / PROGRAMME_DAYS.length) * 100}
          label={`${doneCount} of ${PROGRAMME_DAYS.length} programme days complete`}
        />
        <p className="muted small">
          One day at a time, in order, at your own pace — missing a calendar day
          breaks nothing. Your progress and notes are saved on this device.
        </p>
        {allDone ? (
          <p>
            <Trophy size={18} aria-hidden="true" style={{ verticalAlign: '-3px' }} />{' '}
            <strong>All 30 days complete — genuinely well done.</strong> You have
            spent a month learning one strategy properly, practising it on demo
            and writing it all down honestly. That discipline is the real
            achievement here. Whatever you decide next, keep the journal going
            and keep the rules boring.
          </p>
        ) : null}
        {doneCount > 0 || Object.keys(state.notes).length > 0 ? (
          <p>
            <button type="button" className="btn" onClick={restart}>
              <RotateCcw size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} />{' '}
              Restart the programme
            </button>
          </p>
        ) : null}
      </div>

      {PROGRAMME_WEEKS.map((week) => (
        <div key={week.week}>
          <h2 className="programme-week-head">
            Week {week.week} — {week.title}
          </h2>
          <p className="muted">{week.focus}</p>

          {PROGRAMME_DAYS.filter((d) => d.week === week.week).map((d) => {
            const done = state.completed.includes(d.day);
            return (
              <article
                key={d.day}
                className={`card programme-day${done ? ' is-done' : ''}`}
                aria-label={`Day ${d.day}: ${d.title}`}
              >
                <div className="programme-day-head">
                  <span className="programme-day-num" aria-hidden="true">
                    {done ? <CheckCircle2 size={22} /> : d.day}
                  </span>
                  <div>
                    <h3>
                      Day {d.day} — {d.title}
                    </h3>
                    <span className="step-chip">
                      <Clock size={12} aria-hidden="true" style={{ verticalAlign: '-1px' }} />{' '}
                      About {d.minutes} minutes
                    </span>
                  </div>
                </div>

                <p>
                  <strong>Goal:</strong> {d.goal}
                </p>
                <p>{d.task}</p>

                {d.link ? (
                  <p>
                    <Link className="btn" href={d.link.href}>
                      {d.link.label}{' '}
                      <ArrowRight size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} />
                    </Link>
                  </p>
                ) : null}

                <label className="programme-day-toggle">
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => toggleDay(d.day)}
                  />
                  {done ? 'Day complete — nice work' : 'Mark this day complete'}
                </label>

                <div className="programme-note">
                  <label htmlFor={`programme-note-${d.day}`}>
                    <strong>Your reflection</strong>{' '}
                    <span className="muted small">
                      (saved on this device when you click away)
                    </span>
                  </label>
                  <textarea
                    id={`programme-note-${d.day}`}
                    rows={3}
                    style={{ width: '100%', marginTop: 6 }}
                    placeholder="What did you learn today? What will you do the same — or differently — tomorrow?"
                    value={state.notes[String(d.day)] ?? ''}
                    onChange={(e) => setNote(d.day, e.target.value)}
                    onBlur={() => saveNote(d.day)}
                  />
                </div>
              </article>
            );
          })}
        </div>
      ))}
    </section>
  );
}
