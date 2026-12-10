import { Trophy } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';

export default function Challenges() {
  return (<>
    <SectionHeader icon={Trophy} eyebrow="Simulated" title="Simulated Prop Firm Challenge Centre" />
    <p>Practise managing prop-firm-style restrictions without purchasing an actual challenge. Fully simulated — this is not a broker account, live trading platform or official prop firm evaluation.</p>
    <div className="card"><h3>Configurable</h3><p>Starting balance, profit target, maximum daily loss, maximum overall loss, static or trailing drawdown, minimum trading days, maximum risk per trade, consistency rules, challenge phases.</p></div>
    <p>Do not use simulated challenges to encourage excessive risk-taking, repeated paid challenges or unrealistic returns.</p>
  </>);
}
