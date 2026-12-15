'use client';
// Academy completion certificate (Phase 3).
// Earned by completing all 44 lessons AND passing the final assessment.
// This is an educational completion certificate only — not a qualification,
// and it carries no accreditation. Progress is read from this device
// (and kept in step with account sync via 'fmp-progress-sync').
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Award, CheckCircle2, Circle, Printer } from 'lucide-react';
import { LEARNING_EVENT, getAssessmentResults, type QuizResult } from '@/lib/learning-store';
import { getCertificateName, setCertificateName } from '@/lib/progress-sync';
import { ProgressBar } from '@/components/academy/progress';

export type CertificateStage = { stage: number; title: string; lessons: number };

const ACADEMY_KEY = 'fmp-academy-progress-v1';

function readCompleted(): string[] {
  try {
    const raw = localStorage.getItem(ACADEMY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed.completed)
      ? parsed.completed.filter((x: unknown) => typeof x === 'string')
      : [];
  } catch {
    return [];
  }
}

export default function CertificateClient({
  stages,
  lessonSlugs,
  totalLessons,
}: {
  stages: CertificateStage[];
  lessonSlugs: string[];
  totalLessons: number;
}) {
  const [ready, setReady] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [finalResult, setFinalResult] = useState<QuizResult | undefined>(undefined);
  const [name, setName] = useState('');
  const [today, setToday] = useState('');
  const nameLoaded = useRef(false);

  useEffect(() => {
    const refresh = () => {
      const valid = new Set(lessonSlugs);
      setCompletedCount(readCompleted().filter((slug) => valid.has(slug)).length);
      setFinalResult(getAssessmentResults()['final']);
      // Only prefill the name once, so typing is never overwritten by a sync.
      if (!nameLoaded.current) {
        nameLoaded.current = true;
        setName(getCertificateName());
      }
      setToday(
        new Date().toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }),
      );
      setReady(true);
    };
    refresh();
    window.addEventListener('fmp-academy-progress', refresh);
    window.addEventListener('fmp-progress-sync', refresh);
    window.addEventListener(LEARNING_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('fmp-academy-progress', refresh);
      window.removeEventListener('fmp-progress-sync', refresh);
      window.removeEventListener(LEARNING_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [lessonSlugs]);

  if (!ready) {
    return (
      <section className="card" aria-label="Checking your progress">
        <p className="muted">Checking your Academy progress…</p>
      </section>
    );
  }

  const lessonsDone = completedCount >= totalLessons;
  const finalPassed = finalResult?.passed === true;
  const eligible = lessonsDone && finalPassed;

  if (!eligible) {
    return (
      <section className="card cert-progress" aria-label="Your certificate progress">
        <h2>
          <Award size={22} aria-hidden="true" style={{ verticalAlign: -3, marginRight: 6 }} />
          Your certificate is within reach
        </h2>
        <p>
          Complete all {totalLessons} lessons and pass the final assessment, and your
          Certificate of Completion will appear here, ready to print. Here is where you
          stand so far:
        </p>
        <ul className="cert-checklist">
          <li>
            {lessonsDone ? (
              <CheckCircle2 size={20} aria-hidden="true" className="cert-check-done" />
            ) : (
              <Circle size={20} aria-hidden="true" className="cert-check-todo" />
            )}
            <span>
              <strong>Lessons:</strong> {completedCount} of {totalLessons} completed
              {lessonsDone ? ' — done, well done.' : ` — ${totalLessons - completedCount} to go.`}
            </span>
          </li>
          <li>
            {finalPassed ? (
              <CheckCircle2 size={20} aria-hidden="true" className="cert-check-done" />
            ) : (
              <Circle size={20} aria-hidden="true" className="cert-check-todo" />
            )}
            <span>
              <strong>Final assessment:</strong>{' '}
              {finalPassed
                ? `passed (best ${finalResult?.best}/${finalResult?.total}).`
                : finalResult
                  ? `best so far ${finalResult.best}/${finalResult.total} — 70% passes, and you can retake it as often as you like.`
                  : 'not attempted yet — 70% passes, and you can retake it as often as you like.'}
            </span>
          </li>
        </ul>
        <ProgressBar
          value={(completedCount / totalLessons) * 100}
          label={`${completedCount} of ${totalLessons} lessons completed`}
        />
        <p className="cert-actions">
          {!lessonsDone && (
            <Link className="btn" href="/academy">
              Continue in the Academy
            </Link>
          )}
          {!finalPassed && (
            <Link className={lessonsDone ? 'btn' : 'btn secondary'} href="/academy/assessment/final">
              {finalResult ? 'Retake the final assessment' : 'Take the final assessment'}
            </Link>
          )}
        </p>
        <p className="muted small">
          Your progress is saved on this device, so pick up where you left off any time.
        </p>
      </section>
    );
  }

  const displayName = name.trim();

  return (
    <>
      <section className="card cert-no-print" aria-label="Personalise your certificate">
        <h2>
          <Award size={22} aria-hidden="true" style={{ verticalAlign: -3, marginRight: 6 }} />
          You have completed the Academy — congratulations
        </h2>
        <p>
          All {totalLessons} lessons completed and the final assessment passed. Add the
          name you would like on your certificate, then print it or save it as a PDF.
        </p>
        <label htmlFor="cert-name">Name for your certificate</label>
        <input
          id="cert-name"
          type="text"
          value={name}
          maxLength={80}
          autoComplete="name"
          placeholder="e.g. Alex Smith"
          onChange={(e) => {
            setName(e.target.value);
            setCertificateName(e.target.value);
          }}
        />
        <p className="muted small">
          Your name is stored only on this device, as part of your saved progress — it is
          not published anywhere.
        </p>
        <p className="cert-actions">
          <button
            type="button"
            className="btn"
            disabled={!displayName}
            onClick={() => window.print()}
          >
            <Printer size={16} aria-hidden="true" style={{ verticalAlign: -2, marginRight: 6 }} />
            Print certificate
          </button>
          {!displayName && <span className="muted small">Add your name above first.</span>}
        </p>
      </section>

      <div className="cert-sheet" role="img" aria-label={`Certificate of Completion for ${displayName || 'the learner'}, ForexMasterProFX Academy`}>
        <div className="cert-inner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="cert-logo" src="/logo.png" alt="" width={92} height={92} />
          <p className="cert-brand">ForexMasterProFX Academy</p>
          <h2 className="cert-title">Certificate of Completion</h2>
          <p className="cert-certify">This is to certify that</p>
          <p className="cert-name">{displayName || 'Your Name'}</p>
          <p className="cert-body">
            has completed the ForexMasterProFX Academy — {totalLessons} lessons across
            four stages and the final assessment.
          </p>
          <ul className="cert-stages">
            {stages.map((s) => (
              <li key={s.stage}>
                <strong>Stage {s.stage}</strong> — {s.title}
                <span className="cert-stage-lessons"> ({s.lessons} lessons)</span>
              </li>
            ))}
          </ul>
          <div className="cert-signoff">
            <div>
              <p className="cert-signoff-value">{today}</p>
              <p className="cert-signoff-label">Date</p>
            </div>
            <div>
              <p className="cert-signoff-value">Neal McEvoy</p>
              <p className="cert-signoff-label">Founder, ForexMasterProFX</p>
            </div>
          </div>
          <p className="cert-smallprint">
            This is an educational completion certificate. It is not a regulated
            qualification and carries no accreditation. ForexMasterProFX provides
            education only — no signals, no trade calls and no guarantee of trading
            results. Forex is high-risk; most retail traders lose money.
          </p>
        </div>
      </div>
    </>
  );
}
