import Link from 'next/link';

/**
 * Founder introduction — Neal McEvoy, in his own facts only.
 * He approved using his name on 15 Dec 2026. Profitability is presented
 * as his own account with risk context, never as a promise of returns.
 */
export default function FounderIntro({ variant = 'compact' }: { variant?: 'compact' | 'full' }) {
  if (variant === 'compact') {
    return (
      <section className="card founder-card">
        <p className="section-eyebrow founder-eyebrow">Meet the founder</p>
        <h2>I&apos;m Neal McEvoy — and I learned this the expensive way.</h2>
        <p>
          I&apos;ve been trading for about seven or eight years. I started with no
          experience at all, paid thousands for courses and consumed everything the
          internet threw at me. The problem was bouncing from one thing to the next,
          never sticking with one strategy. When you see opportunities everywhere,
          you end up confused and inconsistent.
        </p>
        <p>
          What changed things was picking <strong>one strategy</strong>, backtesting it
          properly, learning <strong>one pair</strong> and how it moves, then following
          the rules blindly. Once you have your edge, that&apos;s your edge — it&apos;s
          adding bits and pieces that makes you lose. It took me a long time, and
          it&apos;s only in the last year I&apos;ve become profitable. This strategy is
          what got me here.
        </p>
        <p>
          Everything I learned is in the free Academy. And if you want help with the
          psychology and accountability side, come and join me in the community —
          I&apos;ll personally help you along your journey.
        </p>
        <p>
          <Link href="/about">Read my story →</Link>
        </p>
        <p className="small muted">
          My experience is my own account, not a promise of returns. Forex is
          high-risk and most retail traders lose money.
        </p>
      </section>
    );
  }

  return (
    <>
      <p>
        I&apos;m <strong>Neal McEvoy</strong>, and I built ForexMasterProFX because
        it&apos;s the thing I wish had existed when I started.
      </p>
      <h2>Seven or eight years, and a lot of expensive lessons</h2>
      <p>
        I came into trading with no experience at all. Like a lot of people, I paid
        thousands for courses and consumed a huge amount of internet knowledge —
        videos, forums, indicators, strategies, you name it. I was learning plenty,
        but I wasn&apos;t getting anywhere.
      </p>
      <p>
        The problem, looking back, was simple: I bounced from one thing to the next
        and never stuck with one strategy long enough to find out whether it worked.
        When you&apos;re looking at the charts that way, you see opportunities
        everywhere — and that&apos;s what confuses everybody. Every setup looks
        tradeable, every loss feels like a reason to change the rules, and you never
        build a process you can actually measure.
      </p>
      <h2>One strategy. One pair. Followed blindly.</h2>
      <p>
        What finally worked was doing the opposite. Pick one strategy. Backtest it
        properly, so you know its numbers — wins, losses, losing streaks and all.
        Learn one pair, EUR/USD, and how it actually moves. Then follow the rules
        blindly, because once you have your edge, that <em>is</em> your edge in the
        market. It&apos;s when you start adding bits and pieces — an extra indicator
        here, a gut-feeling override there — that you lose.
      </p>
      <p>
        That&apos;s where the Sydney breakout came from: one mechanical setup, one
        trade a day, the same rules every time, and a diary that tells the truth
        whether the day was a win or a loss. It took me a long time to get here, and
        it&apos;s only in the last year that I&apos;ve become profitable. This strategy
        is what helped me make that change. That&apos;s my own account of my trading,
        not a promise that anyone else will get the same results — forex is high-risk
        and most retail traders lose money.
      </p>
      <h2>Why everything here is free</h2>
      <p>
        The knowledge side of trading shouldn&apos;t cost thousands. So the Academy,
        the strategy, the backtesting results and the journal are completely free —
        with those, you can learn exactly what I learned and test it for yourself.
      </p>
      <p>
        Where most people actually struggle isn&apos;t knowledge, it&apos;s psychology
        and accountability: sticking to the plan on the boring days and the losing
        days. That&apos;s what the community is for. It&apos;s not about making a ton
        of money from memberships — the cost helps keep the community going, and in
        return I&apos;ll personally help you along your journey.
      </p>
      <p>
        Learn for free. Trade independently. Grow together. You don&apos;t have to
        figure everything out alone.
      </p>
    </>
  );
}
