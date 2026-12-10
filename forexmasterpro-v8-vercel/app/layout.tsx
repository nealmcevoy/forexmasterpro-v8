import Image from 'next/image';
import './globals.css';
import Link from 'next/link';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'ForexMasterProFX — Know Your Edge Before You Trade',
  description: 'One strategy. One trade a day. No signals. No hype. Free forex education, a personal trading journal, and a Premium trader development community.',
  icons: { icon: '/favicon.png' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <header className="site">
          <div className="nav">
            <Link className="brand" href="/"><Image className="brand-logo" src="/logo.png" alt="ForexMasterPro logo" width={38} height={38} />ForexMasterPro<span>FX</span></Link>
            <nav>
              <Link href="/academy">Academy</Link>
              <Link href="/strategy">Strategy</Link>
              <Link href="/results">Results</Link>
              <Link href="/journal">Journal</Link>
              <Link href="/reviews">Reviews</Link>
              <Link href="/replay">Replay</Link>
              <Link href="/programme">Programme</Link>
              <Link href="/hub">Premium Hub</Link>
              <Link href="/pricing">Go Premium</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site">
          <p>ForexMasterProFX — Learn. Practise. Track. Improve. No expensive courses. No signals. No unrealistic promises.</p>
          <p>Forex is high-risk; most retail traders lose money. Education only — no signals, no trade calls, no guaranteed returns. Past performance does not guarantee future results. Affiliate links: we may earn a commission if you sign up, at no extra cost to you.</p>
          <p><Link href="/partners">Partners</Link> · <Link href="/community">Community</Link> · <Link href="/pricing">Pricing</Link></p>
        </footer>
      </body>
    </html>
  );
}
