import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, Clock, PencilLine, Target } from 'lucide-react';
import { ALL_LESSONS, TOTAL_LESSONS, catalog, getLesson, neighbours } from '@/lib/academy';
import { getLessonQuiz } from '@/lib/academy/quizzes';
import { RISK_WARNING } from '@/lib/data';
import LessonBody from '@/components/academy/LessonBody';
import QuizRunner from '@/components/quiz/QuizRunner';
import { LessonSidebar, MarkCompleteButton } from '@/components/academy/LessonClient';
import { DifficultyBadge } from '@/components/academy/AcademyClient';
import BookmarkButton from '@/components/academy/BookmarkButton';
import CommunityInvite from '@/components/CommunityInvite';

export function generateStaticParams() {
  return ALL_LESSONS.map((r) => ({ slug: r.lesson.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const ref = getLesson(params.slug);
  if (!ref) return {};
  return {
    title: `${ref.lesson.title} — ForexMasterPro Academy`,
    description: ref.lesson.summary,
    alternates: { canonical: `/academy/${ref.lesson.slug}` },
    openGraph: {
      title: `${ref.lesson.title} — ForexMasterPro Academy`,
      description: ref.lesson.summary,
      type: 'article',
    },
  };
}

export default function LessonPage({ params }: { params: { slug: string } }) {
  const ref = getLesson(params.slug);
  if (!ref) notFound();
  const { lesson, stage, number } = ref;
  const { prev, next } = neighbours(lesson.slug);
  const related = lesson.related
    .map((slug) => getLesson(slug))
    .filter((r) => r !== undefined && r.lesson.slug !== lesson.slug)
    .map((r) => r as NonNullable<typeof r>);

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: lesson.title,
    description: lesson.summary,
    learningResourceType: 'Lesson',
    educationalLevel: lesson.difficulty,
    isAccessibleForFree: true,
    inLanguage: 'en-GB',
    provider: { '@type': 'Organization', name: 'ForexMasterProFX' },
  };

  return (
    <div className="lesson-layout">
      <LessonSidebar catalog={catalog()} currentSlug={lesson.slug} />
      <article className="lesson-main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <nav aria-label="Breadcrumb" className="breadcrumbs">
          <Link href="/academy">Academy</Link>
          <span aria-hidden="true"> › </span>
          <span>Stage {stage.stage} — {stage.title}</span>
          <span aria-hidden="true"> › </span>
          <span aria-current="page">Lesson {number}</span>
        </nav>

        <p className="section-eyebrow lesson-eyebrow">Lesson {number} of {TOTAL_LESSONS} · Stage {stage.stage}</p>
        <h1 className="lesson-title">{lesson.title}</h1>
        <p className="lesson-meta">
          <DifficultyBadge level={lesson.difficulty} />
          <span className="muted"><Clock size={14} aria-hidden="true" style={{ verticalAlign: -2 }} /> About {lesson.minutes} minutes</span>
          <BookmarkButton slug={lesson.slug} />
        </p>
        <p className="lesson-summary">{lesson.summary}</p>

        <section className="card lesson-objectives" aria-label="Learning objectives">
          <h2><Target size={18} aria-hidden="true" style={{ verticalAlign: -3, marginRight: 6 }} />What you will learn</h2>
          <ul>
            {lesson.objectives.map((o, i) => <li key={i}>{o}</li>)}
          </ul>
        </section>

        {lesson.sections.map((section, i) => (
          <section key={i} className="lesson-section">
            <h2>{section.heading}</h2>
            <LessonBody body={section.body} />
          </section>
        ))}

        <section className="card lesson-mistakes" aria-label="Common mistakes">
          <h2><AlertTriangle size={18} aria-hidden="true" style={{ verticalAlign: -3, marginRight: 6 }} />Common mistakes</h2>
          <ul>
            {lesson.commonMistakes.map((m, i) => <li key={i}>{m}</li>)}
          </ul>
        </section>

        <section className="card lesson-exercise" aria-label="Practical exercise">
          <h2><PencilLine size={18} aria-hidden="true" style={{ verticalAlign: -3, marginRight: 6 }} />Try it yourself</h2>
          <LessonBody body={lesson.exercise} />
        </section>

        <section className="card lesson-takeaways" aria-label="Key takeaways">
          <h2><CheckCircle2 size={18} aria-hidden="true" style={{ verticalAlign: -3, marginRight: 6 }} />Key takeaways</h2>
          <ul>
            {lesson.keyTakeaways.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </section>

        {getLessonQuiz(lesson.slug) && (
          <QuizRunner
            questions={getLessonQuiz(lesson.slug) as NonNullable<ReturnType<typeof getLessonQuiz>>}
            id={lesson.slug}
            kind="quiz"
            heading="Check your understanding"
            intro="A few quick questions on this lesson. You get feedback on every answer — retake it any time."
          />
        )}

        {lesson.slug === 'the-sydney-breakout-strategy' && (
          <section className="card lesson-exercise" aria-label="Guided replay practice">
            <h2>Practise it step by step</h2>
            <p>
              Reading the rules is one thing; spotting them on a chart is another. Work
              through the guided replay exercises — marking the range, finding the
              confirmation candle, placing the stop and target, and recognising no-trade
              days — then practise for real with TradingView Bar Replay.
            </p>
            <p>
              <Link className="btn" href="/replay">Open the guided replay exercises</Link>
            </p>
          </section>
        )}

        {lesson.slug === 'your-plan-and-the-30-day-demo-challenge' && (
          <section className="card lesson-exercise" aria-label="30-Day Programme">
            <h2>Your next 30 days, mapped out</h2>
            <p>
              The interactive 30-Day Trader Development Programme turns this lesson into a
              day-by-day plan: learn, set up, practise on demo, journal, review. Tick off
              each day and keep a short reflection as you go.
            </p>
            <p>
              <Link className="btn" href="/programme">Start the 30-Day Programme</Link>
            </p>
          </section>
        )}

        <div className="lesson-complete-row">
          <MarkCompleteButton slug={lesson.slug} />
          <Link href="/academy" className="btn secondary">Return to Academy</Link>
        </div>

        <nav className="lesson-pager" aria-label="Previous and next lessons">
          {prev ? (
            <Link href={`/academy/${prev.lesson.slug}`} className="lesson-pager-link">
              <ArrowLeft size={16} aria-hidden="true" /> Previous: Lesson {prev.number} — {prev.lesson.title}
            </Link>
          ) : <span />}
          {next ? (
            <Link href={`/academy/${next.lesson.slug}`} className="lesson-pager-link lesson-pager-next">
              Next: Lesson {next.number} — {next.lesson.title} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : (
            <Link href="/journal" className="lesson-pager-link lesson-pager-next">
              Finish: open your free trading journal <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </nav>

        {related.length > 0 && (
          <section aria-label="Related lessons" style={{ marginTop: 24 }}>
            <h2>Related lessons</h2>
            <ul className="related-list">
              {related.map((r) => (
                <li key={r.lesson.slug}>
                  <Link href={`/academy/${r.lesson.slug}`}>Lesson {r.number}: {r.lesson.title}</Link>
                  <span className="muted small"> — {r.lesson.summary}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <CommunityInvite line="Still have questions about this lesson?" />

        <p className="warn">{RISK_WARNING}</p>
      </article>
    </div>
  );
}
