import type { Metadata } from 'next';
import { Award } from 'lucide-react';
import { ALL_LESSONS, STAGES, TOTAL_LESSONS } from '@/lib/academy';
import { RISK_WARNING } from '@/lib/data';
import CertificateClient from '@/components/certificate/CertificateClient';

export const metadata: Metadata = {
  title: 'Academy Certificate of Completion — ForexMasterProFX',
  description:
    'Complete all 44 ForexMasterProFX Academy lessons and pass the final assessment to earn your printable Certificate of Completion. Educational completion only — not a regulated qualification.',
  alternates: { canonical: '/certificate' },
};

export default function CertificatePage() {
  return (
    <>
      <section className="hero cert-no-print">
        <p className="section-eyebrow">ForexMasterProFX Academy</p>
        <h1>
          <Award size={34} aria-hidden="true" style={{ verticalAlign: -4, marginRight: 8 }} />
          Your Certificate of Completion
        </h1>
        <p>
          Finish all {TOTAL_LESSONS} lessons and pass the final assessment, and this page
          becomes your printable certificate — a small, honest marker of the work you put
          in. It is an educational completion certificate, not a qualification.
        </p>
      </section>

      <CertificateClient
        stages={STAGES.map((s) => ({ stage: s.stage, title: s.title, lessons: s.lessons.length }))}
        lessonSlugs={ALL_LESSONS.map((r) => r.lesson.slug)}
        totalLessons={TOTAL_LESSONS}
      />

      <p className="warn cert-no-print">{RISK_WARNING}</p>
    </>
  );
}
