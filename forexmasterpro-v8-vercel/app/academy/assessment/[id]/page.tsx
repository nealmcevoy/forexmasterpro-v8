import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { ASSESSMENTS } from '@/lib/academy/assessments';
import { RISK_WARNING } from '@/lib/data';
import QuizRunner from '@/components/quiz/QuizRunner';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';

export function generateStaticParams() {
  return ASSESSMENTS.map((a) => ({ id: a.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const assessment = ASSESSMENTS.find((a) => a.id === params.id);
  if (!assessment) return {};
  return {
    title: `${assessment.title} — ForexMasterPro Academy`,
    description: assessment.description,
    alternates: { canonical: `/academy/assessment/${assessment.id}` },
  };
}

export default function AssessmentPage({ params }: { params: { id: string } }) {
  const assessment = ASSESSMENTS.find((a) => a.id === params.id);
  if (!assessment) notFound();

  return (
    <>
      <nav aria-label="Breadcrumb" className="breadcrumbs">
        <Link href="/academy">Academy</Link>
        <span aria-hidden="true"> › </span>
        <span aria-current="page">{assessment.title}</span>
      </nav>

      <p className="section-eyebrow lesson-eyebrow">Academy assessment</p>
      <h1 className="lesson-title">{assessment.title}</h1>
      <p className="lesson-summary">{assessment.description}</p>
      <p className="muted">
        {assessment.questions.length} questions, instant feedback on every answer, 70% to
        pass. Retake it as often as you like — your best score is saved on this device.
        This is a learning check, not an exam and not a qualification.
      </p>

      <QuizRunner
        questions={assessment.questions}
        id={assessment.id}
        kind="assessment"
        heading={assessment.title}
      />

      <p>
        <Link href="/academy" className="lesson-pager-link">
          <ArrowLeft size={16} aria-hidden="true" /> Back to the Academy
        </Link>
      </p>

      <CommunityInvite line="Stuck on a question, or want to talk through a concept?" />

      <NextStep
        title="Put the learning into practice"
        text="Knowledge sticks when you use it. Work through the guided replay exercises, then follow the 30-Day Trader Development Programme on demo."
        href="/programme"
        cta="Start the 30-Day Programme"
      />

      <p className="warn">{RISK_WARNING}</p>
    </>
  );
}
