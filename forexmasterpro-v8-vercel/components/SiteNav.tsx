'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, Menu, X } from 'lucide-react';

type NavItem = { href: string; label: string; blurb?: string };
type NavGroup = { label: string; items: NavItem[] };

const GROUPS: NavGroup[] = [
  {
    label: 'Learn',
    items: [
      { href: '/academy', label: 'Forex Academy', blurb: '44 free lessons, 4 stages' },
      { href: '/strategy', label: 'Our Strategy', blurb: 'The Sydney breakout, explained' },
      { href: '/results', label: 'Results', blurb: 'Honest backtesting, checkable' },
      { href: '/reviews', label: 'Trade Reviews', blurb: 'Daily diary, win or lose' },
      { href: '/replay', label: 'Replay Practice', blurb: 'Practise without risk' },
      { href: '/programme', label: '30-Day Programme', blurb: 'Structured development' },
    ],
  },
  {
    label: 'Trade',
    items: [
      { href: '/brokers', label: 'Forex Brokers', blurb: 'Choosing a broker, explained' },
      { href: '/prop-firms', label: 'Prop Firms', blurb: 'Evaluations without the hype' },
      { href: '/tools', label: 'Recommended Tools', blurb: 'TradingView, LuxAlgo, MT5' },
      { href: '/calculators', label: 'Calculators', blurb: 'Position size, expectancy, streaks' },
      { href: '/partners', label: 'Partners & Offers', blurb: 'Who we link to, and why' },
    ],
  },
];

export default function SiteNav() {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenGroup(null);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setOpenGroup(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const closeAll = () => {
    setOpenGroup(null);
    setMobileOpen(false);
  };

  return (
    <div className="nav" ref={navRef}>
      <Link className="brand" href="/" onClick={closeAll}>
        <Image className="brand-logo" src="/logo.png" alt="ForexMasterPro logo" width={38} height={38} />
        ForexMasterPro<span>FX</span>
      </Link>

      <nav className="nav-desktop" aria-label="Main">
        <Link href="/start-here" className="nav-start">Start Here</Link>
        <Link href="/academy">Academy</Link>
        <Link href="/strategy">Strategy</Link>
        {GROUPS.map((group) => (
          <div key={group.label} className="nav-group">
            <button
              type="button"
              className="nav-group-btn"
              aria-expanded={openGroup === group.label}
              aria-haspopup="true"
              onClick={() => setOpenGroup(openGroup === group.label ? null : group.label)}
            >
              {group.label}
              <ChevronDown size={15} className={openGroup === group.label ? 'chev chev-open' : 'chev'} aria-hidden="true" />
            </button>
            {openGroup === group.label && (
              <div className="nav-dropdown">
                {group.items.map((item) => (
                  <Link key={item.href} href={item.href} onClick={closeAll}>
                    <span className="nav-dropdown-label">{item.label}</span>
                    {item.blurb && <span className="nav-dropdown-blurb">{item.blurb}</span>}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
        <Link href="/journal">Journal</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/hub">Premium Hub</Link>
        <Link href="/pricing" className="nav-premium">Go Premium</Link>
      </nav>

      <button
        type="button"
        className="nav-burger"
        aria-expanded={mobileOpen}
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {mobileOpen && (
        <nav className="nav-mobile" aria-label="Main mobile">
          <Link href="/start-here" className="nav-mobile-start" onClick={closeAll}>Start Here — your roadmap</Link>
          <Link href="/academy" onClick={closeAll}>Forex Academy</Link>
          <Link href="/strategy" onClick={closeAll}>Our Strategy</Link>
          <Link href="/journal" onClick={closeAll}>Trading Journal</Link>
          <Link href="/dashboard" onClick={closeAll}>Your Dashboard</Link>
          <p className="nav-mobile-head">Learn</p>
          <Link href="/results" onClick={closeAll}>Results</Link>
          <Link href="/reviews" onClick={closeAll}>Trade Reviews</Link>
          <Link href="/replay" onClick={closeAll}>Replay Practice</Link>
          <Link href="/programme" onClick={closeAll}>30-Day Programme</Link>
          <p className="nav-mobile-head">Trade</p>
          <Link href="/brokers" onClick={closeAll}>Forex Brokers</Link>
          <Link href="/prop-firms" onClick={closeAll}>Prop Firms</Link>
          <Link href="/tools" onClick={closeAll}>Recommended Tools</Link>
          <Link href="/calculators" onClick={closeAll}>Calculators</Link>
          <Link href="/partners" onClick={closeAll}>Partners &amp; Offers</Link>
          <p className="nav-mobile-head">Community</p>
          <Link href="/community" onClick={closeAll}>Premium Community</Link>
          <Link href="/hub" onClick={closeAll}>Premium Members&apos; Hub</Link>
          <Link href="/pricing" className="nav-mobile-premium" onClick={closeAll}>Go Premium — £9.99/month</Link>
        </nav>
      )}
    </div>
  );
}
