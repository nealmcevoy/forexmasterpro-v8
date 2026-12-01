import { BACKTEST_MONTHS, backtestTotals } from '@/lib/data';
export default function Results() {
  const t = backtestTotals();
  return (<>
    <h1>Results — Backtesting</h1>
    <p className="tag">Provisional — awaiting owner verification</p>
    <p>Owner manual historical backtesting. Each win = +2R, each loss = −1R, before trading costs. December is incomplete (to 23rd only). These are not independently audited or verified live results.</p>
    <div className="grid">
      <div className="card"><div className="stat">{t.wins}W / {t.losses}L</div><p>{t.total} trades</p></div>
      <div className="card"><div className="stat">+{t.netR}R</div><p>Net result</p></div>
      <div className="card"><div className="stat">{t.winRate.toFixed(2)}%</div><p>Win rate</p></div>
      <div className="card"><div className="stat">{t.profitFactor.toFixed(2)}</div><p>Profit factor</p></div>
      <div className="card"><div className="stat">+{t.expectancy.toFixed(2)}R</div><p>Expectancy per trade</p></div>
    </div>
    <table style={{marginTop:16}}><thead><tr><th>Month</th><th>Wins</th><th>Losses</th><th>Net R</th><th>Note</th></tr></thead><tbody>
      {BACKTEST_MONTHS.map(m => <tr key={m.month}><td>{m.month}</td><td>{m.wins}</td><td>{m.losses}</td><td>{m.wins * 2 - m.losses > 0 ? '+' : ''}{m.wins * 2 - m.losses}R</td><td>{m.note || ''}</td></tr>)}
    </tbody></table>
    <p className="muted small">February was corrected by the owner on 1 Dec 2026 to 5 wins / 14 losses (−4R). Historical backtesting, demo forward testing and live trading are kept completely separate.</p>
  </>);
}
