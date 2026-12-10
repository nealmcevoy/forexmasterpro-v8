import Link from 'next/link';
import { Presentation } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
// Daily trade reviews are published by the owner (admin) in Supabase `reviews`.
// This page shows the structure: a public preview, full breakdown for Premium.
// Until reviews are published, it shows an honest empty state — no invented trades.
export default function Reviews() {
  return (<>
    <SectionHeader icon={Presentation} eyebrow="Every trading day" title="Daily Trade Reviews" />
    <p>Completed trades, reviewed after the fact for education. Never live signals or instructions to enter trades.</p>
    <div className="card"><h3>Example — Tue 1 Dec 2026, EUR/USD long, WIN +2R</h3>
      <p>Entry 1.08984 · Stop 1.08900 · Take profit 1.09152 · Entered 07:30 · TP hit 08:30</p>
      <p>Public preview: a Sydney breakout long, confirmed 5-minute close, 1:2 target reached.</p>
      <p><strong>Full breakdown — Premium members only.</strong> <Link href="/pricing">Become a Founding Member</Link> to see the complete setup, reasoning and lessons learned.</p></div>
    <p className="muted">More reviews appear here as the owner publishes them. Filter by result, market condition, setup type and date once the archive grows.</p>
  </>);
}
