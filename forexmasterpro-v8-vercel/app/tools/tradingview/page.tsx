import Link from 'next/link';
import { ChartCandlestick } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';
import { AFFILIATE_DISCLOSURE, getPartner, partnerUrl } from '@/lib/affiliates';
import { RISK_WARNING } from '@/lib/data';

export const metadata = {
  title: 'Setting Up TradingView — ForexMasterProFX',
  description:
    'A friendly step-by-step guide to setting up your TradingView workspace for the Sydney breakout strategy: EUR/USD, 5-minute candles, chart timezone, drawing the range, saving your layout and practising with Bar Replay. The free plan is enough to start.',
};

export default function TradingViewGuide() {
  const tradingView = getPartner('tradingview');

  return (
    <>
      <SectionHeader
        icon={ChartCandlestick}
        eyebrow="Tools tutorial"
        title="Setting Up Your Professional Trading Workspace"
        sub="TradingView is where Neal does his chart analysis. This guide gets your EUR/USD chart set up the same simple way — free plan first, no paid subscription required."
      />

      <p>
        A &ldquo;professional&rdquo; workspace is not about expensive software. It is
        about a clean chart, set up the same way every day, so you can follow the
        rules without fighting your tools. TradingView is the charting platform Neal
        genuinely uses for analysis and historical practice, and the free plan is
        plenty to learn on.
      </p>
      <p>
        <a
          className="btn"
          href={partnerUrl(tradingView)}
          target="_blank"
          rel="noopener noreferrer sponsored"
        >
          Set Up Your TradingView Account
        </a>{' '}
        <a className="btn secondary" href="#setup-steps">
          Skip to the setup steps
        </a>
      </p>
      <p className="disclosure">{AFFILIATE_DISCLOSURE}</p>

      <h2 id="setup-steps">Step by step</h2>
      <ol className="tutorial-steps">
        <li>
          <h3>Create your account</h3>
          <p>
            Head to TradingView and create a free account. You do not need a paid
            plan to follow this guide or to learn the strategy — start free, and only
            ever consider paying if you later find a specific feature you genuinely
            need. Check TradingView&apos;s own site for their current plans, as
            pricing and features change over time.
          </p>
        </li>
        <li>
          <h3>Open an EUR/USD chart</h3>
          <p>
            Use the symbol search at the top of the chart and open{' '}
            <strong>EUR/USD</strong> — the one pair our strategy trades. One pair,
            learned properly, beats five pairs traded badly. You may see EUR/USD
            offered by several data providers; any major feed is fine for learning
            and practice.
          </p>
        </li>
        <li>
          <h3>Set the 5-minute timeframe</h3>
          <p>
            Choose the <strong>5-minute</strong> timeframe. That is the timeframe the
            strategy confirms on: we wait for a 5-minute candle to close outside the
            Sydney range with a body break — the body of the candle, not just a wick,
            closing beyond the range high or low. No close, no trade.
          </p>
        </li>
        <li>
          <h3>Set your chart timezone — and keep it consistent</h3>
          <p>
            In the chart settings, set the timezone deliberately rather than leaving
            whatever the default happens to be. This matters more than most beginners
            realise: trading sessions are defined by clock times, so the timezone
            your chart displays decides where session boundaries appear on your
            screen. If your chart timezone and your session indicator disagree, the
            range you are looking at may not be the range you think it is. Pick a
            timezone, understand what it means for the sessions you are watching, and
            keep it consistent — and remember that daylight-saving clock changes can
            shift how sessions line up during the year.
          </p>
        </li>
        <li>
          <h3>Get comfortable with candlesticks</h3>
          <p>
            Each 5-minute candle tells a small story: where price opened, how far it
            travelled up and down (the wicks), and where it closed (the body). For
            our strategy, the close is the part that matters — a wick poking outside
            the range is not a breakout, but a candle body closing outside it is the
            confirmation we wait for. If candles are new to you, our free Academy
            lesson{' '}
            <Link href="/academy/candlestick-anatomy">Candlestick anatomy</Link>{' '}
            walks through open, high, low and close in plain English.
          </p>
        </li>
        <li>
          <h3>Learn the drawing tools — horizontal lines first</h3>
          <p>
            You only need one drawing tool to begin with: the{' '}
            <strong>horizontal line</strong>. Place one at the Sydney session high
            and one at the session low, and you have marked the range yourself. Doing
            it by hand is a brilliant way to learn what the range actually is, even
            if you later use an indicator to draw it for you.
          </p>
        </li>
        <li>
          <h3>Save your layout</h3>
          <p>
            Once your chart looks right — EUR/USD, 5-minute candles, your timezone,
            your lines — save the layout so it is waiting for you, identical, every
            morning. Same chart, same rules, every time. That consistency is the
            whole point of a mechanical strategy.
          </p>
        </li>
        <li>
          <h3>Add indicators (keep it minimal)</h3>
          <p>
            The Indicators menu at the top of the chart is where you add tools like
            the LuxAlgo Sessions indicator Neal uses to draw the Sydney range. Resist
            the urge to cover your chart in indicators — for this strategy, the range
            is the setup. Our{' '}
            <Link href="/tools/luxalgo-sessions">LuxAlgo Sessions tutorial</Link>{' '}
            shows you how to add and configure it, and how to draw the range manually
            instead.
          </p>
        </li>
        <li>
          <h3>Practise with Bar Replay</h3>
          <p>
            Bar Replay lets you rewind the chart to a past date and play it forward
            candle by candle, without seeing what happens next. It is one of the best
            free practice tools there is: mark the Sydney range, wait for the
            confirming close (or the no-trade day), and record what the rules would
            have done. Historical practice builds the routine before real money — or
            a prop firm evaluation — is ever involved. Remember that past performance
            does not guarantee future results; replay is for building discipline, not
            for proving you will win.
          </p>
        </li>
      </ol>

      <h2>Free plan or paid plan?</h2>
      <p>
        Honestly? <strong>Start free.</strong> A paid plan is not required for
        beginners, and it is certainly not required to learn this strategy. Paid
        plans generally offer things like more charts and layouts open at once, more
        indicators per chart, and longer or more detailed historical data — useful
        conveniences for some traders, but none of them will make a trade decision
        for you, and none of them replace following the rules. We will not quote
        prices here because they change: check TradingView for their current plans
        and decide with fresh information. If you never pay for charting and simply
        trade one pair well, you are doing it right.
      </p>
      <p>
        One more thing worth knowing: you will see TradingView charts embedded on
        websites — including, from time to time, educational sites like this one.
        Those embedded widgets are handy for a quick look, but they do not replace
        the full TradingView workspace. For marking ranges, saving layouts, adding
        indicators and using Bar Replay, you want your own chart, set up as above.
      </p>
      <p>
        <a
          className="btn"
          href={partnerUrl(tradingView)}
          target="_blank"
          rel="noopener noreferrer sponsored"
        >
          Set Up Your TradingView Account
        </a>
      </p>
      <p className="disclosure">{AFFILIATE_DISCLOSURE}</p>

      <p className="warn">{RISK_WARNING}</p>

      <CommunityInvite line="Need help setting up your charts?" />

      <NextStep
        title="Next: draw the Sydney range"
        text="With your chart ready, the next step is marking the Sydney session range — with the LuxAlgo Sessions indicator Neal uses, or by hand with two horizontal lines."
        href="/tools/luxalgo-sessions"
        cta="Open the LuxAlgo Sessions tutorial"
      />
    </>
  );
}
