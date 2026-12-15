'use client';
// New-member onboarding checklist (Phase 5). Ticks live on this device
// (localStorage fmp-welcome-v1) — a gentle guide, not a gate: nothing here
// locks or unlocks anything, and members can work through it in any order.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Circle } from 'lucide-react';

const STORAGE_KEY = 'fmp-welcome-v1';

type Step = {
  id: string;
  title: string;
  text: React.ReactNode;
};

const STEPS: Step[] = [
  {
    id: 'create-account',
    title: 'Create your free site account',
    text: (
      <>
        Use the <strong>same email you paid with</strong> — that is how your
        membership is recognised.{' '}
        <Link href="/journal">Create your account or sign in →</Link>
      </>
    ),
  },
  {
    id: 'link-discord',
    title: 'Link your Discord',
    text: (
      <>
        Add your Discord user ID in the membership card above. Your invite to
        the private community is issued privately after verification — there
        is no public invite link, so nobody can wander in who should not be
        there.
      </>
    ),
  },
  {
    id: 'introduce-yourself',
    title: 'Introduce yourself in the community',
    text: (
      <>
        Once you are in, say hello. Tell people where you are in your trading
        journey and what you are working on — everyone here started somewhere,
        and nobody will judge a beginner&apos;s question.
      </>
    ),
  },
  {
    id: 'start-here-step-1',
    title: 'Do step 1 of the Start Here roadmap',
    text: (
      <>
        The roadmap takes you from the very basics to trading one strategy
        properly, in order, without the overwhelm.{' '}
        <Link href="/start-here">Open the Start Here roadmap →</Link>
      </>
    ),
  },
  {
    id: 'set-up-journal',
    title: 'Set up your trading journal',
    text: (
      <>
        Your journal is where honesty lives: log every trade, win or lose, and
        the diary keeps you true to the plan.{' '}
        <Link href="/journal">Open your journal →</Link>
      </>
    ),
  },
];

function loadTicks(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === 'string')
      : [];
  } catch {
    return [];
  }
}

export default function WelcomeChecklist() {
  const [done, setDone] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setDone(loadTicks());
    setLoaded(true);
  }, []);

  function toggle(id: string) {
    setDone((prev) => {
      const next = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Private browsing etc. — ticks simply won't persist. No harm done.
      }
      return next;
    });
  }

  const doneCount = STEPS.filter((s) => done.includes(s.id)).length;

  return (
    <section className="card" aria-label="Getting started checklist">
      <h2 style={{ marginTop: 0 }}>Getting started, one step at a time</h2>
      <p className="muted">
        No rush and no test at the end — tick each step off as you go.
        {loaded
          ? doneCount === STEPS.length
            ? ' That is everything done. Welcome aboard — we are glad you are here.'
            : ` ${doneCount} of ${STEPS.length} done so far.`
          : ''}
      </p>
      <div>
        {STEPS.map((step, index) => {
          const isDone = done.includes(step.id);
          return (
            <div key={step.id} className="check-row">
              <input
                type="checkbox"
                id={`welcome-${step.id}`}
                checked={isDone}
                onChange={() => toggle(step.id)}
              />
              <div>
                <label
                  htmlFor={`welcome-${step.id}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 16,
                    cursor: 'pointer',
                  }}
                >
                  {isDone ? (
                    <CheckCircle2
                      size={20}
                      strokeWidth={2}
                      aria-hidden="true"
                      style={{ color: 'var(--green)', flex: 'none' }}
                    />
                  ) : (
                    <Circle
                      size={20}
                      strokeWidth={2}
                      aria-hidden="true"
                      style={{ color: '#b9c0cc', flex: 'none' }}
                    />
                  )}
                  <span>
                    {index + 1}. {step.title}
                  </span>
                </label>
                <p className="muted" style={{ margin: '4px 0 0' }}>
                  {step.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <p className="muted small" style={{ marginBottom: 0 }}>
        Your ticks are saved on this device only. Education only, as always —
        no signals, no trade calls, just one strategy learned properly,
        together.
      </p>
    </section>
  );
}
