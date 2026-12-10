import { Video, MonitorPlay } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';

const TOPICS = ['Trading psychology','Managing losing streaks','Understanding drawdown','Risk-of-ruin concepts','Position sizing','Understanding trading expectancy','Compounding and its limitations','Prop firm risk management','Avoiding strategy hopping','Backtesting methodology','Forward testing','Trading discipline','Building a sustainable trading routine','Common beginner mistakes','Understanding economic news risks'];
export default function Masterclasses() {
  return (<>
    <SectionHeader icon={Video} eyebrow="Premium" title="Premium Masterclass Library" />
    <p>Advanced education for Premium members. Unfinished lessons are never displayed as completed content.</p>
    <div className="grid">{TOPICS.map(t => <div key={t} className="card"><span className="stat-icon" aria-hidden="true"><MonitorPlay size={20} strokeWidth={2} /></span><h3>{t}</h3><p className="muted">Premium masterclass — content added by the owner via the admin area.</p></div>)}</div>
  </>);
}
