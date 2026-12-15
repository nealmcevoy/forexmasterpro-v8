// End-of-lesson quizzes (Phase 2) — merged from per-stage content files.
import type { LessonQuizMap, QuizQuestion } from './quiz-types';
import { STAGE_1_QUIZZES } from './quizzes-stage1';
import { STAGE_2_QUIZZES } from './quizzes-stage2';
import { STAGE_3_QUIZZES } from './quizzes-stage3';
import { STAGE_4_QUIZZES } from './quizzes-stage4';

export const LESSON_QUIZZES: LessonQuizMap = {
  ...STAGE_1_QUIZZES,
  ...STAGE_2_QUIZZES,
  ...STAGE_3_QUIZZES,
  ...STAGE_4_QUIZZES,
};

export function getLessonQuiz(slug: string): QuizQuestion[] | undefined {
  return LESSON_QUIZZES[slug];
}
