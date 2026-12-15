import type { Metadata } from 'next';
import DashboardClient from '@/components/dashboard/DashboardClient';
import { ALL_LESSONS, STAGES, TOTAL_LESSONS } from '@/lib/academy';
import { PROGRAMME_DAYS } from '@/lib/programme';
import { REPLAY_EXERCISES } from '@/lib/replay-exercises';

export const metadata: Metadata = {
  title: 'Your Dashboard | ForexMasterProFX',
  description:
    'Your personal ForexMasterProFX dashboard: Academy lessons, quizzes and assessments, your Start Here roadmap, the 30-Day Programme, replay practice, achievements, bookmarks and journal — all in one place.',
  robots: { index: false },
};

export default function DashboardPage() {
  // Lightweight catalogue data only (no lesson bodies) is passed to the
  // client component, matching the pattern used across the site.
  const lessons = ALL_LESSONS.map((ref) => ({
    slug: ref.lesson.slug,
    title: ref.lesson.title,
    number: ref.number,
    stage: ref.stage.stage,
    stageTitle: ref.stage.title,
  }));
  const stageSlugs = STAGES.map((stage) => stage.lessons.map((l) => l.slug));
  const replayExercises = REPLAY_EXERCISES.map((e) => ({
    slug: e.slug,
    title: e.title,
    number: e.number,
  }));
  const programmeDays = PROGRAMME_DAYS.map((d) => ({ day: d.day, title: d.title }));

  return (
    <DashboardClient
      lessons={lessons}
      stageSlugs={stageSlugs}
      totalLessons={TOTAL_LESSONS}
      replayExercises={replayExercises}
      programmeDays={programmeDays}
    />
  );
}
