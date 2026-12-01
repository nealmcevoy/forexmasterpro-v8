import Link from 'next/link';
import { STRIPE_CHECKOUT_URL } from '@/lib/data';
export default function Community() {
  return (<>
    <h1>Community</h1>
    <h2>Don&apos;t Trade Alone. Trade With a Purpose.</h2>
    <p>Our private Discord community is exclusive to Premium members. It is a place for discipline, accountability, education and shared progress — not a signal-selling service.</p>
    <p><strong>There is no free Discord access and no public invite link.</strong></p>
    <div className="card"><h3>Premium members get</h3><ul><li>Daily trading diary and trade breakdowns</li><li>Winning and losing trade reviews</li><li>Community trading discussions</li><li>Accountability group and member Q&amp;A</li></ul>
    <p><Link className="btn" href={STRIPE_CHECKOUT_URL}>Join the Private Trading Community</Link></p></div>
    <h2 style={{marginTop:24}}>Weekly rhythm</h2><ul><li><strong>Monday:</strong> Weekly educational focus</li><li><strong>Every trading day:</strong> Completed trade review</li><li><strong>Wednesday:</strong> Historical chart challenge</li><li><strong>Friday:</strong> Weekly performance review</li><li><strong>Sunday:</strong> Educational Q&amp;A / community discussion</li><li><strong>Monthly:</strong> New advanced masterclass</li></ul>
    <p className="muted">Community guidelines prohibit harassment, misleading profit claims, unauthorised promotions and pressure to take trades.</p>
  </>);
}
