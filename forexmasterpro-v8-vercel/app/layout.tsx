import './globals.css';
import Link from 'next/link';
import type { ReactNode } from 'react';
import SiteNav from '@/components/SiteNav';
import ProgressSync from '@/components/ProgressSync';

export const metadata = {
  title: 'ForexMasterProFX — Know Your Edge Before You Trade',
  description: 'One strategy. One trade a day. No signals. No hype. Free forex education, a personal trading journal, and a Premium trader development community.',
  icons: { icon: '/favicon.png' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <ProgressSync />
        <header className="site">
          <SiteNav />
        </header>
        <main>{children}</main>
        <footer className="site">
          <p>ForexMasterProFX — Learn for free. Trade independently. Grow together. No expensive courses. No signals. No unrealistic promises.</p>
          <p>Forex is high-risk; most retail traders lose money. Education only — no signals, no trade calls, no guaranteed returns. Past performance does not guarantee future results. Affiliate links: we may earn a commission if you sign up, at no extra cost to you.</p>
          <p>
            <Link href="/start-here">Start Here</Link> · <Link href="/academy">Academy</Link> ·{' '}
            <Link href="/strategy">Strategy</Link> · <Link href="/journal">Journal</Link> ·{' '}
            <Link href="/brokers">Brokers</Link> · <Link href="/prop-firms">Prop Firms</Link> ·{' '}
            <Link href="/tools">Tools</Link> · <Link href="/partners">Partners</Link> ·{' '}
            <Link href="/community">Community</Link> · <Link href="/about">About Neal</Link> ·{' '}
            <Link href="/pricing">Pricing</Link>
          </p>
        </footer>
      </body>
    </html>
  );
}
