'use client';
// Stage + final assessment status cards for the Academy landing page (Phase 2).
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ClipboardCheck } from 'lucide-react';
import {
  LEARNING_EVENT,
  getAssessmentResults,
  getQuizResults,
  type QuizResults,
} from '@/lib/learning-store';

export type AssessmentSummary = {
  id: string;
  title: string;
  description: string;
  questionCount: number;
};

export function AssessmentStatus({ assessments }: { assessments: AssessmentSummary[] }) {
  const [results, setResults] = useState<QuizResults>({});

  useEffect(() => {
    const refresh = () => setResults(getAssessmentResults());
    refresh();
    window.addEventListener(LEARNING_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(LEARNING_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  return (
    <section aria-label="Stage assessments" style={{ margin: '28px 0' }}>
      <h2>
        <ClipboardCheck size={22} aria-hidden="true" style={{ verticalAlign: -3, marginRight: 6 }} />
        Test yourself: stage assessments
      </h2>
      <p className="muted">
        Every lesson ends with a short quiz. At the end of each stage, take the stage
        assessment — 10 questions, 70% to pass, retake as often as you like. The final
        assessment covers the whole Academy. Scores are saved on this device.
      </p>
      <div className="assessment-grid">
        {assessments.map((a) => {
          const r = results[a.id];
          return (
            <div key={a.id} className="card assessment-card">
              <h3>{a.title}</h3>
              <p className="muted small">{a.description}</p>
              <p>
                {r?.passed ? (
                  <span className="status-pass">Passed — best {r.best}/{r.total}</span>
                ) : r ? (
                  <span className="status-todo">Best so far {r.best}/{r.total} — keep going</span>
                ) : (
                  <span className="status-todo">{a.questionCount} questions · not attempted yet</span>
                )}
              </p>
              <p className="assessment-actions">
                <Link className="btn secondary" href={`/academy/assessment/${a.id}`}>
                  {r ? 'Retake assessment' : 'Take assessment'}
                </Link>
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** Small line for the Academy dashboard: how many lesson quizzes passed. */
export function QuizProgressLine({ totalLessons }: { totalLessons: number }) {
  const [passed, setPassed] = useState<number | null>(null);

  useEffect(() => {
    const refresh = () =>
      setPassed(Object.values(getQuizResults()).filter((r) => r.passed).length);
    refresh();
    window.addEventListener(LEARNING_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(LEARNING_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  if (passed === null || passed === 0) return null;
  return (
    <p className="muted small">
      Lesson quizzes passed: {passed} of {totalLessons}.
    </p>
  );
}
