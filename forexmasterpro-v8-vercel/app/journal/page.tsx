'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, NotebookPen, Shield } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import JournalAnalytics from '@/components/journal/JournalAnalytics';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';
import EmailCapture from '@/components/EmailCapture';
import { supabase, supabaseConfigured } from '@/lib/supabase';
import { bumpJournalCount, seedJournalCount } from '@/lib/learning-store';
import type { Trade } from '@/lib/data';

function emptyTrade(): Partial<Trade> {
  return { pair: 'EUR/USD', direction: 'Long', date: new Date().toISOString().slice(0, 10), entry: null, stop: null, take_profit: null, result_r: null, plan_followed: true, emotion: '', notes: '' };
}

export default function Journal() {
  const [user, setUser] = useState<any>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [mode, setMode] = useState<'signin' | 'signup'>('signup');
  const [msg, setMsg] = useState('');
  const [trades, setTrades] = useState<Trade[]>([]);
  const [form, setForm] = useState<Partial<Trade>>(emptyTrade());
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [authing, setAuthing] = useState(false);

  useEffect(() => { supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null)); }, []);

  const load = async (uid: string) => {
    const { data } = await supabase.from('trades').select('*').eq('user_id', uid).order('date', { ascending: false });
    if (data) { setTrades(data as Trade[]); seedJournalCount(data.length); }
  };
  useEffect(() => { if (user) load(user.id); }, [user]);

  const auth = async () => {
    if (authing) return;
    setAuthing(true); setMsg('Please wait…');
    try {
    if (mode === 'signup') {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { first_name: firstName } } });
      if (error) return setMsg(error.message);
      setUser(data.user); setMsg('Account created. You are signed in.');
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return setMsg(error.message);
      setUser(data.user);
    }
    } finally { setAuthing(false); }
  };

  const saveTrade = async () => {
    if (!user || saving) return;
    setSaving(true); setMsg('Saving…');
    try {
    let screenshot_path: string | null = null;
    if (file) {
      const path = `${user.id}/${Date.now()}-${file.name}`;
      const { error } = await supabase.storage.from('chart-screenshots').upload(path, file);
      if (error) return setMsg('Screenshot upload failed: ' + error.message + ' — trade not saved. Crop out balance, account number and name first.');
      screenshot_path = path;
    }
    const payload = { user_id: user.id, pair: form.pair, direction: form.direction, date: form.date, entry: form.entry, stop: form.stop, take_profit: form.take_profit, result_r: form.result_r, plan_followed: form.plan_followed, emotion: form.emotion, notes: form.notes, screenshot_path };
    const { error } = await supabase.from('trades').insert(payload);
    if (error) return setMsg('Could not save trade: ' + error.message);
    setMsg('Trade saved.'); bumpJournalCount(); setForm(emptyTrade()); setFile(null); load(user.id);
    } finally { setSaving(false); }
  };

  const download = () => {
    const rows = [['date', 'pair', 'direction', 'entry', 'stop', 'take_profit', 'result_r', 'plan_followed', 'notes'].join(',')];
    trades.forEach(t => rows.push([t.date, t.pair, t.direction, t.entry, t.stop, t.take_profit, t.result_r, t.plan_followed, `"${(t.notes || '').replace(/"/g, '""')}"`].join(',')));
    const blob = new Blob([rows.join('\n')], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'my-trades.csv'; a.click();
  };

  if (!supabaseConfigured) return (<><SectionHeader icon={NotebookPen} eyebrow="Free, forever" title="Your Free Trading Journal" /><div className="warn">Supabase is not configured yet. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel (see README) — the journal needs them to save trades. No data is stored locally as a substitute.</div></>);

  if (!user) return (<>
    <SectionHeader icon={NotebookPen} eyebrow="Free, forever" title="Your Free Trading Journal" />
    <p>Get your free daily journal — keep on top of your trades and see your results honestly, in R. To access your free trading journal, create a free account below.</p>
    <div className="grid" style={{ margin: '24px 0' }}>
      <div className="card" style={{ borderTop: '4px solid var(--gold)' }}>
        <h3>With a free account</h3>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {[
            'Your journal is saved to your account, so your trades are there whenever you sign in.',
            'Your learning progress syncs across devices — start a lesson on one, carry on on another.',
            'Your dashboard brings your progress and journal together in one place.',
          ].map(line => (
            <li key={line} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10 }}>
              <CheckCircle2 size={20} aria-hidden="true" style={{ flex: 'none', color: 'var(--green)', marginTop: 3 }} />
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <p style={{ marginBottom: 0 }}><Link href="/dashboard">See your dashboard</Link> once you are signed in.</p>
      </div>
      <div className="card">
        <h3>Without an account</h3>
        <p>
          You can still work through the Academy, the roadmap and the 30-day programme — but that
          progress stays on this device only. Clear your browser data or switch devices and it
          will not follow you. The journal itself needs an account, because your trades are saved
          to it rather than kept in your browser.
        </p>
        <p style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 0 }}>
          <Shield size={20} aria-hidden="true" style={{ flex: 'none', color: 'var(--navy)', marginTop: 3 }} />
          <span><strong>Your data is yours.</strong> Your journal and progress are never sold.</span>
        </p>
      </div>
    </div>
    <form onSubmit={e => { e.preventDefault(); auth(); }}>
      {mode === 'signup' && <><label>First name</label><input value={firstName} onChange={e => setFirstName(e.target.value)} required /></>}
      <label>Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
      <label>Password (minimum 8 characters)</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={8} />
      <button className="btn" type="submit" disabled={authing}>{authing ? 'Please wait…' : mode === 'signup' ? 'Create free account' : 'Sign in'}</button>
    </form>
    <p><button className="btn secondary" onClick={() => setMode(mode === 'signup' ? 'signin' : 'signup')}>{mode === 'signup' ? 'I already have an account — sign in' : 'Create a free account'}</button></p>
    {msg && <p>{msg}</p>}
    <EmailCapture variant="journal" />
  </>);

  const totalR = trades.reduce((s, t) => s + (t.result_r || 0), 0);
  return (<>
    <SectionHeader icon={NotebookPen} eyebrow="Free, forever" title="Your Free Trading Journal" />
    <p>Signed in as {user.email} — <Link href="/dashboard">Your dashboard</Link> · <button className="btn secondary" onClick={async () => { await supabase.auth.signOut(); setUser(null); }}>Sign out</button></p>
    <p><strong>{trades.length} trades · {totalR > 0 ? '+' : ''}{totalR.toFixed(2)}R total</strong></p>
    <JournalAnalytics trades={trades} />
    <form onSubmit={e => { e.preventDefault(); saveTrade(); }}>
      <label>Pair</label><input value={form.pair || ''} onChange={e => setForm({ ...form, pair: e.target.value })} />
      <label>Direction</label><select value={form.direction} onChange={e => setForm({ ...form, direction: e.target.value as 'Long' | 'Short' })}><option>Long</option><option>Short</option></select>
      <label>Date</label><input type="date" value={form.date || ''} onChange={e => setForm({ ...form, date: e.target.value })} />
      <label>Entry price</label><input type="number" step="0.00001" value={form.entry ?? ''} onChange={e => setForm({ ...form, entry: e.target.value ? Number(e.target.value) : null })} />
      <label>Stop loss</label><input type="number" step="0.00001" value={form.stop ?? ''} onChange={e => setForm({ ...form, stop: e.target.value ? Number(e.target.value) : null })} />
      <label>Take profit</label><input type="number" step="0.00001" value={form.take_profit ?? ''} onChange={e => setForm({ ...form, take_profit: e.target.value ? Number(e.target.value) : null })} />
      <label>Result (in R, e.g. 2 for a win, -1 for a loss)</label><input type="number" step="0.01" value={form.result_r ?? ''} onChange={e => setForm({ ...form, result_r: e.target.value ? Number(e.target.value) : null })} />
      <label>Did this trade follow your plan?</label><select value={form.plan_followed ? 'yes' : 'no'} onChange={e => setForm({ ...form, plan_followed: e.target.value === 'yes' })}><option value="yes">Yes</option><option value="no">No</option></select>
      <label>Emotional state (optional)</label><input value={form.emotion || ''} onChange={e => setForm({ ...form, emotion: e.target.value })} placeholder="Calm, impatient, nervous…" />
      <label>Notes</label><textarea value={form.notes || ''} onChange={e => setForm({ ...form, notes: e.target.value })} />
      <label>Chart screenshot (optional — crop out balance, account number and name first)</label><input type="file" accept="image/*" onChange={e => setFile(e.target.files?.[0] || null)} />
      <button className="btn" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save trade'}</button>
    </form>
    {msg && <p>{msg}</p>}
    <h2>Your trades</h2>
    <p><button className="btn secondary" onClick={download}>Download my trades</button></p>
    {trades.length === 0 ? <p>No trades yet. Log your first trade above.</p> : <table><thead><tr><th>Date</th><th>Pair</th><th>Direction</th><th>Entry · Stop · Target</th><th>Result</th></tr></thead><tbody>
      {trades.map(t => <tr key={t.id}><td>{t.date}</td><td>{t.pair}</td><td>{t.direction}</td><td>{t.entry} · {t.stop} · {t.take_profit}</td><td>{t.result_r !== null ? (t.result_r > 0 ? '+' : '') + t.result_r + 'R' : '—'}</td></tr>)}
    </tbody></table>}
    <CommunityInvite line="Struggling to spot patterns in your trading mistakes?" />
    <NextStep
      title="Keep the process going"
      text="Log every trade — win, loss or no-trade day — and review it honestly. Then head back to the roadmap for your next development step."
      href="/start-here"
      cta="Back to your roadmap"
    />
    <EmailCapture variant="journal" />
  </>);
}
