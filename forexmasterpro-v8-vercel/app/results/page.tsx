import { BarChart3, ListChecks, TrendingUp, Target, Scale, PiggyBank } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { BACKTEST_MONTHS, backtestTotals } from '@/lib/data';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';
export default function Results() {
  const t = backtestTotals();
  return (<>
    <SectionHeader icon={BarChart3} eyebrow="Test it yourself" title="Results — Backtesting" sub="The full monthly breakdown is below, so you can check the maths and backtest the strategy yourself. That's the beauty of a mechanical system: the rules are public, and the numbers are checkable." />
    <p>Owner manual historical backtesting. Each win = +2R, each loss = −1R, before trading costs. December is incomplete (to 23rd only). These are not independently audited or verified live results.</p>
    <div className="grid">
      <div className="card"><span className="stat-icon" aria-hidden="true"><ListChecks size={20} strokeWidth={2} /></span><div className="stat">{t.wins}W / {t.losses}L</div><p>{t.total} trades</p></div>
      <div className="card"><span className="stat-icon" aria-hidden="true"><TrendingUp size={20} strokeWidth={2} /></span><div className="stat">+{t.netR}R</div><p>Net result</p></div>
      <div className="card"><span className="stat-icon" aria-hidden="true"><Target size={20} strokeWidth={2} /></span><div className="stat">{t.winRate.toFixed(2)}%</div><p>Win rate</p></div>
      <div className="card"><span className="stat-icon" aria-hidden="true"><Scale size={20} strokeWidth={2} /></span><div className="stat">{t.profitFactor.toFixed(2)}</div><p>Profit factor</p></div>
      <div className="card"><span className="stat-icon" aria-hidden="true"><PiggyBank size={20} strokeWidth={2} /></span><div className="stat">+{t.expectancy.toFixed(2)}R</div><p>Expectancy per trade</p></div>
    </div>
    <h2 style={{marginTop:24}}>Monthly breakdown</h2>
    <div style={{overflowX:'auto'}}>
    <table style={{marginTop:16}}><thead><tr><th>Month</th><th>Wins</th><th>Losses</th><th>Net R</th><th>Note</th></tr></thead><tbody>
      {BACKTEST_MONTHS.map(m => <tr key={m.month}><td>{m.month}</td><td>{m.wins}</td><td>{m.losses}</td><td>{m.wins * 2 - m.losses > 0 ? '+' : ''}{m.wins * 2 - m.losses}R</td><td>{m.note || ''}</td></tr>)}
    </tbody></table>
    </div>
    <p className="muted small">Historical backtesting, demo forward testing and live trading are kept completely separate.</p>
    <CommunityInvite line="Want help learning to backtest honestly?" />
    <NextStep
      title="Test it yourself"
      text="The rules are public and the numbers are checkable. Follow the free roadmap to set up your charts and run your own historical practice."
      href="/start-here"
      cta="Open your free roadmap"
    />
  </>);
}
