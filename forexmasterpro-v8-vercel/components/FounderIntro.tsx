import Link from 'next/link';

/**
 * Founder introduction — Neal's own words, supplied by him on
 * 15 Dec 2026 ("it's a bit more me"). Verbatim; the compact
 * homepage version excerpts his paragraphs only.
 */
export default function FounderIntro({ variant = 'compact' }: { variant?: 'compact' | 'full' }) {
  if (variant === 'compact') {
    return (
      <section className="card founder-card">
        <p className="section-eyebrow founder-eyebrow">Meet the founder</p>
        <h2>Trader, Business Owner and Professional Overthinker</h2>
        <p>
          I’m Neal, a dad of two from Plymouth, a business owner and a trader who’s
          spent far too much time staring at candlestick charts.
        </p>
        <p>
          I’m not a millionaire living in Dubai. I haven’t got a Lamborghini parked
          outside, and I’m certainly not going to tell you that you can turn £100
          into £10,000 by next Thursday.
        </p>
        <p>That’s why I created ForexMasterProFX.</p>
        <p>
          I wanted to build the sort of website I wish I’d had when I first started
          trading. Somewhere that explains things properly, tells you what tools you
          actually need, shows you how to put everything together and doesn’t try to
          sell you a different miracle strategy every five minutes.
        </p>
        <p>
          My approach is built around simplicity, discipline and one structured
          trading strategy.
        </p>
        <p>
          One strategy. One trade a day. And occasionally, the hardest trade of all
          — no trade whatsoever.
        </p>
        <p>
          Let’s make trading a little less complicated — and hopefully a lot less
          lonely.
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
        I’m Neal, a dad of two from Plymouth, a business owner and a trader who’s
        spent far too much time staring at candlestick charts.
      </p>
      <p>
        I’m not a millionaire living in Dubai. I haven’t got a Lamborghini parked
        outside, and I’m certainly not going to tell you that you can turn £100 into
        £10,000 by next Thursday.
      </p>
      <p>
        Like most traders, I’ve experienced the excitement of winning, the
        frustration of losing and that wonderful moment when you close a trade only
        to watch the market immediately go in the direction you originally predicted.
      </p>
      <p>
        I’ve explored different strategies, indicators, trading platforms and prop
        firms. And the more I’ve learned, the more I’ve realised that trading
        doesn’t necessarily need to be complicated. We’re often quite capable of
        complicating it ourselves.
      </p>
      <p>That’s why I created ForexMasterProFX.</p>
      <p>
        I wanted to build the sort of website I wish I’d had when I first started
        trading. Somewhere that explains things properly, tells you what tools you
        actually need, shows you how to put everything together and doesn’t try to
        sell you a different miracle strategy every five minutes.
      </p>
      <p>
        My approach is built around simplicity, discipline and one structured
        trading strategy.
      </p>
      <p>
        One strategy. One trade a day. And occasionally, the hardest trade of all —
        no trade whatsoever.
      </p>
      <p>
        I’m also building a community where people can ask questions without feeling
        stupid, share their experiences without pretending they’re always winning, and
        develop their skills alongside other like-minded traders.
      </p>
      <p>
        I’m not here to pretend I’ve mastered every aspect of trading. I’m still
        learning, still refining my approach and still occasionally reminding myself
        to practise what I preach.
      </p>
      <p>
        But if I can help you avoid some of the mistakes I’ve made along the way,
        then building this platform will have been worthwhile.
      </p>
      <p>Welcome to ForexMasterProFX.</p>
      <p>
        Let’s make trading a little less complicated — and hopefully a lot less
        lonely.
      </p>
      <p className="small muted">
        My experience is my own account, not a promise of returns. Forex is
        high-risk and most retail traders lose money.
      </p>
    </>
  );
}
