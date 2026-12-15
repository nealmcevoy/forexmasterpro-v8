import type { Stage } from './types';

export const STAGE_2: Stage = {
  stage: 2,
  title: 'Understanding the Market',
  tagline: 'Learn to read what price has done — without pretending it tells you what happens next.',
  description:
    'Stage 2 teaches you to read charts honestly: candlesticks, timeframes, market structure, support and resistance, breakouts, volatility, economic news and indicators. The thread running through every lesson is the same — a chart is a record of past trades, not a prediction, and context matters more than any single pattern.',
  lessons: [
    {
      slug: 'reading-charts',
      title: 'Reading forex charts',
      summary: 'What line, bar and candlestick charts show, how to read their axes, and what a chart can never tell you.',
      minutes: 8,
      difficulty: 'Beginner',
      objectives: [
        'Read the price axis and time axis on any forex chart',
        'Explain the difference between line, bar and candlestick charts',
        'Describe what information each chart type hides as well as shows',
        'Explain why a chart records the past rather than predicting the future',
      ],
      sections: [
        {
          heading: 'A chart is a record, not a forecast',
          body: `Every forex chart is, at heart, a picture of trades that have already happened. Each point on it marks a price at which buyers and sellers actually agreed to deal at a particular moment. Nothing on the chart knows anything about tomorrow.

That sounds obvious, yet it is the single most useful thing to remember in this stage. When a chart looks as though it is "about to" do something, what you are really seeing is a pattern in past behaviour that *might* repeat — because traders, being human, often react in similar ways at similar prices. Might is the important word. The chart gives you evidence about what has tended to happen, never a promise about what will happen next.

Think of a chart like a weather station's logbook rather than a weather forecast. The logbook tells you it rained on the last three Tuesdays. That is a fact worth knowing. It does not mean it will rain next Tuesday, and anyone who sold you certainty on that basis would be misleading you. Trading works the same way: we study the record to make better-judged decisions, then we manage risk because the record cannot guarantee the outcome.

> A chart can tell you where price has been, how fast it moved, and where traders reacted before. It cannot tell you where price is going. Any method that forgets this will eventually be taught otherwise by the market.`,
        },
        {
          heading: 'The two axes: price and time',
          body: `Every chart you will use has the same basic layout. The **vertical axis**, usually on the right-hand side, shows price. On a EUR/USD chart, higher up means a higher price — the euro buying more dollars — and lower down means a lower price. Prices are quoted to several decimal places, so 1.0850 sits above 1.0800, which sits above 1.0750.

The **horizontal axis** along the bottom shows time, running from older on the left to the most recent price on the right. The right-hand edge of the chart is "now": the latest traded price, updating as new trades happen. Everything to the left of it is history.

Two habits will save you confusion from day one:

- Always check the price scale before judging a move. A charting platform automatically stretches or squeezes the vertical axis to fit the visible data, so a gentle 20-pip drift can be made to look like a cliff edge simply by zooming in. The picture changes; the pips do not.
- Always check the time scale. A dramatic-looking slope might represent ten minutes or ten days, and those are very different events. We cover timeframes properly in [[link:/academy/chart-timeframes|Chart timeframes]].

A useful analogy is a map. A map of your street and a map of the whole country can both show your house, but the scale changes what the picture means. Charts behave identically: same market, different scale, different impression. Reading the axes first is how you avoid being fooled by the drawing.`,
        },
        {
          heading: 'Line charts: the simplest view',
          body: `A **line chart** joins together one price from each time period — usually the closing price — with a continuous line. If you are looking at hourly periods, the line connects each hour's closing price to the next.

Line charts are excellent for seeing the overall shape of a move: is price broadly climbing, falling, or drifting sideways? With the detail stripped away, the broad direction often becomes clearer. Many experienced traders flick to a line chart precisely because it removes noise and temptation.

The cost of that simplicity is everything the line leaves out. It does not show how high or low price travelled *within* each period. Suppose, purely as an illustration, EUR/USD opened an hour at 1.0850, spiked up to 1.0920, then fell back to close at 1.0855. The line chart would show a nearly flat hour. A trader whose stop loss sat at 1.0900, however, would have had a very eventful hour indeed. The line chart hides the journey and shows only the destination.`,
        },
        {
          heading: 'Bar and candlestick charts: the full story of each period',
          body: `**Bar charts** and **candlestick charts** show four prices for every period: the open, the high, the low and the close. A bar is drawn as a vertical line from low to high, with a small tick on the left marking the open and a small tick on the right marking the close. A candlestick shows exactly the same four prices, but draws a thick **body** between the open and close, with thin **wicks** (also called shadows) reaching to the high and low.

Because the information is identical, choosing between bars and candles is mostly a matter of readability. Candlesticks are far more popular today because the body makes the direction of each period obvious at a glance: a candle that closed higher than it opened is usually coloured green or white, and one that closed lower is usually red or black. We dissect candles properly in the next lesson, [[link:/academy/candlestick-anatomy|Candlestick anatomy]].

| Chart type | Shows | Hides | Good for |
| Line | Closing prices joined up | Highs and lows within each period | Seeing the broad direction |
| Bar | Open, high, low, close | Nothing, but harder to read quickly | Detail without colour |
| Candlestick | Open, high, low, close | Nothing | Detail that is easy to read |

One honest limitation applies to all three: none of them shows *why* price moved, how many traders were involved, or how much volume changed hands. In spot forex there is no single central exchange recording every trade, so the volume figures some platforms display are only that broker's own activity, not the whole market's. A chart shows the footprints; it does not show the feet.`,
        },
        {
          heading: 'What a chart can and cannot tell you',
          body: `Used well, a chart tells you a great deal: the current price, the direction and speed of recent movement, where price has repeatedly turned around before, how volatile conditions have been, and whether the market is trending or ranging. That is plenty to build a sensible, mechanical plan around — it is, in fact, all our own strategy uses.

What it cannot do is remove uncertainty. Two traders can look at the same chart and reasonably disagree, and both can be wrong by lunchtime. This is not a flaw in charts; it is the nature of a market made of millions of independent decisions, many driven by news that has not happened yet.

So the skill you are building in this stage is not fortune-telling. It is accurate description: being able to say, precisely and without wishful thinking, what price has done and where it sits relative to levels that mattered before. Description first, decisions second, and risk management always — because the chart's silence about the future is permanent.`,
        },
      ],
      commonMistakes: [
        'Treating a chart pattern as a prediction rather than a description of past behaviour.',
        'Judging the size of a move by how steep it looks, without checking the price and time scales.',
        'Using a line chart and assuming price never travelled beyond the line during each period.',
        'Forgetting that the right-hand edge is the only live price — everything else is history.',
      ],
      exercise:
        'Open a demo account chart of EUR/USD and switch between line, bar and candlestick views of the same period. For one hour that looks calm on the line chart, note its actual high and low on the candlestick chart, and write down how many pips of movement the line chart hid from you.',
      keyTakeaways: [
        'A chart records past trades; it does not predict future prices.',
        'Price runs up the vertical axis and time along the horizontal axis — always check both scales.',
        'Line charts show closes only; bar and candlestick charts show open, high, low and close.',
        'Platforms rescale charts automatically, so steepness alone means nothing.',
        'Accurate description of what price has done is the foundation of every later lesson.',
      ],
      related: ['candlestick-anatomy', 'chart-timeframes', 'pips-and-pip-values'],
    },
    {
      slug: 'candlestick-anatomy',
      title: 'Candlestick anatomy',
      summary: 'Open, high, low and close explained — what a candle body and its wicks really tell you.',
      minutes: 9,
      difficulty: 'Beginner',
      objectives: [
        'Identify the open, high, low and close on any candlestick',
        'Explain what the body and wicks represent',
        'Distinguish bullish from bearish candles and say what long wicks suggest',
        'Explain how the chart timeframe decides what period each candle covers',
      ],
      sections: [
        {
          heading: 'Four prices in one shape',
          body: `A candlestick summarises one fixed period of trading — five minutes, one hour, one day, depending on your chart settings — using four prices:

- **Open**: the first price traded in the period.
- **Close**: the last price traded in the period.
- **High**: the highest price traded in the period.
- **Low**: the lowest price traded in the period.

The thick part of the candle, the **body**, spans from the open to the close. The thin lines sticking out of the body, the **wicks** (or shadows), reach from the body to the high and the low. The diagram below labels each part on both a rising and a falling candle.

[[diagram:candlestick-anatomy]]

Here is a worked example with illustrative prices. Suppose a one-hour EUR/USD candle opens at 1.0850, rises as high as 1.0875, dips as low as 1.0845, and closes at 1.0870. The body runs from 1.0850 to 1.0870, which is 20 pips tall. The upper wick runs from the close at 1.0870 to the high at 1.0875, just 5 pips. The lower wick runs from the open at 1.0850 down to the low at 1.0845, also 5 pips. The whole candle, low to high, covers 30 pips — yet the net result of the hour was a rise of 20 pips. That difference between the journey and the result is exactly what candles let you see.`,
        },
        {
          heading: 'Bullish and bearish candles',
          body: `If the close is above the open, buyers finished the period in control and the candle is called **bullish** — usually coloured green or white, with the open at the bottom of the body and the close at the top. If the close is below the open, sellers finished in control and the candle is **bearish** — usually red or black, with the open at the top of the body and the close at the bottom.

The words come from old market imagery: a bull thrusts its horns upward, a bear swipes its paws downward. You will meet "bulls" and "bears" throughout trading writing, meaning simply buyers and sellers.

Colour schemes vary between platforms, and some traders use plain black and white to avoid emotional reactions to red and green. What matters is not the colour but the relationship: where the period started, where it ended, and how far it travelled in between. A small body means open and close were close together — neither side achieved much. A large body means one side dominated the period from start to finish. Comparing body size with the candles around it is more informative than judging one candle in isolation: a body twice the size of its neighbours records an unusually decisive period, whatever its colour.`,
        },
        {
          heading: 'What wicks suggest',
          body: `Wicks record prices that were visited but not held. A long **lower wick** means price fell a long way during the period but recovered before the close — sellers pushed, and buyers pushed back harder. A long **upper wick** means the opposite: price rose, then was sold back down before the period ended.

Notice the careful wording: wicks *suggest* rejection of those prices; they do not prove anything about the next period. A long lower wick after a long fall might mark exhausted sellers, or it might simply be a pause before the fall resumes. The same shape means different things in different places, which is why the next lesson, [[link:/academy/candlestick-formations|Candlestick formations and their limitations]], spends so much time on context.

What wicks unquestionably do is warn you about risk. If recent candles have wicks of 15 or 20 pips, then price routinely travels that far beyond where it settles. A stop loss placed only 8 pips away in those conditions is likely to be touched by ordinary movement, even if your overall idea about direction proves correct. Reading wicks is therefore as much about placing stops sensibly as it is about direction.`,
        },
        {
          heading: 'The timeframe decides what a candle is',
          body: `A candle has no fixed meaning until you know its timeframe. On a 5-minute chart, each candle covers five minutes of trading and a day contains hundreds of them. On a daily chart, each candle covers a whole trading day, and the same day appears as a single shape. The market has not changed — only the size of the slices you are cutting it into.

This has a practical consequence that catches beginners out. A dramatic-looking bullish candle on a 1-minute chart might represent a 4-pip wiggle, while a modest-looking daily candle might represent 80 pips. Always read a candle alongside its timeframe and the price axis, never by its shape alone.

It also explains a rule you will meet again in our strategy. Our confirmation is a **5-minute candle closing outside the Sydney range with its body beyond the level** — not merely a wick poking through. A wick shows price visited beyond the level and came back; a body close shows price finished the period out there and stayed. That distinction, wick versus body, is one of the most practically useful ideas in this whole stage, and it returns in [[link:/academy/breakouts-and-false-breakouts|Breakouts and false breakouts]].`,
        },
      ],
      commonMistakes: [
        'Reading a candle shape without checking its timeframe or the price scale.',
        'Assuming a long wick guarantees a reversal, rather than suggesting rejection that may or may not hold.',
        'Confusing the high and low with the open and close — the wick tips are the extremes, the body edges are open and close.',
        'Treating one bullish candle as a reason to buy, with no regard for where it formed.',
      ],
      exercise:
        'On a demo EUR/USD chart, pick any completed hourly candle and write down its open, high, low and close. Calculate the body size in pips, the upper and lower wick sizes, and the full high-to-low range. Then check: does the body or the wicks tell the more interesting story about that hour?',
      keyTakeaways: [
        'Each candle shows open, high, low and close for one fixed period.',
        'The body spans open to close; wicks reach to the high and low.',
        'Close above open is bullish; close below open is bearish.',
        'Long wicks suggest prices were visited and rejected — a clue, not a guarantee.',
        'The timeframe decides what period a candle covers, so shape without scale means little.',
      ],
      related: ['reading-charts', 'candlestick-formations', 'breakouts-and-false-breakouts'],
    },
    {
      slug: 'candlestick-formations',
      title: 'Candlestick formations and their limitations',
      summary: 'Doji, engulfing and pin bars explained honestly — why context matters more than the pattern, and why patterns fail.',
      minutes: 10,
      difficulty: 'Intermediate',
      objectives: [
        'Recognise a doji, an engulfing candle and a pin bar',
        'Explain why the same formation means different things in different places',
        'Describe why candlestick patterns fail often and never predict',
        'Explain why our strategy uses a body close instead of pattern-spotting',
      ],
      sections: [
        {
          heading: 'Three formations worth recognising',
          body: `Candlestick formations are named shapes, or short sequences of shapes, that traders have catalogued over centuries. You do not need the full catalogue — much of it is folklore with impressive names. Three are genuinely worth recognising, mainly because other traders watch them and because they describe real shifts in behaviour within a period.

A **doji** is a candle whose open and close are almost identical, leaving a tiny or non-existent body with wicks either side. It records indecision: price travelled, but finished where it started, with neither buyers nor sellers achieving anything net. A doji in the middle of nowhere means very little. A doji after a long, strong climb at least tells you the climb paused.

An **engulfing** candle has a body that completely covers the previous candle's body. A bullish engulfing candle opens below the previous close and closes above the previous open, so buyers have not just halted the fall but undone the previous period entirely. The bearish version is the mirror image. Of the three formations here, engulfing shows the clearest change of control within the periods themselves.

A **pin bar** (closely related to the older "hammer" shape) has a small body at one end and one very long wick. A pin bar with a long lower wick shows price was driven down and then bought back up strongly before the close. Traders often read it as rejection of the lower prices.`,
        },
        {
          heading: 'Context matters more than the pattern',
          body: `Here is the part the glossy pattern charts leave out: the identical shape can be significant, meaningless, or actively misleading depending on where it appears.

Consider a bullish pin bar with a long lower wick. If it forms after a sustained fall, right at a price level where the market turned around twice before, it tells a coherent story — sellers tried to push through a known floor and were rejected. If the same shape forms in the middle of a sideways drift, at a price with no history, it tells you almost nothing; wicks like that happen constantly in ranging markets. And if it forms during a violent news spike, it may record nothing more than a moment of chaos.

Before giving any formation weight, ask three questions:

- **Where did it form?** At a meaningful level, or in open space?
- **What came before it?** A strong trend, a long range, a news spike?
- **How big is it?** A formation spanning 6 pips on a quiet afternoon is not the same event as one spanning 60 pips, even if the shapes match.

A formation is best thought of as a sentence fragment. On its own it is ambiguous; the surrounding paragraph — trend, level, volatility — is what gives it meaning.`,
        },
        {
          heading: 'Why patterns fail, and fail often',
          body: `It is worth being blunt: candlestick patterns fail regularly, and no pattern predicts the future. There are honest reasons for this.

First, a pattern is a description of the past few periods, compressed into a shape. The forces that will move price next — economic data, central bank comments, large orders from institutions — are not contained in that shape. Second, patterns are easy to spot in hindsight and much harder in real time: on a finished chart your eye is drawn to the pin bar that worked, while the three similar pin bars that failed nearby barely register. That selective memory makes patterns feel far more reliable than they are. Third, the more popular a pattern becomes, the more traders place orders around it, which changes the behaviour it was supposed to describe.

None of this makes formations useless. They are a compact language for describing shifts in short-term control, and a well-placed engulfing candle at a well-chosen level is real information. But information is not certainty. Anyone who treats a doji as a guarantee of reversal will donate money to the market until the lesson lands.

> If a pattern looks perfect, check what you are ignoring: the trend it is fighting, the level it is nowhere near, and the similar patterns nearby that failed.`,
        },
        {
          heading: 'How our strategy sidesteps pattern-spotting',
          body: `Our own approach deliberately avoids asking "is that a pin bar?" altogether. The Sydney breakout strategy, covered in full in [[link:/academy/the-sydney-breakout-strategy|The Sydney breakout strategy]], uses one mechanical confirmation: a 5-minute candle **closing** outside the Sydney session range with its **body** beyond the level. A wick poking through does not count, however dramatic it looks, and there is no catalogue of shapes to memorise or argue about.

That choice is about removing discretion. Two people looking at the same chart will sometimes disagree about whether a candle is a "proper" pin bar — how long must the wick be, how small the body? Nobody disagrees about whether a candle closed above a line. A rule that can be applied identically every day can be tested honestly over hundreds of trades, which is how you find out whether it actually has an edge. A rule that depends on eyeballing shapes cannot be tested cleanly, because the eyeballing changes with mood.

This is a general principle worth carrying through the Academy: prefer rules you could explain to a stranger and have them apply exactly as you do. Formations can inform your understanding of the market; mechanical rules are what you can actually verify.`,
        },
      ],
      commonMistakes: [
        'Trading every doji or pin bar wherever it appears, regardless of trend or level.',
        'Remembering the patterns that worked and forgetting the identical ones that failed.',
        'Treating a pattern as a prediction rather than a description of recent behaviour.',
        'Arguing with yourself about whether a candle "counts" as a pattern instead of using a rule with a clear yes or no.',
      ],
      exercise:
        'On a demo EUR/USD chart, find three pin bars or engulfing candles from the past week. For each one, write down where it formed, what the trend was before it, and what price actually did over the following ten candles. Note honestly how many of the three "worked".',
      keyTakeaways: [
        'A doji shows indecision, an engulfing candle shows a change of control, and a pin bar shows rejection of extreme prices.',
        'Where a formation forms matters more than the shape itself.',
        'Patterns fail often and never predict; hindsight makes them look better than they are.',
        'Our strategy replaces pattern-spotting with one mechanical rule: a 5-minute body close beyond the level.',
        'Rules that can be applied identically every time can be tested; eyeballed shapes cannot.',
      ],
      related: ['candlestick-anatomy', 'breakouts-and-false-breakouts', 'the-sydney-breakout-strategy'],
    },
    {
      slug: 'chart-timeframes',
      title: 'Chart timeframes',
      summary: 'From one minute to one month: the same market through different lenses, and why we confirm on 5-minute candles.',
      minutes: 8,
      difficulty: 'Beginner',
      objectives: [
        'List the common chart timeframes and what period each candle covers',
        'Explain how the same market can look calm and chaotic at once',
        'Distinguish noise from signal across timeframes',
        'Explain why our strategy confirms entries on 5-minute candles',
      ],
      sections: [
        {
          heading: 'One market, many lenses',
          body: `A **timeframe** is simply the period each candle on your chart represents. The common settings run from very short to very long:

| Timeframe | Each candle covers | Typical use |
| 1 minute (M1) | 1 minute | Very short-term trading, watching execution |
| 5 minutes (M5) | 5 minutes | Short-term entries and confirmation |
| 15 minutes (M15) | 15 minutes | Intraday structure |
| 1 hour (H1) | 1 hour | Intraday direction |
| 4 hours (H4) | 4 hours | Swing trading context |
| Daily (D1) | 1 trading day | Overall trend and major levels |
| Weekly / monthly | 1 week / 1 month | Long-term context |

Every one of these shows the *same* EUR/USD market. Nothing about the market changes when you click from H1 to M5; only the size of the slices changes. It is like looking at a coastline from a plane, then from a cliff, then through a magnifying glass at one rock pool. All three views are true. They answer different questions.

This is why two traders can honestly disagree about "the trend". One looking at a daily chart sees a steady climb over three weeks. Another looking at a 5-minute chart sees price falling for the last hour. Both are describing the record accurately — at different scales. Whenever someone states a market opinion, the useful follow-up question is always: on which timeframe?`,
        },
        {
          heading: 'Noise versus signal',
          body: `Short timeframes contain a great deal of **noise**: small, essentially random wiggles caused by the constant flow of orders, spread fluctuations and momentary imbalances between buyers and sellers. On a 1-minute chart, price may jump up 3 pips, down 4, up 2, for no reason that matters to anyone beyond the next sixty seconds.

Longer timeframes filter much of that noise out, because each candle averages over a longer period. A daily candle rising 60 pips reflects a sustained imbalance that persisted for hours. The trade-off is speed: by the time a daily candle closes and confirms anything, the move may be largely over, and the stop loss implied by daily-scale swings may be far larger than a small account can sensibly risk.

There is no universally "best" timeframe, only a match between timeframe, strategy and the trader's available time. A person who can glance at charts twice a day has no business running a strategy that needs 1-minute decisions. A person who wants one considered trade a day — which is our approach — needs a timeframe that confirms an entry promptly without drowning in noise. That balance is exactly where the 5-minute chart sits for our purposes.`,
        },
        {
          heading: 'Higher timeframe context',
          body: `A practical habit used by many traders is to check a **higher timeframe** for context before acting on a lower one. The daily or 4-hour chart shows the broad direction and the major levels where price has reacted before; the lower timeframe is then used for timing.

Imagine, as an illustration, that EUR/USD has been climbing for two weeks on the daily chart and is approaching a level where it turned down sharply last month. On the 5-minute chart, price breaks upward through a small intraday range. The lower timeframe says "breakout"; the higher timeframe says "straight into a known ceiling". Neither view cancels the other, but knowing both stops you being surprised.

Our strategy keeps this deliberately simple. It does not require a multi-timeframe opinion before trading, because every added judgement is another place for inconsistency to creep in. But understanding context still helps you interpret results: a breakout that fails at a major daily level has failed for an understandable reason, and recording that in your journal builds genuine market understanding over time.`,
        },
        {
          heading: 'Why we confirm on 5-minute candles',
          body: `Our confirmation rule is that a **5-minute candle closes outside the Sydney range with its body beyond the level**. The choice of five minutes is a practical compromise, and it is worth understanding rather than just obeying.

On a 1-minute chart, price pokes beyond levels constantly on noise alone; requiring a 1-minute close would trigger entries on wiggles that mean nothing. On a 15-minute or hourly chart, confirmation would arrive much later, by which time price may have travelled a long way from the level, forcing either a wider stop or a worse entry price — both of which damage the risk-to-reward of the trade. Five minutes is long enough that a body close beyond the level represents a genuine, sustained push, and short enough that the entry is still near the level being broken.

Just as important, the rule is fixed. The same timeframe, the same definition, every day. That consistency is what allows the strategy to be backtested and journalled honestly: every trade in the record was triggered by the same event. Chopping and changing timeframes mid-stream — "the 5-minute did not confirm, but look at the 1-minute" — quietly destroys that comparability, and with it any ability to know whether the method works.`,
        },
      ],
      commonMistakes: [
        'Stating a trend opinion without saying which timeframe it refers to.',
        'Dropping to a shorter timeframe to find a reason to enter when your rules have not triggered.',
        'Treating 1-minute noise as meaningful market information.',
        'Ignoring higher timeframe levels that price is about to run into.',
      ],
      exercise:
        'Open EUR/USD on a demo chart and look at the same day on the daily, 1-hour, 15-minute and 5-minute timeframes in turn. For each one, write a single sentence describing the direction. Notice how many of your four sentences disagree with each other.',
      keyTakeaways: [
        'A timeframe is the period each candle covers; changing it changes the lens, not the market.',
        'Short timeframes are full of noise; long timeframes are slower but cleaner.',
        'Higher timeframes give context about direction and major levels.',
        'We confirm on 5-minute body closes as a balance between noise and delay.',
        'Keeping the timeframe fixed is what makes results comparable and testable.',
      ],
      related: ['reading-charts', 'candlestick-anatomy', 'the-sydney-breakout-strategy'],
    },
    {
      slug: 'market-structure',
      title: 'Market structure: highs and lows',
      summary: 'Higher highs and higher lows, swing points and structure breaks — how to describe trend without guesswork.',
      minutes: 10,
      difficulty: 'Intermediate',
      objectives: [
        'Define swing highs and swing lows',
        'Identify uptrends, downtrends and sideways structure from highs and lows',
        'Explain what a structure break is and what it does not prove',
        'Describe market structure precisely instead of relying on impressions',
      ],
      sections: [
        {
          heading: 'Swing points: the turning points of price',
          body: `Price rarely moves in a straight line. It advances, pauses, pulls back, advances again. The peaks and troughs of that journey are called **swing points**. A **swing high** is a peak: price rose to a point, then turned and fell away. A **swing low** is a trough: price fell to a point, then turned and rose.

On a candlestick chart, a swing high is typically a candle whose high stands above the highs of the candles either side of it, with price falling away afterwards. A swing low is the mirror image. Small wiggles create minor swing points; larger turns create major ones. Which swings you pay attention to depends on your timeframe — on a daily chart, the swings that matter span days; on a 5-minute chart, they may span half an hour.

Swing points matter beyond description. In our strategy, the stop loss is placed at the most recent defined swing back inside the Sydney range. That is a structural stop: it sits at a point where the market actually turned, rather than at an arbitrary number of pips. Understanding swings is therefore not academic — it is where our risk is defined.`,
        },
        {
          heading: 'Uptrends, downtrends and sideways markets',
          body: `Once you can mark swing points, trend becomes something you can describe precisely instead of feeling vaguely.

An **uptrend** is a sequence of **higher highs** and **higher lows**: each peak exceeds the previous peak, and each pullback stops above the previous trough. Buyers are consistently willing to pay more, and sellers cannot push price back to earlier lows. A **downtrend** is the mirror: **lower highs** and **lower lows**, with each rally failing below the last peak and each fall reaching a new trough.

A **sideways** market (also called ranging) shows highs at roughly the same level and lows at roughly the same level, with price bouncing between them and going nowhere overall. The diagram below shows all three structures side by side.

[[diagram:market-structure]]

A worked illustration: suppose EUR/USD peaks at 1.0900, pulls back to 1.0850, peaks again at 1.0940, pulls back to 1.0880, then peaks at 1.0970. The highs are rising (1.0900, 1.0940, 1.0970) and so are the lows (1.0850, 1.0880). That is a textbook uptrend, whatever any single candle within it looked like. Notice that the description uses only the swing points — no indicators, no opinions. Anyone marking the same swings reaches the same conclusion, which is exactly the kind of objectivity we want.`,
        },
        {
          heading: 'Structure breaks',
          body: `A **structure break** occurs when the pattern of highs and lows is violated. In an uptrend, the first warning is price falling below the most recent higher low: sellers have achieved something they had not managed throughout the trend. In a downtrend, price rising above the most recent lower high is the equivalent event.

A structure break tells you the previous description no longer fits. It does not, by itself, tell you a new trend in the opposite direction has begun. Markets frequently break structure, drift sideways for a while, then resume the original direction. Treating every break as a full reversal signal leads to repeatedly trading against trends that were merely pausing.

The honest sequence of descriptions goes like this: uptrend, then structure broken (trend in question), then either a new sequence of lower highs and lower lows forms (downtrend confirmed by description) or higher highs resume (the break was a false alarm). Notice that confirmation always lags: you can only describe a downtrend once lower highs and lows exist. That lag is not a defect to be engineered away; it is the price of describing reality instead of predicting it.`,
        },
        {
          heading: 'Structure is timeframe-dependent',
          body: `Structure, like trend, only exists relative to a timeframe. The daily chart can show a clean uptrend of higher highs and higher lows while the 5-minute chart inside one of its pullbacks shows an equally clean downtrend. Both descriptions are correct at their own scale, just as a staircase climbs overall while each individual step is flat.

This is why arguing about whether "the market is bullish" without specifying a timeframe is meaningless. It is also why our strategy does not ask you to form a structural opinion before trading. The Sydney range breakout either confirms with a 5-minute body close or it does not; the surrounding structure is context for your journal, not a veto over the rules.

Where structure genuinely earns its keep for a beginner is in reading charts without self-deception. Marking swing highs and lows forces you to look at what price actually did. If you believe a market is "obviously going up" but the swing lows keep getting lower, the chart is telling you something your hope is not. Structure will not tell you what happens next, but it will stop you describing the present in whatever way suits the trade you fancy taking — and that honesty alone puts you ahead of many beginners.`,
        },
      ],
      commonMistakes: [
        'Calling a market an uptrend because it feels strong, while swing lows are actually getting lower.',
        'Treating every structure break as a confirmed reversal rather than a trend in question.',
        'Marking every tiny wiggle as a swing point, until the chart is unreadable.',
        'Forgetting that structure on one timeframe can contradict structure on another, with both being correct.',
      ],
      exercise:
        'On a demo EUR/USD 1-hour chart covering the past two weeks, mark each clear swing high and swing low. Then label each stretch as uptrend, downtrend or sideways using only the sequence of highs and lows. If you cannot label a stretch cleanly, write that down too — unclear structure is information.',
      keyTakeaways: [
        'Swing highs and lows are the peaks and troughs where price turned.',
        'Higher highs with higher lows define an uptrend; lower highs with lower lows define a downtrend.',
        'Similar highs and lows mean a sideways, ranging market.',
        'A structure break means the old description no longer fits — not that a reversal is guaranteed.',
        'Structure is always relative to a timeframe.',
      ],
      related: ['support-and-resistance', 'stop-loss-and-take-profit-placement', 'chart-timeframes'],
    },
    {
      slug: 'support-and-resistance',
      title: 'Support and resistance',
      summary: 'Levels where price reacted before, why they are zones rather than lines, and how to draw them honestly.',
      minutes: 10,
      difficulty: 'Intermediate',
      objectives: [
        'Define support and resistance and explain why they form',
        'Explain why levels are zones, not exact prices',
        'Describe role reversal when a level breaks',
        'Draw levels honestly without cherry-picking the past',
      ],
      sections: [
        {
          heading: 'Where price reacted before',
          body: `**Support** is a price area where falls have repeatedly stopped and turned upward. **Resistance** is a price area where rises have repeatedly stopped and turned downward. The names describe the behaviour: support holds price up from below, resistance pushes it back from above.

Why would price react at the same area more than once? Because traders remember. Someone who bought at a level last month and watched price bounce may buy there again. Someone who missed the move may place an order there hoping for a second chance. Someone who bought higher and is sitting on a loss may sell when price returns to their entry, relieved to escape at break-even. None of this is magic or physics — it is clustered human behaviour around memorable prices, including round numbers such as 1.1000 on EUR/USD, which attract attention simply by being round.

The diagram below shows price bouncing from a support zone, failing at a resistance zone, and eventually breaking through.

[[diagram:support-and-resistance]]`,
        },
        {
          heading: 'Zones, not lines',
          body: `Beginners draw support and resistance as hair-thin lines at exact prices, then feel betrayed when price overshoots by 6 pips before turning. Real levels are **zones**: areas, perhaps 10 to 30 pips deep on an hourly chart, within which reactions have occurred. Different traders place their orders at slightly different prices around the memorable level, stops cluster just beyond it, and the "level" in practice is the whole cluster.

Drawing a zone rather than a line changes your expectations in a healthy way. Price dipping into the top of a support zone is normal behaviour, not a break. A decisive close well beyond the whole zone is a different event entirely — which connects directly to our body-close confirmation rule. Wicks into and through a zone are common; bodies closing beyond it carry more weight.

When you draw zones, base them on where candle bodies actually turned, and allow the wicks to show you how far overshoots have gone before. A zone drawn so tightly that it only works with hindsight precision will fail you in real time.`,
        },
        {
          heading: 'Role reversal: when support becomes resistance',
          body: `When price finally breaks decisively through a support zone and keeps falling, that zone often behaves as **resistance** on the way back up. The logic is human again: traders who bought at the old support and are now underwater may sell when price returns to their entry to escape at break-even, and that selling caps the rally. The mirror image holds when resistance breaks upward and later acts as support.

This is called **role reversal**, and it is one of the more reliable descriptive ideas in chart reading — reliable as a tendency, never as a law. It is also the idea behind the **retest**: after a breakout, price frequently returns to the broken level, pauses there, and either continues in the breakout direction (the level held in its new role) or falls back through it (the breakout failed). We look at retests again in [[link:/academy/breakouts-and-false-breakouts|Breakouts and false breakouts]].

Notice what role reversal does not say. It does not say price must retest, or that a retest must hold. Plenty of breakouts never look back, and plenty of retests fail. It gives you a place to watch and a way to interpret what happens there — nothing more, and that is enough.`,
        },
        {
          heading: 'More touches do not guarantee a hold',
          body: `It is tempting to believe a level that has held four times is stronger than one that has held twice. Sometimes the opposite is true. Each test of a level consumes some of the orders waiting there: buyers at support who wanted to buy have bought, and if price keeps returning, it may be because sellers keep pressing. A level tested again and again can eventually give way precisely because it has been tested so often — like a floorboard that creaks louder each time it is stepped on.

There is no reliable rule that converts touches into a probability. What you can say honestly is that a level where price reacted sharply and travelled far away is more noteworthy than one where price merely hesitated, and that a level formed recently on your trading timeframe matters more to your trade than an ancient level from a timeframe you do not use.

Above all, levels do not hold because they are drawn on your chart. They hold, when they hold, because enough orders happen to be there this time. The drawing is your hypothesis; the market's reaction is the test.`,
        },
        {
          heading: 'Drawing levels honestly',
          body: `The easiest person to fool with support and resistance is yourself. Given a finished chart, anyone can draw lines that touch every turning point beautifully — the lines were chosen *because* they touch. That is **cherry-picking**, and it produces a false sense of precision that evaporates the moment you must draw levels before price arrives.

Honest practice looks different:

- Draw your zones using only data up to the current moment, then watch what happens next without redrawing to fit.
- Prefer obvious levels: clear swing highs and lows, repeated reactions, round numbers. If you need to squint, the level probably is not there.
- Keep the number of zones small. A chart covered in lines has a level everywhere, which means it predicts a reaction everywhere and therefore nowhere.
- Record in your journal whether price reacted at your zones, overshot them, or ignored them entirely.

Our strategy sidesteps most of this by using one objective level pair — the Sydney session high and low — defined by the clock rather than by judgement. That is a deliberate design choice: a level nobody has to argue about, drawn the same way every day, whose breakouts can be tested honestly over hundreds of trades.`,
        },
      ],
      commonMistakes: [
        'Drawing hair-thin lines and treating a small overshoot as a decisive break.',
        'Assuming a level tested many times is guaranteed to hold next time.',
        'Drawing levels on a finished chart and believing the neat fit proves predictive power.',
        'Covering the chart with so many lines that price is always near one of them.',
      ],
      exercise:
        'On a demo EUR/USD daily chart, draw no more than three support zones and three resistance zones based on clear past reactions. Then move to the 1-hour chart and watch, over the coming days, how price behaves when it reaches each zone. Journal whether it reacted, overshot or ignored the zone — without moving your lines.',
      keyTakeaways: [
        'Support and resistance are areas where price reacted before, formed by clustered trader behaviour.',
        'Treat levels as zones, not exact prices; wicks overshoot, body closes matter more.',
        'Broken support often acts as resistance afterwards, and vice versa — a tendency, not a law.',
        'Repeated tests can weaken a level as easily as strengthen it.',
        'Draw levels before price arrives and never redraw them to fit the past.',
      ],
      related: ['market-structure', 'breakouts-and-false-breakouts', 'trending-and-ranging-markets'],
    },
    {
      slug: 'trending-and-ranging-markets',
      title: 'Trending and ranging markets',
      summary: 'How to tell a trend from a range, why strategies suit one or the other, and why most range breakouts fail.',
      minutes: 9,
      difficulty: 'Intermediate',
      objectives: [
        'Identify trending and ranging conditions from market structure',
        'Explain why a strategy that thrives in trends can struggle in ranges, and vice versa',
        'Explain why most breakouts from ranges fail',
        'Adjust expectations honestly to the conditions in front of you',
      ],
      sections: [
        {
          heading: 'Two basic conditions',
          body: `Almost everything price does can be described as one of two conditions. In a **trending market**, price makes sustained progress in one direction: higher highs and higher lows for an uptrend, lower highs and lower lows for a downtrend, as you learned in [[link:/academy/market-structure|Market structure]]. Pullbacks happen, but they are shallower than the advances, and price keeps reaching new ground.

In a **ranging market**, price oscillates between a support zone and a resistance zone without sustained progress. Rallies fail near the top of the range, falls recover near the bottom, and a trader who bought at the top and sold at the bottom has traded the range in exactly the wrong direction twice.

The difficulty is that conditions are obvious in hindsight and genuinely ambiguous in real time. A range might be a pause before a trend resumes, or the early stage of a reversal. A trend might be in its final hour. You will rarely know which condition you are in with certainty until it has been underway for a while — by which point some of the opportunity has passed. That uncertainty is normal, and strategies are designed to cope with it rather than eliminate it.

As a general observation, EUR/USD spends a great deal of its time ranging or drifting rather than trending cleanly. That is one reason breakout strategies have long losing stretches: they are waiting for the minority of conditions in which sustained moves actually follow through.`,
        },
        {
          heading: 'Strategies suit conditions',
          body: `Different approaches are built for different conditions, and much beginner frustration comes from using a sound method in the wrong environment.

**Trend-following** approaches — including breakout strategies like ours — try to join sustained moves and let winners run to a target well beyond the risk. In a clean trend they can do very well. In a range, the same rules produce a drip of small losses: price breaks the top of the range, the trend-follower buys, price falls back inside, stop loss. Repeat at the bottom. The method has not broken; the conditions do not suit it.

**Range-trading** approaches do the opposite: buy near support, sell near resistance, take modest profits quickly. In a stable range this can work smoothly for weeks. Then a genuine trend begins, price breaks the range and keeps going, and the range trader who keeps selling resistance is run over repeatedly.

Neither family is superior in the abstract. Each is a bet on which condition will dominate while the trade is open. Understanding this stops you abandoning a method during the very conditions it was always going to struggle in — and, just as importantly, stops you doubling down on it when conditions have genuinely changed.`,
        },
        {
          heading: 'Why most range breakouts fail',
          body: `A **breakout** is price moving beyond a level that previously contained it — the top of a range, a resistance zone, a session high. It is a well-worn observation among traders that most breakouts from ranges fail: price pokes beyond the level, tempts buyers in, then falls back inside.

There are sensible reasons. A range exists because buyers and sellers are roughly balanced at those prices; a brief push beyond the edge does not, by itself, change the underlying balance. Stops belonging to range traders sit just beyond the range edges, so a push through the level triggers those stops, briefly accelerating price — which looks like conviction but may be nothing more than forced orders exhausting themselves. Once the stops are done, if no genuine new demand follows, price drifts back to where the balance was.

This is precisely why confirmation rules exist. Our requirement of a 5-minute **body close** beyond the Sydney range filters out mere wick pokes, but even a body close cannot guarantee follow-through — false breakouts still happen, and our backtest's losing trades are largely exactly that. The strategy does not need most breakouts to work. With a 1:2 target, it needs a minority of them to work well enough to pay for the failures, which is the arithmetic of expectancy you will meet in later stages.`,
        },
        {
          heading: 'Adapting expectations, not rules',
          body: `When conditions turn against your method, the healthy adaptation is to your expectations, not to your rules. Expect losing stretches in ranging conditions if you trade breakouts. Expect the occasional brutal loss if you trade ranges and a trend erupts. Size positions so those stretches are survivable, and judge the method over a large sample of trades rather than over last week.

The unhealthy adaptation is improvising: skipping breakout signals because "ranges always fail", then chasing the one that runs; or widening stops because "it will come back". Each improvisation feels responsive and quietly converts a testable method into untestable mood-following. You end up unable to say whether the strategy works, because you never actually traded it consistently.

A useful journal habit is to record the condition you believed the market was in when each trade triggered — trending, ranging, or unclear. Over months, that record teaches you more about your method's behaviour than any opinion formed in the moment, and it does so from your own evidence.`,
        },
      ],
      commonMistakes: [
        'Using a trend-following method in a range, then declaring the method broken after a string of small losses.',
        'Assuming every breakout from a range is the start of a trend.',
        'Changing rules mid-stretch because conditions feel unfavourable, destroying any ability to evaluate the method.',
        'Expecting smooth, even profits from a method whose conditions only occur some of the time.',
      ],
      exercise:
        'On a demo EUR/USD 4-hour chart covering the past two months, shade the stretches you would describe as trending and those you would describe as ranging, using swing highs and lows as your guide. Note roughly how the time divides between the two, and how many range breakouts you can find that failed versus followed through.',
      keyTakeaways: [
        'Markets trend, range, or sit ambiguously between the two — often only clear in hindsight.',
        'Trend-following suits trends and bleeds in ranges; range-trading does the opposite.',
        'Most breakouts from ranges fail, which is why confirmation rules and modest win-rate expectations exist.',
        'EUR/USD spends much of its time ranging or drifting rather than trending cleanly.',
        'Adapt your expectations and position size to conditions, not your rules.',
      ],
      related: ['market-structure', 'breakouts-and-false-breakouts', 'support-and-resistance'],
    },
    {
      slug: 'breakouts-and-false-breakouts',
      title: 'Breakouts and false breakouts',
      summary: 'What a breakout is, why wicks deceive, how false breakouts trap traders, and what a retest tells you.',
      minutes: 10,
      difficulty: 'Intermediate',
      objectives: [
        'Define a breakout and a false breakout',
        'Explain the difference between a wick through a level and a body close beyond it',
        'Describe why false breakouts happen and whom they trap',
        'Explain what a retest is and how our strategy treats breakouts mechanically',
      ],
      sections: [
        {
          heading: 'What a breakout is',
          body: `A **breakout** occurs when price moves beyond a level that previously contained it: above a resistance zone, below a support zone, out of a range, or beyond a session high or low. The level matters because it marks where one side previously ran out of strength. Price getting beyond it suggests the balance may have shifted — sellers who defended resistance have been overcome, or buyers who defended support have given up.

Breakouts attract attention because they can mark the start of sustained moves. When price escapes a range it has occupied for days, traders who were waiting for direction pile in, stops beyond the level are triggered, and the move can feed on itself for a while. That potential is the entire basis of breakout strategies, including ours.

But "can" is doing heavy lifting in that paragraph. A breakout is an event, not a promise. The diagram below contrasts a breakout that follows through with a false breakout that traps traders and reverses back inside the range.

[[diagram:breakout-vs-false-breakout]]`,
        },
        {
          heading: 'Wick versus body close',
          body: `The most important distinction in this lesson is how price gets beyond the level. A **wick** through the level means price traded beyond it during the period but closed back inside. A **body close** beyond the level means the candle finished the period out there, with the body — the span from open to close — beyond the line.

Consider an illustrative example. The Sydney range high sits at 1.0880. A 5-minute candle opens at 1.0876, spikes to 1.0892, then falls back to close at 1.0878. Price visited 12 pips beyond the level, yet the candle closed inside the range. That is a wick break: a visit, not a move-in. Contrast a candle that opens at 1.0878 and closes at 1.0890, body firmly above 1.0880. Buyers did not just probe beyond the level; they held price there until the period ended.

Our strategy requires the second event and ignores the first. The reasoning is practical: wicks beyond levels happen constantly, triggered by stop orders and brief imbalances, and most lead nowhere. A body close is a stricter test that filters out much of that noise. It does not filter out all false breakouts — nothing does — but it ensures every entry in the record was triggered by the same, clearly defined event.`,
        },
        {
          heading: 'False breakouts and why they happen',
          body: `A **false breakout** (sometimes called a fakeout) is a move beyond a level that fails to follow through, with price returning inside the previous range. They are common — common enough that any breakout method must be built expecting them rather than treating them as freak accidents.

Several forces create them. Stop losses cluster just beyond obvious levels, so a push through the level triggers a burst of forced buying or selling that briefly exaggerates the move; when that burst ends, so does the momentum. Large participants may also push price beyond a level to trigger those stops and fill their own orders at better prices, with no intention of sustaining the move. And sometimes the simplest explanation applies: the range reflected a genuine balance of opinion, the breakout was noise, and the balance reasserted itself.

False breakouts are painful because they trap the most eager traders: buy the break of resistance, watch price fall back, exit at a loss — while range traders who sold into the spike profit. The defence is not clairvoyance. It is confirmation rules to reduce the number of traps you step into, a stop loss that defines the cost when you do, and position sizing that lets you survive a run of them. In our backtest of 227 trades, 128 were losses, many of them false breakouts of exactly this kind — and the method still finished ahead, because winners at 1:2 paid for more than one loss each.`,
        },
        {
          heading: 'Retests, and the road to the Sydney strategy',
          body: `After a genuine breakout, price often returns to the broken level before continuing — the **retest** you met in [[link:/academy/support-and-resistance|Support and resistance]]. Resistance that breaks may act as support on the retest, and traders watch whether price holds there. A retest that holds can offer a second entry opportunity; a retest that slices straight back through the level suggests the breakout is failing.

Our strategy, notably, does not wait for a retest, and does not cancel a trade if price retraces back inside the range after confirmation. Those are deliberate mechanical choices: waiting for retests means missing breakouts that never look back, and cancelling on retracement adds a judgement call that would make every trade in the record slightly different. The rules accept more false breakouts in exchange for simplicity and consistency, and the 1:2 target is what makes that exchange arithmetically viable.

You now have the concepts the strategy is built from: ranges, levels, body closes, false breakouts and retests. In [[link:/academy/the-sydney-breakout-strategy|The Sydney breakout strategy]] you will see them assembled into one fixed set of rules — one pair, one trade a day, no discretion about whether a break "looks right".`,
        },
      ],
      commonMistakes: [
        'Entering on a wick through a level before the candle has closed.',
        'Treating a false breakout as a personal failure or a broken method, rather than an expected cost of breakout trading.',
        'Cancelling or second-guessing trades when price retraces after a confirmed break, if your rules do not say to.',
        'Assuming a retest must happen, or must hold, after every breakout.',
      ],
      exercise:
        'On a demo EUR/USD 15-minute chart, find a clear range from the past week and mark its high and low. Identify every occasion price went beyond either edge, and classify each as a wick break, a body-close breakout that followed through, or a false breakout. Count how many of each you found.',
      keyTakeaways: [
        'A breakout is price moving beyond a level that previously contained it.',
        'A wick is a visit beyond the level; a body close is price finishing the period out there.',
        'False breakouts are common and must be budgeted for, not treated as freak events.',
        'Retests show whether a broken level holds in its new role, but they are not guaranteed to occur or to hold.',
        'Our strategy confirms on a 5-minute body close and accepts false breakouts as a known cost.',
      ],
      related: ['support-and-resistance', 'the-sydney-breakout-strategy', 'candlestick-anatomy'],
    },
    {
      slug: 'volatility-and-liquidity',
      title: 'Volatility and liquidity',
      summary: 'How much price moves and how easily you can trade — and why both change your risk whether you notice or not.',
      minutes: 9,
      difficulty: 'Intermediate',
      objectives: [
        'Define volatility and liquidity in plain terms',
        'Use average range thinking to judge whether a stop loss is sensibly placed',
        'Explain how liquidity affects spreads and slippage',
        'Recognise news spikes and quiet-session traps',
      ],
      sections: [
        {
          heading: 'Volatility: how much price moves',
          body: `**Volatility** describes how much, and how quickly, price moves. In high-volatility conditions, candles are large, ranges expand, and price can travel in an hour what it might otherwise take a day to cover. In low-volatility conditions, price drifts in small candles and ranges compress.

Volatility is not direction. A market can be volatile while going nowhere overall — large candles up and down cancelling each other out — and it can trend strongly with modest, steady candles. Confusing "big movement" with "good opportunity" is a beginner trap: big movement means big risk per pip of stop distance, whichever way you trade.

A practical way to think about volatility without any indicator is **average range**: roughly how far price typically travels in a period. If recent daily candles on EUR/USD have mostly covered, say, 50 to 70 pips from high to low (an illustrative figure, not a promise about today), then a stop loss 12 pips away is well inside one day's ordinary wandering and is likely to be touched by noise. If recent days have covered only 25 pips, that same 12-pip stop is half a day's range and means something quite different. Indicators such as the Average True Range, usually shortened to ATR, simply automate this calculation. The thinking matters more than the tool: judge your stop and target against how far price normally moves, not against round numbers.`,
        },
        {
          heading: 'Liquidity: how easily you can trade',
          body: `**Liquidity** describes how easily you can buy or sell at a price close to the one quoted. In a liquid market, there are many buyers and sellers active, orders are filled promptly, and the **spread** — the gap between the buy and sell prices — is narrow. EUR/USD during the main London and New York hours is among the most liquid markets in the world, which is one reason spreads there are usually tight.

When liquidity thins — during quiet sessions, public holidays, or the moments around major news — spreads widen and **slippage** becomes more likely. Slippage means your order fills at a worse price than the one you saw when you clicked, because by the time the order arrived, the quoted price had moved or was no longer available in your size. A stop loss is not immune: in fast conditions it may fill several pips beyond its level, so the loss is larger than planned.

The practical lesson is that the cost and reliability of trading vary through the day. The same strategy, with the same rules, faces different spreads and different fill quality at different hours. Recording the time and spread of each trade in your journal is a simple way to see this in your own data rather than taking anyone's word for it.`,
        },
        {
          heading: 'News spikes and quiet-session traps',
          body: `Volatility and liquidity interact most dangerously around major economic news. In the seconds before a big release, many participants withdraw orders, liquidity thins and spreads widen. When the number lands, price can jump violently in one direction, then reverse just as violently as the details are digested. Stops are slipped, spreads are at their widest exactly when movement is at its largest, and a chart that looked orderly becomes a series of enormous wicks. The next lesson, [[link:/academy/economic-news-and-fundamentals|Economic news, fundamentals and the calendar]], covers how to see these events coming.

The opposite trap is the quiet session. When markets are subdued — the Sydney session that defines our range is typically among the quieter periods for EUR/USD — price may drift in a narrow band with a relatively wide spread compared with the movement on offer. Breakouts attempted in such conditions often lack follow-through simply because few participants are active to sustain them. Our strategy uses the quiet session to *define* the range and then requires confirmation as activity builds, rather than trying to trade inside the quiet itself.

> Volatility decides how far your stop needs to be. Liquidity decides what trading actually costs. Both change through the day, and your risk changes with them.`,
        },
        {
          heading: 'Putting volatility to work in your planning',
          body: `You do not need to forecast volatility precisely; you need to respect it. Three habits cover most of the practical ground.

First, glance at recent candle sizes on your trading timeframe before judging any setup. If the last twenty 5-minute candles have averaged, illustratively, 4 pips each, a breakout target 60 pips away is asking for fifteen average candles of one-way travel — possible, but a big ask. Second, make sure your stop sits beyond ordinary noise: a stop inside the wick range of recent candles is a stop designed to be hit. Third, keep your risk per trade fixed in money terms and let position size absorb the difference — wider stop, smaller size — so that a volatile day does not silently become a bigger bet. Position sizing is covered properly in a later stage; the principle starts here.

Our strategy handles volatility mechanically: the stop is defined by structure, the most recent swing inside the range, so on days when the range is wide the stop is wider and the position size adjusts accordingly to keep risk constant. The rules do not ask you to judge whether today "feels volatile". They measure what the market has actually done and respond to that.`,
        },
      ],
      commonMistakes: [
        'Confusing large movement with a good opportunity, when it mainly means larger risk.',
        'Placing stops inside the normal wick range of recent candles.',
        'Ignoring spread widening and slippage around news and in quiet hours.',
        'Keeping position size fixed while stop distance changes, so money risk varies wildly.',
      ],
      exercise:
        'On a demo EUR/USD chart, note the high-to-low range in pips of each of the last ten daily candles and work out the average. Then check the spread your broker quotes at three different times of day. Write down what both observations imply for where a sensible stop loss would sit.',
      keyTakeaways: [
        'Volatility is how much price moves; liquidity is how easily you can trade near the quoted price.',
        'Judge stops and targets against the average recent range, not round numbers.',
        'Thin liquidity widens spreads and makes slippage more likely, especially around news.',
        'Quiet sessions produce ranges and false breakouts; news produces spikes and poor fills.',
        'Keep money risk fixed and let position size adjust to stop distance.',
      ],
      related: ['trading-sessions', 'economic-news-and-fundamentals', 'breakouts-and-false-breakouts'],
    },
    {
      slug: 'economic-news-and-fundamentals',
      title: 'Economic news, fundamentals and the calendar',
      summary: 'Interest rates, inflation and jobs data — what moves currencies, how to use the economic calendar, and why we do not trade the news.',
      minutes: 10,
      difficulty: 'Intermediate',
      objectives: [
        'Explain how interest rates, inflation and employment data influence a currency',
        'Describe the role of central banks in currency markets',
        'Use an economic calendar and recognise high-impact events',
        'Explain why expectations matter as much as the headline number, and why we do not trade news releases',
      ],
      sections: [
        {
          heading: 'Fundamentals: the forces behind the chart',
          body: `Everything so far in this stage has been about reading price itself, which traders call **technical analysis**. **Fundamental analysis** looks at the economic forces that give a currency its value: the health of its economy, the return available for holding it, and the decisions of its central bank. You do not need to become an economist, but you do need to know what the big forces are, because they explain the days when charts behave violently.

Three forces matter most for major currencies such as the euro and the US dollar.

**Interest rates.** Money tends to flow towards higher returns. If a central bank raises interest rates, holding that currency generally becomes more attractive, which can support its value; cutting rates tends to do the opposite. The *difference* between two currencies' rates, and expectations of how that difference will change, is a constant background influence on pairs like EUR/USD.

**Inflation.** Rising prices erode a currency's purchasing power, but inflation also pressures central banks to raise rates to control it. Markets therefore watch inflation data closely, less for the number itself than for what it implies about future rate decisions.

**Employment and growth.** Jobs reports and growth figures indicate economic strength. Strong employment can support a currency by suggesting the central bank can keep rates higher for longer; weak data can do the reverse. The monthly US employment report is famously capable of moving EUR/USD sharply within seconds.`,
        },
        {
          heading: 'Central banks: the most watched speakers',
          body: `A **central bank** is the institution responsible for a currency and for setting its main interest rate — the European Central Bank for the euro, the Federal Reserve for the US dollar, the Bank of England for sterling. Their rate decisions, statements and press conferences are among the most market-moving events on the calendar.

Two features of central bank events catch beginners out. First, the decision itself is often widely expected and therefore already reflected in price; the surprise, if any, comes from the accompanying statement and the tone of the press conference. A rate rise delivered with gloomy language about the future can send a currency *down*, which bewilders anyone trading the headline alone. Second, these events unfold over an hour or more — decision, statement, questions — so price can swing in one direction, then reverse as later remarks land. Trading through that sequence on a small account is closer to gambling on phrasing than to applying a strategy.

You do not need to predict central banks. You need to know when they are speaking, so you can decide in advance whether your rules keep you out of the way.`,
        },
        {
          heading: 'Using the economic calendar',
          body: `An **economic calendar** lists scheduled data releases and events by date and time, usually with an impact rating — often shown as coloured folders or bars, with red indicating the highest expected impact. "Red-folder event" is trader slang for a release with the potential to move markets sharply.

A sensible calendar habit takes two minutes at the start of your trading day:

- Check which high-impact events affect EUR and USD today, and at what UK times.
- Note whether any fall inside the window when your strategy might trigger or while a trade would be open.
- Decide in advance, by rule rather than by mood, what you will do about them.

The calendar also shows three numbers for each release: the **previous** figure, the **forecast** (the consensus expectation of surveyed economists), and, once published, the **actual** figure. That forecast column is the key to the next section. Calendars are freely available from many financial websites and most broker platforms; whichever you use, make sure its times are set to UK time so you are not caught out by an hour's difference.`,
        },
        {
          heading: 'Expectations versus actuals — and why we stand aside',
          body: `Markets move on surprises relative to expectations, not on whether a number is good or bad in isolation. If employment grows strongly but forecasters expected even stronger growth, the currency can fall on the release: the "good news" was already priced in, and the actual figure disappointed relative to it. This is why trading headlines is so treacherous — you are not betting on the economy, you are betting against the combined forecast of every professional desk, in the seconds when spreads are widest and liquidity thinnest.

That combination — violent movement, wide spreads, slippage, and direction determined by expectations you cannot see — is why our approach does not trade the news. The Sydney breakout rules are mechanical and make no attempt to forecast data. News can still affect an open trade, and no rule can prevent that entirely; the honest defences are position sizing that survives a spike, a stop loss that is always in place, and awareness of the calendar so that a violent move never comes as a complete surprise.

> The calendar is a risk-management tool first and a trading tool second. Knowing when the storm is scheduled is valuable even if you never trade it.`,
        },
      ],
      commonMistakes: [
        'Trading a headline number without knowing what the market expected.',
        'Assuming a rate rise must push a currency up, ignoring the statement and press conference that follow.',
        'Forgetting to check the calendar, then being surprised by a scheduled spike.',
        'Using a calendar set to the wrong timezone and misjudging event times by an hour.',
      ],
      exercise:
        'Find an economic calendar, set it to UK time, and list the high-impact EUR and USD events for the coming week. For one event, note the previous figure and the forecast before it is released, then afterwards compare the actual figure with the forecast and look at how EUR/USD reacted in the following fifteen minutes.',
      keyTakeaways: [
        'Interest rates, inflation and employment are the main fundamental forces behind major currencies.',
        'Central bank decisions move markets through expectations and tone, not just the headline rate.',
        'An economic calendar, set to UK time, shows high-impact red-folder events in advance.',
        'Markets react to surprises versus forecasts, so good news can still send a currency down.',
        'We do not trade news releases; the calendar is for awareness and risk management.',
      ],
      related: ['volatility-and-liquidity', 'trading-sessions', 'the-sydney-breakout-strategy'],
    },
    {
      slug: 'technical-indicators',
      title: 'Technical indicators and their limitations',
      summary: 'Moving averages, RSI and MACD in plain terms — what they measure, why they lag, and why our entries use none of them.',
      minutes: 10,
      difficulty: 'Intermediate',
      objectives: [
        'Explain what moving averages, RSI and MACD measure in plain terms',
        'Explain why indicators lag and are derived from price',
        'Recognise indicator overload and the illusion of confirmation',
        'Explain why our strategy uses no indicators for entries',
      ],
      sections: [
        {
          heading: 'What an indicator actually is',
          body: `A **technical indicator** is a calculation performed on past price data — sometimes with volume — and plotted on or below your chart. That definition contains the most important fact in this lesson: an indicator contains no information that was not already in the price history. It rearranges and summarises that history to make certain features easier to see. It cannot see the future, because its only ingredients are the past.

This does not make indicators useless. A summary can genuinely help, just as an average speed helps you understand a journey. But it does mean an indicator can never confirm a trade in the strong sense beginners hope for. When three indicators agree, you have not gathered three independent witnesses; you have asked the same witness the same question three ways. Keeping that firmly in mind will protect you from a great deal of expensive overconfidence as you explore the tools below.`,
        },
        {
          heading: 'Moving averages: smoothing the path',
          body: `A **moving average** is the average closing price over a chosen number of recent periods, recalculated each period so the line "moves" with price. A 20-period average on an hourly chart averages the last twenty hourly closes. Shorter averages hug price closely; longer averages are smoother and slower.

A worked example keeps this concrete. Suppose the last five hourly closes on EUR/USD were 1.0850, 1.0860, 1.0870, 1.0860 and 1.0880. Their sum is 5.4320, and dividing by five gives a 5-period moving average of 1.0864. Price at 1.0880 sits above its average, which traders read as short-term strength; below the average suggests short-term weakness. The slope of the average — rising, falling, flat — gives a quick visual summary of trend direction, and many traders watch whether price is above or below a long average as a rough trend filter.

The limitation is built into the arithmetic: an average of past prices must lag behind the present. When price turns sharply, the average keeps pointing the old way for a while, because it is still digesting old data. The longer the average, the greater the lag. That is not a fault to be fixed; smoothing and lag are the same thing viewed from opposite sides.`,
        },
        {
          heading: 'RSI and MACD: momentum measures',
          body: `The **Relative Strength Index**, or RSI, measures momentum: how strong recent gains have been compared with recent losses, expressed on a scale from 0 to 100. Readings above 70 are traditionally called **overbought** and readings below 30 **oversold**. Those labels mislead beginners badly. In a strong uptrend, RSI can sit above 70 for days while price keeps climbing; selling purely because RSI crossed 70 is a reliable way to fight trends. RSI describes how far and fast price has travelled recently. It does not say price has travelled too far, because the market owes nobody a reversal.

**MACD** — Moving Average Convergence Divergence — compares two moving averages of different lengths (conventionally 12-period and 26-period) and plots the difference between them, usually with a signal line that is itself an average of that difference. When the shorter average pulls away above the longer, MACD rises; when they converge, it falls towards zero. Traders watch MACD crossing its signal line or crossing zero as momentum shifts. Because MACD is built from moving averages, it inherits their lag twice over: it is a smoothed summary of smoothed summaries.

Both tools can describe momentum honestly. Neither can tell you whether momentum will continue or reverse, and both will generate signals that fail regularly — especially in ranging markets, where momentum measures whipsaw back and forth as price oscillates.`,
        },
        {
          heading: 'Indicator overload and why we use none for entries',
          body: `Faced with uncertainty, beginners often add indicators until the chart is a tangle of lines, believing more tools must mean more certainty. In practice the opposite happens. Indicators disagree constantly — one says buy, another says wait — and the trader ends up choosing whichever agrees with the trade they already wanted, which is not analysis but decoration. This is **indicator overload**, and the cure is subtraction: every tool on your chart should earn its place by answering a question your rules actually ask.

Our strategy asks one question for entries: has a 5-minute candle closed outside the Sydney range with its body beyond the level? No indicator answers that better than the candle itself, so none is used. Adding an RSI filter or a moving-average condition might improve results or worsen them — the honest way to find out would be to test the modified rules over a large sample, not to assume. Until such a test exists, the published rules stay as they are: price, a defined range, and a body close.

If you enjoy indicators, study them on a demo chart by all means; understanding what they measure is part of market literacy, and later lessons return to testing ideas properly in [[link:/academy/backtesting-a-strategy|Backtesting a strategy]]. Just keep the hierarchy straight: price is the evidence, indicators are summaries of the evidence, and no summary outranks the thing it summarises.`,
        },
      ],
      commonMistakes: [
        'Believing several indicators agreeing amounts to independent confirmation, when all are calculated from the same price data.',
        'Selling solely because RSI is above 70, then fighting a strong trend for days.',
        'Adding indicators until one of them agrees with the trade you already wanted to take.',
        'Forgetting that every indicator lags, because it is built from past prices.',
      ],
      exercise:
        'On a demo EUR/USD 1-hour chart, add a 20-period moving average and RSI. Scroll back over the past month and note three occasions when RSI rose above 70: did price reverse promptly, or keep climbing? Then remove both indicators and check whether you can still describe the trend from swing highs and lows alone.',
      keyTakeaways: [
        'Indicators are calculations on past price; they contain no information beyond the price history.',
        'Moving averages smooth price and therefore lag behind turns.',
        'RSI measures momentum on a 0–100 scale; overbought does not mean about to fall.',
        'MACD compares two moving averages and inherits their lag.',
        'Our entries use no indicators — just the range, the candle and a body close.',
      ],
      related: ['candlestick-formations', 'market-structure', 'what-is-a-trading-edge'],
    },
  ],
};
