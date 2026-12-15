'use client';
import Link from 'next/link';
import { useState } from 'react';
import { CheckCircle2, ChevronDown, Circle, Clock, PlayCircle } from 'lucide-react';
import type { Catalog } from '@/lib/academy';
import { ProgressBar, useAcademyProgress } from './progress';

export function DifficultyBadge({ level }: { level: string }) {
  return <span className={`difficulty difficulty-${level.toLowerCase()}`}>{level}</span>;
}

export function ProgressDashboard({ catalog }: { catalog: Catalog }) {
  const { progress, ready } = useAcademyProgress();
  const doneCount = ready ? catalog.lessons.filter((l) => progress.completed.includes(l.slug)).length : 0;
  const pct = catalog.total ? (doneCount / catalog.total) * 100 : 0;

  const lastLesson = ready && progress.last
    ? catalog.lessons.find((l) => l.slug === progress.last)
    : undefined;
  const firstIncomplete = catalog.lessons.find((l) => !progress.completed.includes(l.slug));
  const continueLesson = lastLesson && !progress.completed.includes(lastLesson.slug) ? lastLesson : firstIncomplete;

  return (
    <section className="card academy-dashboard" aria-label="Your Academy progress">
      <div className="academy-dashboard-main">
        <h2>{doneCount === 0 ? 'Your learning journey' : doneCount === catalog.total ? 'Academy complete — well done' : 'Keep going'}</h2>
        <p className="muted">
          {doneCount} of {catalog.total} lessons complete ({Math.round(pct)}%).
          Progress is saved on this device.
        </p>
        <ProgressBar value={pct} label="Overall Academy progress" />
        {continueLesson ? (
          <p style={{ marginTop: 16 }}>
            <Link className="btn" href={`/academy/${continueLesson.slug}`}>
              <PlayCircle size={18} aria-hidden="true" style={{ verticalAlign: -3, marginRight: 6 }} />
              {doneCount === 0 ? 'Start learning' : 'Continue learning'} — Lesson {continueLesson.number}: {continueLesson.title}
            </Link>
          </p>
        ) : (
          <p style={{ marginTop: 16 }}>
            <Link className="btn" href="/journal">Put it into practice in your free journal</Link>
          </p>
        )}
      </div>
      <div className="academy-stage-bars">
        {catalog.stages.map((stage) => {
          const done = ready ? stage.lessons.filter((l) => progress.completed.includes(l.slug)).length : 0;
          const spct = stage.lessons.length ? (done / stage.lessons.length) * 100 : 0;
          return (
            <div key={stage.stage} className="academy-stage-bar">
              <div className="academy-stage-bar-head">
                <span><strong>Stage {stage.stage}</strong> — {stage.title}</span>
                <span className="muted small">{done}/{stage.lessons.length}</span>
              </div>
              <ProgressBar value={spct} label={`Stage ${stage.stage} progress`} />
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function StageSections({ catalog }: { catalog: Catalog }) {
  const { progress, ready } = useAcademyProgress();
  const [open, setOpen] = useState<number[]>([1]);

  const toggle = (stage: number) =>
    setOpen((o) => (o.includes(stage) ? o.filter((s) => s !== stage) : [...o, stage]));

  return (
    <div>
      {catalog.stages.map((stage) => {
        const done = ready ? stage.lessons.filter((l) => progress.completed.includes(l.slug)).length : 0;
        const isOpen = open.includes(stage.stage);
        return (
          <section key={stage.stage} className="card academy-stage" aria-label={`Stage ${stage.stage}: ${stage.title}`}>
            <button
              type="button"
              className="academy-stage-toggle"
              aria-expanded={isOpen}
              onClick={() => toggle(stage.stage)}
            >
              <span className="academy-stage-num" aria-hidden="true">{stage.stage}</span>
              <span className="academy-stage-head">
                <span className="academy-stage-title">Stage {stage.stage} — {stage.title}</span>
                <span className="muted small">
                  {stage.tagline} · {stage.lessons.length} lessons · about {stage.minutes} minutes
                  {ready && done > 0 ? ` · ${done} complete` : ''}
                </span>
              </span>
              <ChevronDown size={22} aria-hidden="true" className={isOpen ? 'chev-open' : 'chev'} />
            </button>
            {isOpen && (
              <>
                <p className="muted">{stage.description}</p>
                <div className="lesson-card-list">
                  {stage.lessons.map((lesson) => {
                    const complete = ready && progress.completed.includes(lesson.slug);
                    return (
                      <Link key={lesson.slug} href={`/academy/${lesson.slug}`} className={`lesson-card${complete ? ' is-complete' : ''}`}>
                        <span className="lesson-card-check" aria-hidden="true">
                          {complete ? <CheckCircle2 size={22} /> : <Circle size={22} />}
                        </span>
                        <span className="lesson-card-main">
                          <span className="lesson-card-title">Lesson {lesson.number}: {lesson.title}</span>
                          <span className="muted small">{lesson.summary}</span>
                        </span>
                        <span className="lesson-card-meta">
                          <DifficultyBadge level={lesson.difficulty} />
                          <span className="muted small"><Clock size={13} aria-hidden="true" style={{ verticalAlign: -2 }} /> {lesson.minutes} min</span>
                          {complete && <span className="sr-only">Completed</span>}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </>
            )}
          </section>
        );
      })}
    </div>
  );
}
