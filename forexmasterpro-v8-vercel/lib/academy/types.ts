// ForexMasterProFX Academy — content model (Stage 1 upgrade).
// Lesson bodies use a small markdown-lite format rendered by
// components/academy/LessonBody.tsx:
//   - blank line separates paragraphs
//   - lines starting "- " form a bullet list, "1. " a numbered list
//   - lines starting "> " form a highlighted callout box
//   - lines starting "|" form a table (first row is the header)
//   - **bold** and *italic* inline
//   - [[diagram:<id>]] on its own line embeds a diagram component
//   - [[link:/some/path|Link text]] inline internal link

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type LessonSection = {
  heading: string;
  body: string;
};

export type Lesson = {
  slug: string;
  title: string;
  /** One-sentence summary shown on lesson cards and used in meta description. */
  summary: string;
  minutes: number;
  difficulty: Difficulty;
  objectives: string[];
  sections: LessonSection[];
  commonMistakes: string[];
  exercise: string;
  keyTakeaways: string[];
  /** Slugs of related lessons for internal linking. */
  related: string[];
};

export type Stage = {
  stage: number;
  title: string;
  tagline: string;
  description: string;
  lessons: Lesson[];
};
