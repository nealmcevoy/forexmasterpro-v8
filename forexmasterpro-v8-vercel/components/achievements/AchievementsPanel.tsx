'use client';
// Achievements display (Phase 2) — tasteful, on-device only.
import { useEffect, useState } from 'react';
import { Award, Lock } from 'lucide-react';
import { evaluateAchievements, type Achievement } from '@/lib/achievements';
import { LEARNING_EVENT } from '@/lib/learning-store';

export default function AchievementsPanel({ stageSlugs }: { stageSlugs: string[][] }) {
  const [items, setItems] = useState<Achievement[]>([]);

  useEffect(() => {
    const refresh = () => setItems(evaluateAchievements(stageSlugs));
    refresh();
    window.addEventListener(LEARNING_EVENT, refresh);
    window.addEventListener('fmp-academy-progress', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(LEARNING_EVENT, refresh);
      window.removeEventListener('fmp-academy-progress', refresh);
      window.removeEventListener('storage', refresh);
    };
    // stageSlugs is a stable catalogue prop from the server component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const earnedCount = items.filter((i) => i.earned).length;

  return (
    <section className="card achievements-card" aria-label="Your achievements">
      <h2>
        <Award size={20} aria-hidden="true" style={{ verticalAlign: -3, marginRight: 6 }} />
        Your achievements
      </h2>
      <p className="muted small">
        {items.length
          ? `${earnedCount} of ${items.length} earned. Saved on this device — small milestones, honestly earned.`
          : 'Saved on this device — small milestones, honestly earned.'}
      </p>
      <ul className="achievement-list">
        {items.map((item) => (
          <li key={item.id} className={`achievement${item.earned ? ' is-earned' : ''}`}>
            <span className="achievement-icon" aria-hidden="true">
              {item.earned ? <Award size={20} /> : <Lock size={18} />}
            </span>
            <span className="achievement-main">
              <strong>{item.title}</strong>
              <span className="muted small">{item.description}</span>
              {item.earned && item.earnedAt && (
                <span className="achievement-date">Earned {item.earnedAt}</span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
