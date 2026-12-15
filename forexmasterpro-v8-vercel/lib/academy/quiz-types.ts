// ForexMasterProFX Academy — quiz and assessment content model (Phase 2).
// Questions are multiple choice with instant-feedback explanations.
// `answer` is the index of the correct option in `options`.

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: number;
  /** Why the correct answer is right (shown after answering). */
  explanation: string;
};

/** Lesson quizzes keyed by lesson slug. */
export type LessonQuizMap = Record<string, QuizQuestion[]>;

export type Assessment = {
  /** 'stage-1' | 'stage-2' | 'stage-3' | 'stage-4' | 'final' */
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
};
