import Link from 'next/link';
import { Sunrise } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import CommunityInvite from '@/components/CommunityInvite';
import NextStep from '@/components/NextStep';
import { getPartner, partnerUrl } from '@/lib/affiliates';
import { RISK_WARNING } from '@/lib/data';

export const metadata = {
  title: 'LuxAlgo Sessions Tutorial — ForexMasterProFX',
  description:
    'How to set up the Sydney breakout strategy using LuxAlgo Sessions on TradingView: find and add the indicator, configure the session display, handle timezones and daylight saving, identify the session high and low — plus the free manual alternative.',
};

export default function LuxAlgoSessionsGuide() {
  const luxAlgo = getPartner('luxalgo');

  return (
    <>
      <SectionHeader
        icon={Sunrise}
        eyebrow="Tools tutorial"
        title="How to Set Up the Sydney Breakout Strategy Using LuxAlgo Sessions"
        sub="LuxAlgo Sessions is the indicator Neal uses to draw the Sydney session range on his TradingView chart. Here is how to add it, configure it sensibly, and read what it shows you."
      />

      <p>
        Our whole strategy starts with one simple picture: the high and low of the
        Sydney session, marked clearly on an EUR/USD chart. Price either breaks out
        of that range with a confirming 5-minute candle close, or it doesn&apos;t —
        and if it hasn&apos;t broken by 12:00 UK time, it is a no-trade day and we
        walk away. LuxAlgo Sessions simply draws that range for you, so the lines
        are in the same place every morning and there is no squinting or guesswork.
      </p>
      <p>
        <strong>
          A visual aid, not a buy or sell signal — it does not predict direction.
        </strong>{' '}
        The indicator draws a box. The rules decide what, if anything, you do about
        it. Keep that distinction clear and the tool will serve you well.
      </p>

      <h2>Step by step</h2>
      <ol className="tutorial-steps">
        <li>
          <h3>Start from your TradingView chart</h3>
          <p>
            Open your saved EUR/USD chart on the 5-minute timeframe. If you have not
            set that up yet, our{' '}
            <Link href="/tools/tradingview">TradingView setup guide</Link> takes you
            through it first — including setting your chart timezone, which matters a
            lot for sessions (more on that below).
          </p>
        </li>
        <li>
          <h3>Find the indicator</h3>
          <p>
            Open the <strong>Indicators</strong> menu at the top of the chart and use
            the search box to look for the LuxAlgo Sessions indicator. TradingView
            hosts a large library of community and built-in indicators, so take a
            moment to make sure you are selecting the right one. If you are not sure
            whether you have access to it, check the official LuxAlgo site for
            current availability before you go any further.
          </p>
          <p>
            <a
              className="btn secondary"
              href={partnerUrl(luxAlgo)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit LuxAlgo (official site)
            </a>
          </p>
        </li>
        <li>
          <h3>Add it to your chart</h3>
          <p>
            Select the indicator to add it to your EUR/USD chart. You should see
            session ranges drawn over the price action. Do not worry if it looks busy
            at first — the next step is tidying it up so the Sydney range is the one
            thing that stands out.
          </p>
        </li>
        <li>
          <h3>Configure the session display</h3>
          <p>
            Open the indicator&apos;s settings and configure the session display so
            that the Sydney session is clearly visible: its high and low should be
            easy to read at a glance, without other sessions cluttering the chart.
            How you style it — colours, labels, shading — is personal preference;
            what matters is that you can identify the Sydney range instantly and
            consistently, every single morning. Keep it simple. A chart you have to
            decode is a chart you will misread under pressure.
          </p>
        </li>
        <li>
          <h3>Understand timezone and daylight saving</h3>
          <p>
            This is the step beginners skip, and it is the one that quietly causes
            the most confusion. Sessions happen at particular times in particular
            places, but your chart displays time according to the timezone you have
            set. Change the chart timezone and the session appears at a different
            place on your screen — the market has not moved, only your clock has.
            On top of that, daylight-saving clock changes mean the relationship
            between, say, Sydney time and UK time is not fixed all year round:
            sessions can appear to shift relative to your local clock when clocks go
            forward or back in either country.
          </p>
          <p>
            The practical answer is consistency. Keep your chart timezone set
            deliberately and leave it alone, make sure your indicator&apos;s session
            settings and your chart timezone agree with each other, and double-check
            the range around clock-change weekends rather than assuming yesterday&apos;s
            picture still applies. If the range on your chart ever looks wrong, check
            the timezone before you blame the strategy.
          </p>
        </li>
        <li>
          <h3>Identify the session high and low</h3>
          <p>
            With the Sydney session displayed, read off its two key levels: the{' '}
            <strong>highest price</strong> reached during the session and the{' '}
            <strong>lowest price</strong>. Those two levels are the range. Everything
            in the strategy hangs off them: a 5-minute candle closing outside the
            range with a body break confirms a breakout; the stop sits at the most
            recent defined swing back inside the range; the target is 1:2. If you
            cannot point at the high and low without hesitation, tidy the display
            until you can.
          </p>
        </li>
        <li>
          <h3>Save your layout</h3>
          <p>
            Save the chart layout with the indicator in place. Tomorrow morning you
            want the identical picture waiting for you — same pair, same timeframe,
            same range drawn the same way. Boring is good. Boring is what mechanical
            trading looks like.
          </p>
        </li>
      </ol>

      <h2>The free manual alternative</h2>
      <p>
        You do not need any indicator to trade this strategy, and there is a real
        argument for learning the manual way first. Using TradingView&apos;s
        horizontal line tool, draw one line at the highest price of the Sydney
        session and another at the lowest. That is the range — exactly the same two
        levels the indicator would show you. It takes about a minute, it costs
        nothing, and it teaches your eye what a session range actually looks like.
        Plenty of good traders would tell you to start there.
      </p>

      <h2>What you are watching for: three illustrative examples</h2>
      <p>
        The examples below are descriptions of how the rules apply, written to teach
        the method. They are illustrative — not records of historical trades, and not
        promises about what price will do.
      </p>
      <ul>
        <li>
          <strong>A valid breakout close.</strong> The Sydney range is marked, high
          and low. Later, a 5-minute candle closes above the range high with its
          body beyond the line — not just a wick poking through. That close is the
          confirmation. Under the rules, the trade is long, the stop sits at the
          most recent defined swing back inside the range, and the target is 1:2.
          If price then retraces back inside the range, that does not cancel the
          trade — the confirmation already happened, and the stop is there to do its
          job if the move fails.
        </li>
        <li>
          <strong>A false breakout (a wick is not a close).</strong> Price spikes
          above the range high, but the 5-minute candle closes back inside the
          range, leaving only a wick outside. That is not a confirmed breakout, so
          there is no trade. This is exactly why we wait for the close: wicks are
          price having a look; a body close is price committing. And when a
          confirmed breakout later fails and hits the stop, that is a normal,
          planned loss — false breakouts happen, which is why the stop exists and
          why it is one trade a day, maximum.
        </li>
        <li>
          <strong>A no-trade day.</strong> The range forms, and price simply never
          breaks out of it. By 12:00 UK time there has been no confirming close, so
          the day is done: no trade, no forcing it, no &ldquo;just one quick
          scalp&rdquo;. You log it in your journal as a no-trade day and get on with
          your life. Some of the best trading days are the ones where you do
          nothing.
        </li>
      </ul>
      <p>
        Notice what the indicator did in each example: it drew two lines. It did not
        say buy, it did not say sell, and it did not predict anything. A visual aid,
        not a buy or sell signal — the mechanical rules do the deciding, the same
        way every day.
      </p>

      <p className="warn">{RISK_WARNING}</p>

      <CommunityInvite line="Not sure you've configured your session range correctly?" />

      <NextStep
        title="Now learn the full strategy rules"
        text="With the range on your chart, read the complete Sydney breakout rules — confirmation, stop, 1:2 target and the no-trade cutoff — exactly as Neal trades them."
        href="/strategy"
        cta="Read the Sydney breakout strategy"
      />
    </>
  );
}
