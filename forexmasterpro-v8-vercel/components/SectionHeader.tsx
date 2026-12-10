import type { LucideIcon } from 'lucide-react';

/**
 * Branded page header: gold icon tile on navy, eyebrow, heading and optional
 * supporting line. The heading text is passed through unchanged — visual only.
 */
export default function SectionHeader({ icon: Icon, eyebrow, title, sub }: {
  icon: LucideIcon;
  eyebrow?: string;
  title: string;
  sub?: string;
}) {
  return (
    <header className="section-head">
      <span className="section-icon" aria-hidden="true"><Icon size={26} strokeWidth={2} /></span>
      <span className="section-head-text">
        {eyebrow ? <span className="section-eyebrow">{eyebrow}</span> : null}
        <h1>{title}</h1>
        {sub ? <p>{sub}</p> : null}
      </span>
    </header>
  );
}
