import { Crosshair, Compass, Layers, ChartCandlestick, Shield, Target, Clock, CalendarDays, Ban } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';

export default function Strategy() {
  return (<>
    <SectionHeader icon={Crosshair} eyebrow="One Strategy. One Trade a Day." title="The Sydney Breakout Strategy" />
    <div className="card"><h2>The rules</h2><ol className="rule-list">
      <li><span className="rule-icon" aria-hidden="true"><Compass size={20} strokeWidth={2} /></span><span><strong>Pair:</strong> EUR/USD as the primary instrument.</span></li>
      <li><span className="rule-icon" aria-hidden="true"><Layers size={20} strokeWidth={2} /></span><span><strong>Range:</strong> Identify the Sydney session high and low.</span></li>
      <li><span className="rule-icon" aria-hidden="true"><ChartCandlestick size={20} strokeWidth={2} /></span><span><strong>Confirmation:</strong> Wait for a five-minute candle to close outside the range with a body break — the candle body, not just a wick, must close beyond the high or low. Once it has, take the trade; a retracement back inside the range after that does not cancel it.</span></li>
      <li><span className="rule-icon" aria-hidden="true"><Shield size={20} strokeWidth={2} /></span><span><strong>Stop loss:</strong> When price breaks above or below the Sydney range, the stop loss is the most recent defined swing back inside the range.</span></li>
      <li><span className="rule-icon" aria-hidden="true"><Target size={20} strokeWidth={2} /></span><span><strong>Target:</strong> 1:2 risk-to-reward.</span></li>
      <li><span className="rule-icon" aria-hidden="true"><Clock size={20} strokeWidth={2} /></span><span><strong>Cutoff:</strong> If the range hasn&apos;t broken by 12:00 UK time, it&apos;s a no-trade day.</span></li>
      <li><span className="rule-icon" aria-hidden="true"><CalendarDays size={20} strokeWidth={2} /></span><span><strong>Frequency:</strong> Maximum one trade per day.</span></li>
      <li><span className="rule-icon" aria-hidden="true"><Ban size={20} strokeWidth={2} /></span><span><strong>Discipline:</strong> Avoid emotional entries, revenge trading and overtrading.</span></li>
    </ol></div>
    <p className="muted">Strategy rules are the owner&apos;s stated methodology. Sydney session times are to be confirmed by the owner before publication as final.</p>
    <div className="warn">Education only — no signals, no trade calls. Forex is high-risk; most retail traders lose money.</div>
  </>);
}
