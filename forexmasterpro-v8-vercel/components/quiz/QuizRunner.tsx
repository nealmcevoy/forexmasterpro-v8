'use client';
// Generic quiz runner (Phase 2): instant feedback per question with an
// explanation, score summary, retry. Used for lesson quizzes and assessments.
import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import type { QuizQuestion } from '@/lib/academy/quiz-types';
import { trackEvent } from '@/lib/analytics';
import {
  PASS_MARK,
  getAssessmentResults,
  getQuizResults,
  recordAssessmentResult,
  recordQuizResult,
  type QuizResult,
} from '@/lib/learning-store';

type Props = {
  questions: QuizQuestion[];
  /** Lesson slug (kind 'quiz') or assessment id (kind 'assessment'). */
  id: string;
  kind: 'quiz' | 'assessment';
  heading?: string;
  intro?: string;
};

export default function QuizRunner({ questions, id, kind, heading, intro }: Props) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [best, setBest] = useState<QuizResult | null>(null);
  const [recorded, setRecorded] = useState(false);

  useEffect(() => {
    const results = kind === 'quiz' ? getQuizResults() : getAssessmentResults();
    setBest(results[id] ?? null);
  }, [id, kind]);

  const answered = answers.filter((a) => a !== null).length;
  const score = useMemo(
    () => answers.reduce<number>((s, a, i) => s + (a === questions[i].answer ? 1 : 0), 0),
    [answers, questions],
  );
  const finished = answered === questions.length && questions.length > 0;
  const pct = questions.length ? Math.round((score / questions.length) * 100) : 0;
  const passed = questions.length > 0 && score / questions.length >= PASS_MARK;

  useEffect(() => {
    if (finished && !recorded) {
      const result =
        kind === 'quiz'
          ? recordQuizResult(id, score, questions.length)
          : recordAssessmentResult(id, score, questions.length);
      setBest(result);
      setRecorded(true);
      if (passed) {
        trackEvent('quiz_pass', { quiz: id, kind, score, total: questions.length });
      }
    }
  }, [finished, recorded, id, kind, score, questions.length, passed]);

  const choose = (qi: number, oi: number) => {
    if (answers[qi] !== null) return; // locked once answered
    setAnswers((prev) => prev.map((a, i) => (i === qi ? oi : a)));
  };

  const retry = () => {
    setAnswers(questions.map(() => null));
    setRecorded(false);
  };

  return (
    <section className="card quiz-card" aria-label={heading ?? 'Quiz'}>
      <h2>
        <HelpCircle size={20} aria-hidden="true" style={{ verticalAlign: -3, marginRight: 6 }} />
        {heading ?? 'Check your understanding'}
      </h2>
      {intro && <p className="muted">{intro}</p>}
      <p className="muted small">
        {questions.length} questions · pass mark {Math.round(PASS_MARK * 100)}%
        {best
          ? ` · your best score so far: ${best.best}/${best.total}${best.passed ? ' (passed)' : ''}`
          : ' · your score is saved on this device'}
      </p>

      {questions.map((q, qi) => {
        const chosen = answers[qi];
        return (
          <fieldset key={qi} className="quiz-question">
            <legend>
              <span className="quiz-q-num">Q{qi + 1}.</span> {q.question}
            </legend>
            <div className="quiz-options">
              {q.options.map((option, oi) => {
                const isChosen = chosen === oi;
                const isCorrect = q.answer === oi;
                const state =
                  chosen === null ? '' : isCorrect ? ' is-correct' : isChosen ? ' is-wrong' : ' is-dim';
                return (
                  <button
                    key={oi}
                    type="button"
                    className={`quiz-option${state}`}
                    aria-pressed={isChosen}
                    disabled={chosen !== null}
                    onClick={() => choose(qi, oi)}
                  >
                    <span className="quiz-option-letter" aria-hidden="true">
                      {String.fromCharCode(65 + oi)}
                    </span>
                    <span>{option}</span>
                    {chosen !== null && isCorrect && (
                      <CheckCircle2 size={18} aria-label="Correct answer" />
                    )}
                    {chosen !== null && isChosen && !isCorrect && (
                      <XCircle size={18} aria-label="Your answer — incorrect" />
                    )}
                  </button>
                );
              })}
            </div>
            {chosen !== null && (
              <p className={`quiz-explanation${chosen === q.answer ? ' is-correct' : ' is-wrong'}`} role="status">
                <strong>{chosen === q.answer ? 'Correct. ' : 'Not quite. '}</strong>
                {q.explanation}
              </p>
            )}
          </fieldset>
        );
      })}

      {finished ? (
        <div className={`quiz-result${passed ? ' is-pass' : ' is-fail'}`} role="status">
          <p>
            <strong>
              You scored {score} out of {questions.length} ({pct}%) —{' '}
              {passed ? 'passed. Well done.' : `below the ${Math.round(PASS_MARK * 100)}% pass mark.`}
            </strong>
          </p>
          <p className="muted small">
            {passed
              ? 'Your best score is saved on this device. Retake it any time to keep it fresh.'
              : 'No harm done — re-read the explanations above, revisit the lesson if you need to, and try again.'}
          </p>
          <button type="button" className="btn secondary" onClick={retry}>
            <RotateCcw size={16} aria-hidden="true" style={{ verticalAlign: -2, marginRight: 6 }} />
            Retake quiz
          </button>
        </div>
      ) : (
        <p className="muted small" aria-live="polite">
          {answered} of {questions.length} answered.
        </p>
      )}
    </section>
  );
}
