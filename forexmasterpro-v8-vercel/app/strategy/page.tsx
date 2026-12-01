export default function Strategy() {
  return (<>
    <h1>The Sydney Breakout Strategy</h1>
    <p className="tag">One Strategy. One Trade a Day.</p>
    <div className="card"><h2>The rules</h2><ol>
      <li><strong>Pair:</strong> EUR/USD as the primary instrument.</li>
      <li><strong>Range:</strong> Identify the Sydney session high and low.</li>
      <li><strong>Confirmation:</strong> Wait for a confirmed five-minute candle close outside the range.</li>
            <li><strong>Stop loss:</strong> When price breaks above or below the Sydney range, the stop loss is the most recent defined swing back inside the range.</li>
      <li><strong>Target:</strong> 1:2 risk-to-reward.</li>
      <li><strong>Frequency:</strong> Maximum one trade per day.</li>
      <li><strong>Discipline:</strong> Avoid emotional entries, revenge trading and overtrading.</li>
    </ol></div>
    <p className="muted">Strategy rules are the owner&apos;s stated methodology. Session times and cutoff are to be confirmed by the owner before publication as final.</p>
    <div className="warn">Education only — no signals, no trade calls. Forex is high-risk; most retail traders lose money.</div>
  </>);
}
