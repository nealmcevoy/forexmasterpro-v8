import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/**
 * "Recommended next step" block that closes every major page, so a
 * visitor is never left wondering what to do next.
 */
export default function NextStep({
  title,
  text,
  href,
  cta,
}: {
  title: string;
  text: string;
  href: string;
  cta: string;
}) {
  return (
    <section className="next-step">
      <p className="next-step-eyebrow">Your next step</p>
      <h2>{title}</h2>
      <p>{text}</p>
      <p>
        <Link className="btn" href={href}>
          {cta} <ArrowRight size={16} aria-hidden="true" style={{ verticalAlign: '-3px' }} />
        </Link>
      </p>
    </section>
  );
}
