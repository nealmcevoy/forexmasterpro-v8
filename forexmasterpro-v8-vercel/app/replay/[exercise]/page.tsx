import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, Play } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import CommunityInvite from '@/components/CommunityInvite';
import ExerciseClient from '@/components/replay/ExerciseClient';
import { REPLAY_EXERCISES, exerciseNeighbours, getExercise } from '@/lib/replay-exercises';
import { RISK_WARNING } from '@/lib/data';

export function generateStaticParams() {
  return REPLAY_EXERCISES.map((e) => ({ exercise: e.slug }));
}

export function generateMetadata({ params }: { params: { exercise: string } }): Metadata {
  const exercise = getExercise(params.exercise);
  if (!exercise) return {};
  return {
    title: `Exercise ${exercise.number}: ${exercise.title} — Replay Academy | ForexMasterProFX`,
    description: `${exercise.skill}. A guided, step-by-step practice exercise for the Sydney breakout strategy, using clearly labelled illustrative charts.`,
    alternates: { canonical: `/replay/${exercise.slug}` },
    openGraph: {
      title: `Exercise ${exercise.number}: ${exercise.title} — Replay Academy`,
      description: exercise.intro,
      type: 'article',
    },
  };
}

export default function ExercisePage({ params }: { params: { exercise: string } }) {
  const exercise = getExercise(params.exercise);
  if (!exercise) notFound();
  const { prev, next } = exerciseNeighbours(exercise.slug);

  return (
    <>
      <nav aria-label="Breadcrumb" className="small muted" style={{ marginBottom: 12 }}>
        <Link href="/replay">Replay Academy</Link> {'›'} Exercise {exercise.number} of{' '}
        {REPLAY_EXERCISES.length}
      </nav>

      <SectionHeader
        icon={Play}
        eyebrow={`Guided exercise ${exercise.number} · ${exercise.skill}`}
        title={exercise.title}
      />

      <p className="small muted">
        <Clock size={14} aria-hidden="true" style={{ verticalAlign: '-2px' }} /> About{' '}
        {exercise.minutes} minutes · {exercise.steps.length} steps · Charts are illustrative
        examples, not real market data
      </p>

      <p>{exercise.intro}</p>

      <p className="small muted">
        This is step 6 of the <Link href="/start-here">Start Here roadmap</Link> — practising the
        rules before demo trading. Need the rules first? Read{' '}
        <Link href="/academy/the-sydney-breakout-strategy">the Sydney breakout strategy lesson</Link>{' '}
        or the <Link href="/strategy">strategy summary</Link>.
      </p>

      <ExerciseClient
        exercise={exercise}
        nextSlug={next?.slug}
        nextTitle={next?.title}
      />

      <nav
        aria-label="Exercise navigation"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
          marginTop: 28,
          borderTop: '1px solid #d8d2bf',
          paddingTop: 16,
        }}
      >
        {prev ? (
          <Link href={`/replay/${prev.slug}`}>
            <ArrowLeft size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} /> Exercise{' '}
            {prev.number}: {prev.title}
          </Link>
        ) : (
          <Link href="/replay">
            <ArrowLeft size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} /> All
            exercises
          </Link>
        )}
        {next ? (
          <Link href={`/replay/${next.slug}`}>
            Exercise {next.number}: {next.title}{' '}
            <ArrowRight size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} />
          </Link>
        ) : (
          <Link href="/journal">
            Keep your practice diary in the free journal{' '}
            <ArrowRight size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} />
          </Link>
        )}
      </nav>

      <CommunityInvite line="Want feedback on how you read that setup?" />

      <p className="warn">{RISK_WARNING}</p>
    </>
  );
}
