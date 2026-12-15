import type { Lesson, Stage } from './types';
import { STAGE_1 } from './stage1';
import { STAGE_2 } from './stage2';
import { STAGE_3 } from './stage3';
import { STAGE_4 } from './stage4';

export type { Lesson, Stage, Difficulty } from './types';

export const STAGES: Stage[] = [STAGE_1, STAGE_2, STAGE_3, STAGE_4];

export type LessonRef = {
  lesson: Lesson;
  stage: Stage;
  /** 1-based position across the whole Academy. */
  number: number;
};

export const ALL_LESSONS: LessonRef[] = STAGES.flatMap((stage) =>
  stage.lessons.map((lesson) => ({ lesson, stage, number: 0 })),
);
ALL_LESSONS.forEach((ref, i) => {
  ref.number = i + 1;
});

export const TOTAL_LESSONS = ALL_LESSONS.length;
export const TOTAL_MINUTES = ALL_LESSONS.reduce((s, r) => s + r.lesson.minutes, 0);
export const TOTAL_HOURS = Math.round((TOTAL_MINUTES / 60) * 10) / 10;

export function getLesson(slug: string): LessonRef | undefined {
  return ALL_LESSONS.find((r) => r.lesson.slug === slug);
}

export function neighbours(slug: string): { prev?: LessonRef; next?: LessonRef } {
  const i = ALL_LESSONS.findIndex((r) => r.lesson.slug === slug);
  if (i === -1) return {};
  return {
    prev: i > 0 ? ALL_LESSONS[i - 1] : undefined,
    next: i < ALL_LESSONS.length - 1 ? ALL_LESSONS[i + 1] : undefined,
  };
}

export function stageMinutes(stage: Stage): number {
  return stage.lessons.reduce((s, l) => s + l.minutes, 0);
}

/** Lightweight catalogue (no lesson bodies) passed to client components,
 *  so the full lesson text is not bundled into browser JavaScript. */
export type CatalogLesson = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  difficulty: string;
  number: number;
};
export type CatalogStage = {
  stage: number;
  title: string;
  tagline: string;
  description: string;
  minutes: number;
  lessons: CatalogLesson[];
};
export type Catalog = {
  stages: CatalogStage[];
  lessons: CatalogLesson[];
  total: number;
};

export function catalog(): Catalog {
  const numberBySlug = new Map(ALL_LESSONS.map((r) => [r.lesson.slug, r.number]));
  const stages = STAGES.map((stage) => ({
    stage: stage.stage,
    title: stage.title,
    tagline: stage.tagline,
    description: stage.description,
    minutes: stageMinutes(stage),
    lessons: stage.lessons.map((l) => ({
      slug: l.slug,
      title: l.title,
      summary: l.summary,
      minutes: l.minutes,
      difficulty: l.difficulty,
      number: numberBySlug.get(l.slug) ?? 0,
    })),
  }));
  return { stages, lessons: stages.flatMap((s) => s.lessons), total: TOTAL_LESSONS };
}
