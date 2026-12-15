'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CheckCircle2, ChevronDown, Circle, ListTree } from 'lucide-react';
import type { Catalog } from '@/lib/academy';
import { trackEvent } from '@/lib/analytics';
import { ProgressBar, useAcademyProgress } from './progress';

export function LessonSidebar({ catalog, currentSlug }: { catalog: Catalog; currentSlug: string }) {
  const { progress, ready } = useAcademyProgress();
  const [open, setOpen] = useState(false);
  const doneCount = ready ? catalog.lessons.filter((l) => progress.completed.includes(l.slug)).length : 0;

  return (
    <aside className="lesson-sidebar" aria-label="Course navigation">
      <button
        type="button"
        className="lesson-sidebar-toggle"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <ListTree size={18} aria-hidden="true" /> Course contents
        <span className="muted small">{doneCount}/{catalog.total} complete</span>
        <ChevronDown size={18} aria-hidden="true" className={open ? 'chev-open' : 'chev'} />
      </button>
      <div className={`lesson-sidebar-body${open ? ' is-open' : ''}`}>
        <ProgressBar
          value={catalog.total ? (doneCount / catalog.total) * 100 : 0}
          label="Overall Academy progress"
        />
        {catalog.stages.map((stage) => (
          <div key={stage.stage} className="sidebar-stage">
            <p className="sidebar-stage-title">Stage {stage.stage} — {stage.title}</p>
            <ul>
              {stage.lessons.map((lesson) => {
                const complete = ready && progress.completed.includes(lesson.slug);
                const current = lesson.slug === currentSlug;
                return (
                  <li key={lesson.slug}>
                    <Link
                      href={`/academy/${lesson.slug}`}
                      className={`sidebar-lesson${current ? ' is-current' : ''}${complete ? ' is-complete' : ''}`}
                      aria-current={current ? 'page' : undefined}
                    >
                      <span aria-hidden="true">
                        {complete ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                      </span>
                      <span>{lesson.number}. {lesson.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <p><Link href="/academy">← Return to Academy</Link></p>
      </div>
    </aside>
  );
}

export function MarkCompleteButton({ slug }: { slug: string }) {
  const { progress, ready, toggleComplete, recordVisit } = useAcademyProgress();
  useEffect(() => { recordVisit(slug); }, [slug, recordVisit]);
  const complete = ready && progress.completed.includes(slug);
  return (
    <button
      type="button"
      className={complete ? 'btn secondary' : 'btn'}
      aria-pressed={complete}
      onClick={() => {
        if (!complete) trackEvent('lesson_complete', { lesson: slug });
        toggleComplete(slug);
      }}
    >
      {complete ? '✓ Completed — tap to undo' : 'Mark lesson as complete'}
    </button>
  );
}
