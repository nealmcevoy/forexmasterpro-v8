import { CalendarDays, BookOpen, Crosshair, Shield, TrendingUp } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';

export default function Programme() {
  const weeks = [
    ['Week 1 — Build the foundations', 'Understand the Sydney breakout, risk management, position sizing, valid vs invalid setups, create a personal trading plan, complete quizzes.'],
    ['Week 2 — Master historical execution', 'Complete historical chart exercises, practise entries and exits, study failed breakouts and losing streaks, learn sample size. Minimum 20 practice scenarios.'],
    ['Week 3 — Develop trading discipline', 'Execute in demo, complete the daily checklist, record emotional state, practise accepting losses, recognise overtrading and revenge trading.'],
    ['Week 4 — Review and improve', 'Analyse journal statistics, identify repeated mistakes, review strategy adherence, compare planned vs actual risk, develop a personal improvement plan, complete a final assessment.'],
  ];
  const weekIcons = [BookOpen, Crosshair, Shield, TrendingUp];
  return (<>
    <SectionHeader icon={CalendarDays} eyebrow="Premium" title="30-Day Trader Development Programme" />
    <p>Structured, interactive programme for Premium members. Completing it does not guarantee profitability or readiness to trade real money.</p>
    {weeks.map(([t, b], i) => { const WeekIcon = weekIcons[i]; return <div key={t} className="card" style={{marginBottom:12}}><h3><span className="stage-icon" aria-hidden="true"><WeekIcon size={22} strokeWidth={2} /></span>{t}</h3><p>{b}</p></div>; })}
    <p>Certificate of completion is an educational achievement, not a professional qualification.</p>
  </>);
}
