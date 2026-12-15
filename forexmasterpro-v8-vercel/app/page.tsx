import Link from 'next/link';
import Image from 'next/image';
import { GraduationCap, Crosshair, BarChart3, NotebookPen, Users } from 'lucide-react';
import { STRIPE_CHECKOUT_URL, backtestTotals } from '@/lib/data';
import HeroChart from '@/components/HeroChart';

export default function Home() {
  const t = backtestTotals();
  return (<>
    <section className="hero hero-center">
      <Image className="hero-logo" src="/logo.png" alt="ForexMasterPro — bull and bear logo" width={168} height={168} />
      <p className="tag">ForexMasterProFX</p>
      <h1>One Strategy. One Trade a Day. No Signals. No Hype.</h1>
      <p>Know your edge before you trade. Free forex education, a personal trading journal, and a Premium community that helps you put it into practice.</p>
      <p><Link className="btn" href="/journal">Get your free trading journal</Link>{' '}
      <Link className="btn secondary" href="/academy">Start learning for free</Link></p>
      <HeroChart />
    </section>
    <section className="card member-card">
      <span className="card-icon" aria-hidden="true"><Users size={24} strokeWidth={2} /></span>
      <h2>Don&apos;t Trade Alone. Trade With a Purpose.</h2>
      <p>The tools and the strategy are completely free, always. But if you want help — and a community around you — I&apos;ve created one.</p>
      <p>For the price of a couple of cups of coffee a month, we&apos;ll keep you on the straight and narrow and help you achieve your goals. Having the tools for free is great, but having the community is priceless.</p>
      <p>At the end of the day, that&apos;s entirely up to you.</p>
      <p><Link className="btn" href={STRIPE_CHECKOUT_URL}>Become a Founding Member — £9.99/month</Link></p>
      <p className="small muted">First 100 paying members only. Locked in while continuously subscribed.</p>
    </section>
    <div className="grid" style={{marginTop:16}}>
      <div className="card"><span className="card-icon" aria-hidden="true"><GraduationCap size={24} strokeWidth={2} /></span><h3>Academy</h3><p>44 lessons in 4 stages — from forex foundations to a disciplined, mechanical trading plan. Free, forever.</p><Link href="/academy">Open the Academy →</Link></div>
      <div className="card"><span className="card-icon" aria-hidden="true"><Crosshair size={24} strokeWidth={2} /></span><h3>Strategy</h3><p>The Sydney breakout: EUR/USD, confirmed 5-minute close, swing stop, 1:2, one trade a day.</p><Link href="/strategy">See the strategy →</Link></div>
      <div className="card"><span className="card-icon" aria-hidden="true"><BarChart3 size={24} strokeWidth={2} /></span><h3>Results</h3><p>Honest backtesting: {t.wins} wins / {t.losses} losses, {t.netR > 0 ? '+' : ''}{t.netR}R. Test it yourself — the full breakdown is on the Results page.</p><Link href="/results">See the results →</Link></div>
      <div className="card"><span className="card-icon" aria-hidden="true"><NotebookPen size={24} strokeWidth={2} /></span><h3>Journal</h3><p>Your free trading journal — keep on top of your trades and prove your success.</p><Link href="/journal">Open the journal →</Link></div>
    </div>
    <div className="warn">Forex is high-risk; most retail traders lose money. Education only — no signals, no trade calls, no guaranteed returns.</div>
  </>);
}
