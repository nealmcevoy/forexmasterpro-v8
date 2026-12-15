// Renders the markdown-lite lesson body format (see lib/academy/types.ts).
import Link from 'next/link';
import type { ReactNode } from 'react';
import { DIAGRAMS } from './diagrams';

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const re = /\[\[link:([^|\]]+)\|([^\]]+)\]\]|\*\*([^*]+)\*\*|\*([^*]+)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) {
      parts.push(<Link key={`${keyPrefix}-${i++}`} href={m[1]}>{m[2]}</Link>);
    } else if (m[3]) {
      parts.push(<strong key={`${keyPrefix}-${i++}`}>{m[3]}</strong>);
    } else if (m[4]) {
      parts.push(<em key={`${keyPrefix}-${i++}`}>{m[4]}</em>);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export default function LessonBody({ body }: { body: string }) {
  const blocks = body.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="lesson-body">
      {blocks.map((block, bi) => {
        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);

        const diagram = block.match(/^\[\[diagram:([a-z0-9-]+)\]\]$/);
        if (diagram) {
          const entry = DIAGRAMS[diagram[1]];
          if (!entry) return null;
          const Diagram = entry.component;
          return (
            <figure key={bi} className="diagram">
              <Diagram />
              <figcaption>{entry.caption} Illustrative example — not live market data.</figcaption>
            </figure>
          );
        }

        if (lines.every((l) => l.startsWith('- '))) {
          return (
            <ul key={bi}>
              {lines.map((l, li) => <li key={li}>{renderInline(l.slice(2), `${bi}-${li}`)}</li>)}
            </ul>
          );
        }
        if (lines.every((l) => /^\d+\.\s/.test(l))) {
          return (
            <ol key={bi}>
              {lines.map((l, li) => <li key={li}>{renderInline(l.replace(/^\d+\.\s/, ''), `${bi}-${li}`)}</li>)}
            </ol>
          );
        }
        if (lines.every((l) => l.startsWith('> '))) {
          return (
            <div key={bi} className="lesson-callout">
              {lines.map((l, li) => <p key={li}>{renderInline(l.slice(2), `${bi}-${li}`)}</p>)}
            </div>
          );
        }
        if (lines.every((l) => l.startsWith('|'))) {
          const rows = lines
            .map((l) => l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()))
            .filter((r) => !r.every((c) => /^:?-{2,}:?$/.test(c)));
          const [head, ...rest] = rows;
          return (
            <div key={bi} className="lesson-table-wrap">
              <table className="lesson-table">
                <thead>
                  <tr>{head.map((c, ci) => <th key={ci}>{renderInline(c, `${bi}-h${ci}`)}</th>)}</tr>
                </thead>
                <tbody>
                  {rest.map((r, ri) => (
                    <tr key={ri}>{r.map((c, ci) => <td key={ci}>{renderInline(c, `${bi}-${ri}-${ci}`)}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return <p key={bi}>{renderInline(lines.join(' '), `${bi}`)}</p>;
      })}
    </div>
  );
}
