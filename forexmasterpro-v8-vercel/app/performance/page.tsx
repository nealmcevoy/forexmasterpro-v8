'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import type { Trade } from '@/lib/data';

export default function Performance() {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [user, setUser] = useState<any>(null);
  useEffect(() => { supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null)); }, []);
  useEffect(() => { if (user) supabase.from('trades').select('*').eq('user_id', user.id).order('date', { ascending: false }).then(({ data }) => data && setTrades(data as Trade[])); }, [user]);
  if (!user) return (<><h1>Performance Centre</h1><p>Premium analytics, calculated from your own journal data. <Link href="/journal">Sign in</Link> to view yours.</p></>);
  if (trades.length === 0) return (<><h1>Performance Centre</h1><p>No trades yet — log trades in the <Link href="/journal">Journal</Link> and your analytics will appear here. Nothing is invented when there is no data.</p></>);
  const wins = trades.filter(t => (t.result_r || 0) > 0);
  const losses = trades.filter(t => (t.result_r || 0) < 0);
  const totalR = trades.reduce((s, t) => s + (t.result_r || 0), 0);
  const winRate = (wins.length / trades.length) * 100;
  const grossWin = wins.reduce((s, t) => s + (t.result_r || 0), 0);
  const grossLoss = Math.abs(losses.reduce((s, t) => s + (t.result_r || 0), 0));
  const pf = grossLoss ? grossWin / grossLoss : 0;
  const compliant = trades.filter(t => t.plan_followed);
  const nonCompliant = trades.filter(t => t.plan_followed === false);
  const avg = (arr: Trade[]) => arr.length ? arr.reduce((s, t) => s + (t.result_r || 0), 0) / arr.length : 0;
  const discScore = trades.length ? Math.round((compliant.length / trades.length) * 100) : 0;
  // Equity curve (cumulative R)
  let cum = 0; const curve = trades.slice().reverse().map(t => { cum += t.result_r || 0; return { date: t.date, cum }; });
  return (<>
    <h1>Performance Centre</h1>
    <p>Premium analytics — calculated from your {trades.length} journal trades only.</p>
    <div className="grid">
      <div className="card"><div className="stat">{totalR > 0 ? '+' : ''}{totalR.toFixed(2)}R</div><p>Total realised performance</p></div>
      <div className="card"><div className="stat">{winRate.toFixed(1)}%</div><p>Win rate ({wins.length}W / {losses.length}L)</p></div>
      <div className="card"><div className="stat">{pf.toFixed(2)}</div><p>Profit factor</p></div>
      <div className="card"><div className="stat">+{(totalR / trades.length).toFixed(2)}R</div><p>Expectancy per trade</p></div>
      <div className="card"><div className="stat">{discScore}/100</div><p>Trading Discipline Score</p><p className="small muted">Share of trades that followed your plan. Based on adherence to your own rules, not profitability.</p></div>
    </div>
    <h2>Rule-compliant vs non-compliant</h2>
    <p>Compliant trades ({compliant.length}): average {avg(compliant).toFixed(2)}R. Non-compliant trades ({nonCompliant.length}): average {avg(nonCompliant).toFixed(2)}R.</p>
    <p className="muted small">Observations are educational only and are not presented as proven causes. Sample sizes are small — do not draw strong conclusions from a handful of trades.</p>
    <h2>Equity curve (cumulative R)</h2>
    <table><thead><tr><th>Date</th><th>Cumulative R</th></tr></thead><tbody>{curve.map(c => <tr key={c.date + c.cum}><td>{c.date}</td><td>{c.cum > 0 ? '+' : ''}{c.cum.toFixed(2)}R</td></tr>)}</tbody></table>
    <p><Link className="btn secondary" href="/journal">Back to Journal</Link></p>
  </>);
}
