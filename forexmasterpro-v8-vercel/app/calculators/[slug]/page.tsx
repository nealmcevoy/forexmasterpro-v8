import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calculator } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';
import { CALCULATORS, getCalculator } from '@/lib/calculators';
import { CALCULATOR_COMPONENTS } from '@/components/calculators';
import { CALCULATOR_ICONS } from '@/components/calculators/icons';

export function generateStaticParams() {
  return CALCULATORS.map((calc) => ({ slug: calc.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const calc = getCalculator(params.slug);
  if (!calc) return {};
  return {
    title: `${calc.title} — ForexMasterProFX`,
    description: calc.blurb,
  };
}

export default function CalculatorPage({ params }: { params: { slug: string } }) {
  const calc = getCalculator(params.slug);
  const Tool = CALCULATOR_COMPONENTS[params.slug];
  if (!calc || !Tool) notFound();

  const related = calc.related
    .map((slug) => getCalculator(slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <>
      <p className="small" style={{ marginTop: 0 }}>
        <Link href="/calculators">
          <ArrowLeft size={14} aria-hidden="true" style={{ verticalAlign: '-2px' }} /> All
          calculators
        </Link>
      </p>

      <SectionHeader
        icon={CALCULATOR_ICONS[calc.slug] ?? Calculator}
        eyebrow="Free calculator"
        title={calc.title}
        sub={calc.blurb}
      />

      <Tool />

      {related.length > 0 ? (
        <>
          <h2>Related calculators</h2>
          <div className="calc-grid">
            {related.map((rel) => {
              const Icon = CALCULATOR_ICONS[rel.slug] ?? Calculator;
              return (
                <Link
                  key={rel.slug}
                  href={`/calculators/${rel.slug}`}
                  className="card calc-card"
                >
                  <span className="card-icon" aria-hidden="true">
                    <Icon size={24} strokeWidth={2} />
                  </span>
                  <h3>{rel.title}</h3>
                  <p>{rel.blurb}</p>
                </Link>
              );
            })}
          </div>
        </>
      ) : null}

      <CommunityInvite
        line={`Want help making sense of your ${calc.title.replace(' Calculator', '').toLowerCase()} numbers?`}
      />

      <NextStep
        title={calc.nextStep.title}
        text={calc.nextStep.text}
        href={calc.nextStep.href}
        cta={calc.nextStep.cta}
      />
    </>
  );
}
