import Link from 'next/link';
import { Users } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { STRIPE_CHECKOUT_URL } from '@/lib/data';
export default function Community() {
  return (<>
    <SectionHeader icon={Users} eyebrow="Premium members only" title="Community" />
    <h2>Don&apos;t Trade Alone. Trade With a Purpose.</h2>
    <p>Trading is lonely. It&apos;s you, alone with the charts, second-guessing every decision — celebrating a win with nobody, and sitting with a loss on your own, wondering whether to chase it back.</p>
    <p>It doesn&apos;t have to be that way. In this community you trade the same plan, with the same rules, alongside people who get it. That&apos;s what gives you clarity when the market gets noisy — and accountability when motivation dips. You show up, you log the trade, and someone notices.</p>
    <p>And I&apos;ll be there with you — through the good days and the bad ones. Every trading day I share my diary and break down the trade, win or lose, so you can see exactly what happened and why. No hiding the losing days. That&apos;s the whole point.</p>
    <p>Premium members also get new and updated strategies first, before they&apos;re shared anywhere else.</p>
    <p>All of that for <strong>£9.99 a month — less than a couple of coffees.</strong> One strategy. One trade a day. One community that keeps you honest.</p>
    <p>Our private Discord community is exclusive to Premium members. It is a place for discipline, accountability, education and shared progress — not a signal-selling service.</p>
    <p><strong>There is no free Discord access and no public invite link.</strong></p>
    <div className="card"><h3>Premium members get</h3><ul><li>Daily trading diary and trade breakdowns</li><li>Winning and losing trade reviews</li><li>Community trading discussions</li><li>Accountability group and member Q&amp;A</li><li>New and updated strategies first</li></ul>
    <p><Link className="btn" href={STRIPE_CHECKOUT_URL}>Join the Private Trading Community</Link></p></div>
    <h2 style={{marginTop:24}}>Weekly rhythm</h2><ul><li><strong>Monday:</strong> Weekly educational focus</li><li><strong>Every trading day:</strong> Completed trade review</li><li><strong>Wednesday:</strong> Historical chart challenge</li><li><strong>Friday:</strong> Weekly performance review</li><li><strong>Sunday:</strong> Educational Q&amp;A / community discussion</li><li><strong>Monthly:</strong> New advanced masterclass</li></ul>
    <p className="muted">Community guidelines prohibit harassment, misleading profit claims, unauthorised promotions and pressure to take trades.</p>
  </>);
}
