'use client';

import { BarChart3, ClipboardCheck, NotebookPen, Target, TrendingDown, TrendingUp, Trophy } from 'lucide-react';
import type { Trade } from '@/lib/data';

export type JournalMonthlyStat = {
  month: string; // 'YYYY-MM'
  trades: number;
  netR: number;
  /** Wins / (wins + losses) for the month, as a fraction 0–1. Null when the month has no wins or losses (e.g. breakeven only). */
  winRate: number | null;
};

export type JournalStats = {
  /** Trades counted in these figures: only those with a numeric result_r. */
  total: number;
  wins: number;
  losses: number;
  breakeven: number;
  /** Wins / (wins + losses) as a fraction 0–1; breakeven trades are excluded. Null when there are no wins or losses yet. */
  winRate: number | null;
  netR: number;
  /** Mean result_r across counted trades. Null when no trades are counted. */
  avgR: number | null;
  bestR: number | null;
  worstR: number | null;
  /**
   * Fraction (0–1) of counted trades recorded as following the plan, out of
   * counted trades where plan_followed was recorded (true or false).
   * Null when none of the counted trades recorded it.
   */
  planFollowedRate: number | null;
  /** Cumulative R after each counted trade, oldest first. */
  equity: { date: string; cumulativeR: number }[];
  monthly: JournalMonthlyStat[];
};

/**
 * Analytics from the user's own logged trades only.
 *
 * Only trades with a numeric (finite) result_r count towards any of these
 * figures, so `total` may be lower than the number of trades logged.
 * A win is result_r > 0, a loss is result_r < 0 and breakeven is exactly 0.
 * Win rate is wins / (wins + losses) — breakeven trades are left out of
 * both sides, so it is null until there is at least one win or loss.
 */
export function computeJournalStats(trades: Trade[]): JournalStats {
  const counted = trades.filter(
    (t) => typeof t.result_r === 'number' && Number.isFinite(t.result_r),
  ) as (Trade & { result_r: number })[];

  const wins = counted.filter((t) => t.result_r > 0).length;
  const losses = counted.filter((t) => t.result_r < 0).length;
  const breakeven = counted.filter((t) => t.result_r === 0).length;
  const netR = counted.reduce((sum, t) => sum + t.result_r, 0);

  const planRecorded = counted.filter((t) => typeof t.plan_followed === 'boolean');
  const planFollowedRate = planRecorded.length
    ? planRecorded.filter((t) => t.plan_followed).length / planRecorded.length
    : null;

  // Oldest first for the equity curve; created_at breaks same-day ties when present.
  const chronological = [...counted].sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? -1 : 1;
    const aCreated = a.created_at ?? '';
    const bCreated = b.created_at ?? '';
    if (aCreated !== bCreated) return aCreated < bCreated ? -1 : 1;
    return 0;
  });
  let running = 0;
  const equity = chronological.map((t) => {
    running += t.result_r;
    return { date: t.date, cumulativeR: running };
  });

  const byMonth = new Map<string, { trades: number; netR: number; wins: number; losses: number }>();
  for (const t of counted) {
    const month = typeof t.date === 'string' ? t.date.slice(0, 7) : '';
    if (!/^\d{4}-\d{2}$/.test(month)) continue;
    const entry = byMonth.get(month) ?? { trades: 0, netR: 0, wins: 0, losses: 0 };
    entry.trades += 1;
    entry.netR += t.result_r;
    if (t.result_r > 0) entry.wins += 1;
    if (t.result_r < 0) entry.losses += 1;
    byMonth.set(month, entry);
  }
  const monthly: JournalMonthlyStat[] = Array.from(byMonth.entries())
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([month, entry]) => ({
      month,
      trades: entry.trades,
      netR: entry.netR,
      winRate: entry.wins + entry.losses > 0 ? entry.wins / (entry.wins + entry.losses) : null,
    }));

  return {
    total: counted.length,
    wins,
    losses,
    breakeven,
    winRate: wins + losses > 0 ? wins / (wins + losses) : null,
    netR,
    avgR: counted.length ? netR / counted.length : null,
    bestR: counted.length ? Math.max(...counted.map((t) => t.result_r)) : null,
    worstR: counted.length ? Math.min(...counted.map((t) => t.result_r)) : null,
    planFollowedRate,
    equity,
    monthly,
  };
}

function fmtR(value: number | null): string {
  if (value === null) return '—';
  return `${value > 0 ? '+' : ''}${value.toFixed(2)}R`;
}

function fmtPct(rate: number | null): string {
  if (rate === null) return '—';
  return `${(rate * 100).toFixed(1)}%`;
}

function fmtMonth(month: string): string {
  const date = new Date(`${month}-01T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return month;
  return date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

function EquityCurve({ equity }: { equity: JournalStats['equity'] }) {
  const width = 640;
  const height = 260;
  const pad = { left: 52, right: 16, top: 18, bottom: 34 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const values = equity.map((p) => p.cumulativeR);
  let min = Math.min(0, ...values);
  let max = Math.max(0, ...values);
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const x = (i: number) =>
    equity.length === 1 ? pad.left + plotW / 2 : pad.left + (i / (equity.length - 1)) * plotW;
  const y = (v: number) => pad.top + ((max - v) / (max - min)) * plotH;
  const points = equity.map((p, i) => `${x(i)},${y(p.cumulativeR)}`).join(' ');
  const last = equity[equity.length - 1];

  return (
    <figure style={{ margin: '20px 0' }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`Equity curve of your logged trades, ending at ${fmtR(last.cumulativeR)} cumulative after ${equity.length} ${equity.length === 1 ? 'trade' : 'trades'}.`}
        style={{ width: '100%', height: 'auto', display: 'block', background: '#fff', border: '1px solid var(--line)', borderRadius: 12 }}
      >
        {/* Zero line */}
        <line x1={pad.left} x2={width - pad.right} y1={y(0)} y2={y(0)} stroke="#5a6b84" strokeWidth="1" strokeDasharray="5 4" />
        <text x={pad.left - 8} y={y(0) + 4} textAnchor="end" fontSize="12" fill="#5a6b84">0R</text>
        {/* Min / max labels */}
        {max !== 0 && (
          <text x={pad.left - 8} y={y(max) + 4} textAnchor="end" fontSize="12" fill="#0b1e3a">{fmtR(max)}</text>
        )}
        {min !== 0 && (
          <text x={pad.left - 8} y={y(min) + 4} textAnchor="end" fontSize="12" fill="#0b1e3a">{fmtR(min)}</text>
        )}
        <text x={pad.left} y={12} fontSize="12" fontWeight="700" fill="#0b1e3a">Cumulative R</text>
        {/* Curve (a single trade is shown as one point) */}
        {equity.length > 1 && (
          <polyline points={points} fill="none" stroke="#0b1e3a" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        )}
        {equity.map((p, i) => (
          <circle key={`${p.date}-${i}`} cx={x(i)} cy={y(p.cumulativeR)} r="4" fill="#c9a227" stroke="#0b1e3a" strokeWidth="1.5" />
        ))}
        {/* Date labels */}
        <text x={x(0)} y={height - 10} textAnchor={equity.length === 1 ? 'middle' : 'start'} fontSize="12" fill="#5a6b84">
          {equity[0].date}
        </text>
        {equity.length > 1 && equity[equity.length - 1].date !== equity[0].date && (
          <text x={x(equity.length - 1)} y={height - 10} textAnchor="end" fontSize="12" fill="#5a6b84">
            {equity[equity.length - 1].date}
          </text>
        )}
      </svg>
      <figcaption className="muted small" style={{ marginTop: 8, textAlign: 'center' }}>
        Your logged trades, in R — past results don&rsquo;t guarantee future results
        {equity.length === 1 ? '. One trade logged so far — your curve will build as you log more.' : ''}
      </figcaption>
    </figure>
  );
}

export default function JournalAnalytics({ trades }: { trades: Trade[] }) {
  const stats = computeJournalStats(trades);
  const excluded = trades.length - stats.total;
  const planRecordedCount = trades.filter(
    (t) => typeof t.result_r === 'number' && Number.isFinite(t.result_r) && typeof t.plan_followed === 'boolean',
  ).length;

  return (
    <section aria-labelledby="journal-analytics-heading" style={{ margin: '32px 0' }}>
      <h2 id="journal-analytics-heading" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span className="stat-icon" style={{ marginBottom: 0 }} aria-hidden="true">
          <BarChart3 size={22} />
        </span>
        Your journal analytics
      </h2>
      <p className="muted">
        Worked out from your own logged trades only, in R (multiples of the amount you risked).
        Use it to spot patterns in your process — it is a record of what happened, not a promise
        of what comes next.
      </p>

      {stats.total === 0 ? (
        <div className="card" style={{ borderTop: '4px solid var(--gold)' }}>
          <span className="card-icon" aria-hidden="true">
            <NotebookPen size={22} />
          </span>
          {trades.length === 0 ? (
            <>
              <h3>No trades logged yet</h3>
              <p>
                Log your first trade using the form above — win, loss or breakeven — and your
                win rate, net R and equity curve will appear here, built from your real results.
                Nothing is filled in for you: honest numbers only work when they are yours.
              </p>
            </>
          ) : (
            <>
              <h3>No results to analyse yet</h3>
              <p>
                You have {trades.length} {trades.length === 1 ? 'trade' : 'trades'} logged, but
                none with a result in R yet. Add a result (for example +2 for a win or −1 for a
                loss) when you log a trade and your analytics will appear here.
              </p>
            </>
          )}
        </div>
      ) : (
        <>
          <div className="stat-row">
            <div className="stat-card">
              <span className="stat-icon" aria-hidden="true"><NotebookPen size={20} /></span>
              <div className="stat">{stats.total}</div>
              <p>Trades with a result</p>
              <p className="small">
                {stats.wins} {stats.wins === 1 ? 'win' : 'wins'} · {stats.losses}{' '}
                {stats.losses === 1 ? 'loss' : 'losses'} · {stats.breakeven} breakeven
              </p>
            </div>
            <div className="stat-card">
              <span className="stat-icon" aria-hidden="true"><Target size={20} /></span>
              <div className="stat">{fmtPct(stats.winRate)}</div>
              <p>Win rate</p>
              <p className="small">Wins ÷ (wins + losses) — breakeven trades are excluded</p>
            </div>
            <div className="stat-card">
              <span className="stat-icon" aria-hidden="true"><TrendingUp size={20} /></span>
              <div className="stat">{fmtR(stats.netR)}</div>
              <p>Net R</p>
              <p className="small">Across all counted trades</p>
            </div>
            <div className="stat-card">
              <span className="stat-icon" aria-hidden="true"><BarChart3 size={20} /></span>
              <div className="stat">{fmtR(stats.avgR)}</div>
              <p>Average R per trade</p>
              <p className="small">Net R ÷ trades with a result</p>
            </div>
            <div className="stat-card">
              <span className="stat-icon" aria-hidden="true"><Trophy size={20} /></span>
              <div className="stat">{fmtR(stats.bestR)}</div>
              <p>Best trade</p>
              <p className="small">Your largest single result</p>
            </div>
            <div className="stat-card">
              <span className="stat-icon" aria-hidden="true"><TrendingDown size={20} /></span>
              <div className="stat">{fmtR(stats.worstR)}</div>
              <p>Worst trade</p>
              <p className="small">Your smallest single result</p>
            </div>
            {stats.planFollowedRate !== null && (
              <div className="stat-card">
                <span className="stat-icon" aria-hidden="true"><ClipboardCheck size={20} /></span>
                <div className="stat">{fmtPct(stats.planFollowedRate)}</div>
                <p>Plan followed</p>
                <p className="small">
                  Of the {planRecordedCount} counted {planRecordedCount === 1 ? 'trade' : 'trades'}{' '}
                  where you recorded it
                </p>
              </div>
            )}
          </div>

          {excluded > 0 && (
            <p className="muted small">
              {excluded} logged {excluded === 1 ? 'trade has' : 'trades have'} no result in R yet
              and {excluded === 1 ? 'is' : 'are'} not included in these figures.
            </p>
          )}
          {stats.planFollowedRate === null && (
            <p className="muted small">
              Your plan-followed rate will appear here once you record whether a counted trade
              followed your plan.
            </p>
          )}

          <EquityCurve equity={stats.equity} />

          <h3>Month by month</h3>
          <div style={{ overflowX: 'auto' }}>
            <table>
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Trades</th>
                  <th>Net R</th>
                  <th>Win rate</th>
                </tr>
              </thead>
              <tbody>
                {stats.monthly.map((m) => (
                  <tr key={m.month}>
                    <td>{fmtMonth(m.month)}</td>
                    <td>{m.trades}</td>
                    <td>{fmtR(m.netR)}</td>
                    <td>{fmtPct(m.winRate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="muted small">
            Monthly win rate uses the same rule as above: wins ÷ (wins + losses), with breakeven
            trades excluded. A dash means that month had no wins or losses to work from.
          </p>
        </>
      )}
    </section>
  );
}
