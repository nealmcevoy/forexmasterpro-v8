'use client';
import { useEffect, useState } from 'react';
import { GraduationCap, BookOpen, Shield, Crosshair, TrendingUp } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { LESSONS } from '@/lib/data';

const STAGE_ICONS = [BookOpen, Shield, Crosshair, TrendingUp];

export default function Academy() {
  const [done, setDone] = useState<number[]>([]);
  useEffect(() => { try { setDone(JSON.parse(localStorage.getItem('fmp-lessons') || '[]')); } catch {} }, []);
  const toggle = (n: number) => { const d = done.includes(n) ? done.filter(x => x !== n) : [...done, n]; setDone(d); localStorage.setItem('fmp-lessons', JSON.stringify(d)); };
  return (<>
    <SectionHeader icon={GraduationCap} eyebrow="Free, forever" title="Academy" sub="20 lessons in 4 stages. Free, forever. Progress is saved on this device." />
    <p><strong>{done.length} of 20 lessons complete.</strong></p>
    {LESSONS.map(s => { const StageIcon = STAGE_ICONS[s.stage - 1] || BookOpen; return (
      <section key={s.stage} className="card" style={{marginBottom:16}}>
        <h2><span className="stage-icon" aria-hidden="true"><StageIcon size={22} strokeWidth={2} /></span>Stage {s.stage} — {s.title}</h2>
        {s.lessons.map(l => <div key={l.n} style={{borderTop:'1px solid #eee',padding:'12px 0'}}>
          <label><input type="checkbox" checked={done.includes(l.n)} onChange={() => toggle(l.n)} style={{width:'auto',marginRight:8}} /> <strong>Lesson {l.n}: {l.title}</strong></label>
          <p className="muted">{l.body}</p>
        </div>)}
      </section>
    ); })}
  </>);
}
