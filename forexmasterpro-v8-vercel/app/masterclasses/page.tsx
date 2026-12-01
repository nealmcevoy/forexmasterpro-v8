const TOPICS = ['Trading psychology','Managing losing streaks','Understanding drawdown','Risk-of-ruin concepts','Position sizing','Understanding trading expectancy','Compounding and its limitations','Prop firm risk management','Avoiding strategy hopping','Backtesting methodology','Forward testing','Trading discipline','Building a sustainable trading routine','Common beginner mistakes','Understanding economic news risks'];
export default function Masterclasses() {
  return (<>
    <h1>Premium Masterclass Library</h1>
    <p>Advanced education for Premium members. Unfinished lessons are never displayed as completed content.</p>
    <div className="grid">{TOPICS.map(t => <div key={t} className="card"><h3>{t}</h3><p className="muted">Premium masterclass — content added by the owner via the admin area.</p></div>)}</div>
  </>);
}
