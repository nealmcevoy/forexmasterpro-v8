'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Crown, LayoutDashboard, TrendingUp, ListChecks, Presentation, Users } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { supabase } from '@/lib/supabase';
import type { Trade } from '@/lib/data';

export default function Hub() {
  const [user, setUser] = useState<any>(null);
  const [trades, setTrades] = useState<Trade[]>([]);
  const [checklist, setChecklist] = useState<string[]>([]);
  const items = ['Marked the Sydney range', 'Waited for a confirmed 5-minute close', 'Risk decided before entry', 'One trade only today', 'Logged the trade, win or lose'];
  useEffect(() => { supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null)); }, []);
  useEffect(() => { if (user) supabase.from('trades').select('*').eq('user_id', user.id).order('date', { ascending: false }).then(({ data }) => data && setTrades(data as Trade[])); }, [user]);
  const totalR = trades.reduce((s, t) => s + (t.result_r || 0), 0);
  return (<>
    <SectionHeader icon={Crown} eyebrow="Premium" title="Premium Members' Hub" />
    {user ? <p>Welcome back, {user.email}.</p> : <p><Link href="/journal">Sign in via the Journal</Link> to see your personal hub. Premium features are for paying members — <Link href="/pricing">become a Founding Member</Link>.</p>}
    <div className="grid">
      <div className="card"><span className="card-icon" aria-hidden="true"><LayoutDashboard size={24} strokeWidth={2} /></span><h3>Your learning dashboard</h3><p>Academy lessons, roadmap, programme, replay practice, achievements and bookmarks — your whole journey in one place, free for everyone.</p><Link href="/dashboard">Open your dashboard →</Link></div>
      <div className="card"><span className="card-icon" aria-hidden="true"><TrendingUp size={24} strokeWidth={2} /></span><h3>Your performance</h3><p><strong>{trades.length} trades · {totalR > 0 ? '+' : ''}{totalR.toFixed(2)}R</strong></p><Link href="/performance">Open Performance Centre →</Link></div>
      <div className="card"><span className="card-icon" aria-hidden="true"><ListChecks size={24} strokeWidth={2} /></span><h3>Daily discipline checklist</h3>{items.map(i => <label key={i} style={{display:'block',fontWeight:400}}><input type="checkbox" checked={checklist.includes(i)} onChange={() => setChecklist(checklist.includes(i) ? checklist.filter(x => x !== i) : [...checklist, i])} style={{width:'auto',marginRight:8}} />{i}</label>)}</div>
      <div className="card"><span className="card-icon" aria-hidden="true"><Presentation size={24} strokeWidth={2} /></span><h3>Today&apos;s trade review</h3><p>Completed trades are reviewed after the fact, for education — never as live signals.</p><Link href="/reviews">See trade reviews →</Link></div>
      <div className="card"><span className="card-icon" aria-hidden="true"><Users size={24} strokeWidth={2} /></span><h3>Community</h3><p>Private Discord — Premium members only.</p><Link href="/community">Community →</Link></div>
    </div>
    <div className="warn">Premium access is verified server-side. If you have paid via Stripe, the owner activates your Premium membership manually until the Stripe webhook is live.</div>
  </>);
}
