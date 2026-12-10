import { PARTNERS } from '@/lib/data';
import { Handshake } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
export default function Partners() {
  return (<>
    <SectionHeader icon={Handshake} eyebrow="Affiliate disclosure" title="Partners" />
    <p>Affiliate disclosure: some links below are affiliate links — we may earn a commission if you sign up, at no extra cost to you.</p>
    <div className="grid">{PARTNERS.map(p => <div key={p.name} className="card"><h3>{p.name}</h3><p className="muted">{p.kind}</p>
      {p.url ? <a className="btn" href={p.url} target="_blank" rel="noopener noreferrer">Visit {p.name} →</a> : <p><em>Affiliate link coming soon.</em></p>}
    </div>)}</div>
  </>);
}
