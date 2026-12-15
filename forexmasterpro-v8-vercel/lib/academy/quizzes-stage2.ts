// ForexMasterProFX Academy — Stage 2 end-of-lesson quizzes.
// Four questions per lesson, keyed by lesson slug. `answer` is the index
// of the correct option. All prices and figures are illustrative.

import type { LessonQuizMap } from './quiz-types';

export const STAGE_2_QUIZZES: LessonQuizMap = {
  'reading-charts': [
    {
      question: 'What is the most useful thing to remember about any price chart?',
      options: [
        'It predicts where price will go next',
        'It records trades that have already happened — evidence about the past, never a promise about the future',
        'It shows what large institutions plan to do tomorrow',
        'It is only useful to professional traders',
      ],
      answer: 1,
      explanation:
        'A chart is like a weather logbook rather than a forecast: it tells you what happened, and patterns might repeat because traders often react similarly. Might is the important word — risk management exists because the record cannot guarantee the outcome.',
    },
    {
      question: 'A move on your chart looks like a cliff edge. What should you check before judging it?',
      options: [
        'Whether the chart colours are set correctly',
        'How many other traders are watching the same pair',
        'The price and time scales — platforms rescale the axes automatically, so a gentle 20-pip drift can be made to look dramatic',
        'Nothing — steepness always means a large move',
      ],
      answer: 2,
      explanation:
        'The picture changes with zoom; the pips do not. Reading both axes first — price up the side, time along the bottom — is how you avoid being fooled by the drawing.',
    },
    {
      question:
        'In one hour, EUR/USD opens at 1.0850, spikes to 1.0920, then closes at 1.0855. What does a line chart of that hour show, and what does it hide?',
      options: [
        'A nearly flat hour — it hides the 70-pip spike within the period, because a line chart joins closing prices only',
        'A large rise — line charts show the highest price reached',
        'The full journey, including the spike and the fall back',
        'Nothing at all, because the hour ended almost where it started',
      ],
      answer: 0,
      explanation:
        'Line charts show closes and hide highs and lows within each period. The line hides the journey and shows only the destination — a trader with a stop at 1.0900 would have had a very eventful hour.',
    },
    {
      question: 'What do bar and candlestick charts show that a line chart does not, and what do none of them show?',
      options: [
        'They show future prices; none of them shows the past',
        'They show volume for the whole market; none of them shows price',
        'They show the open, high, low and close of each period; none of them shows why price moved',
        'They show other traders orders; none of them shows the close',
      ],
      answer: 2,
      explanation:
        'Bars and candles carry identical information — open, high, low, close — with candles simply easier to read at a glance. But no chart type shows why price moved, and spot forex volume figures are only one broker activity, not the whole market.',
    },
  ],
  'candlestick-anatomy': [
    {
      question:
        'A one-hour candle opens at 1.0900, rises to 1.0930, dips to 1.0885 and closes at 1.0920. How tall is the body, and what is the full high-to-low range?',
      options: [
        'Body 45 pips, range 20 pips',
        'Body 30 pips, range 45 pips',
        'Body 20 pips, range 45 pips',
        'Body 20 pips, range 30 pips',
      ],
      answer: 2,
      explanation:
        'The body spans open to close: 1.0900 to 1.0920 is 20 pips. The full range is low to high: 1.0885 to 1.0930 is 45 pips. The difference between the journey and the result is exactly what candles let you see.',
    },
    {
      question: 'On a bearish candle, where are the open and close?',
      options: [
        'Open at the top of the body, close at the bottom — sellers finished the period in control',
        'Open at the bottom of the body, close at the top',
        'Both at the tip of the upper wick',
        'The open and close are always identical on a bearish candle',
      ],
      answer: 0,
      explanation:
        'Close below open means sellers finished in control. The wick tips are the high and low; the body edges are the open and close — confusing those is a common early mistake.',
    },
    {
      question: 'A candle has a very long lower wick. What does it suggest, and what does it not prove?',
      options: [
        'It proves price will rise next period',
        'It suggests sellers pushed price down and buyers pushed back before the close — a clue about rejection, not a guarantee of reversal',
        'It means the candle is bullish regardless of where it closed',
        'It shows the data feed made an error',
      ],
      answer: 1,
      explanation:
        'Wicks record prices that were visited but not held. A long lower wick suggests rejection of the lower prices, but the same shape means different things in different places — context decides its weight.',
    },
    {
      question:
        'Recent candles on your timeframe have wicks of 15 to 20 pips. What does that imply for a stop-loss placed 8 pips away?',
      options: [
        'It is well placed, because stops should always be tight',
        'It will never be touched, because wicks do not count',
        'Wick size has no bearing on stop placement',
        'It is likely to be touched by ordinary movement, even if your view on direction proves correct',
      ],
      answer: 3,
      explanation:
        'Wicks show how far price routinely travels beyond where it settles. Reading them is as much about placing stops sensibly as about direction.',
    },
  ],
  'candlestick-formations': [
    {
      question: 'What does a doji record?',
      options: [
        'Indecision — open and close are almost identical, so neither buyers nor sellers achieved anything net',
        'A guaranteed reversal of the trend',
        'A period where the market was closed',
        'Strong buying from open to close',
      ],
      answer: 0,
      explanation:
        'A doji has a tiny or non-existent body with wicks either side: price travelled but finished where it started. In the middle of nowhere it means very little; after a long climb it at least shows the climb paused.',
    },
    {
      question:
        'A bullish pin bar with a long lower wick forms in the middle of a sideways drift, at a price with no history. How much weight should you give it?',
      options: [
        'A great deal — pin bars always mark turning points',
        'Enough to buy immediately at full size',
        'Very little — the same shape tells a coherent story at a known level after a fall, but wicks like that happen constantly in ranging markets',
        'None at all, because pin bars only work on daily charts',
      ],
      answer: 2,
      explanation:
        'Context matters more than the pattern: where it formed, what came before, and how big it is. A formation is a sentence fragment — the surrounding paragraph gives it meaning.',
    },
    {
      question: 'Why do candlestick patterns look more reliable on a finished chart than they are?',
      options: [
        'Platforms redraw old candles to fit patterns',
        'Selective memory — your eye is drawn to the pin bar that worked, while similar ones that failed nearby barely register',
        'Patterns only work when nobody is watching',
        'They do not — patterns are just as reliable in real time',
      ],
      answer: 1,
      explanation:
        'Patterns are easy to spot in hindsight and much harder in real time, and that hindsight bias flatters them. A pattern describes the past few periods; the forces that move price next are not contained in the shape.',
    },
    {
      question: 'Why does our strategy use a body close beyond the level instead of pattern-spotting?',
      options: [
        'Because patterns are illegal to trade in the UK',
        'Because body closes guarantee winning trades',
        'Because candles are too hard to see on a phone',
        'Because nobody disagrees about whether a candle closed above a line, so the rule can be applied identically every day and tested honestly',
      ],
      answer: 3,
      explanation:
        'Two people can disagree about whether a candle is a proper pin bar; a close beyond a level is a clear yes or no. Rules that can be applied identically can be tested — eyeballed shapes cannot.',
    },
  ],
  'chart-timeframes': [
    {
      question: 'On a 15-minute chart, what does each candle represent?',
      options: [
        'Fifteen trades, however long they take',
        'The average price of the last fifteen days',
        'Fifteen minutes of trading — its open, high, low and close',
        'A fifteen-pip move in either direction',
      ],
      answer: 2,
      explanation:
        'A timeframe is simply the period each candle covers. Changing timeframe changes the lens, not the market — the same day appears as one daily candle or hundreds of 1-minute candles.',
    },
    {
      question:
        'One trader says EUR/USD is in an uptrend; another says it is falling. How can both be describing the record accurately?',
      options: [
        'One of them must be looking at a different currency pair',
        'They are using different timeframes — a daily chart can show a three-week climb while a 5-minute chart shows price falling for the last hour',
        'Charts show different prices to different people',
        'Trend is purely a matter of opinion with no definition',
      ],
      answer: 1,
      explanation:
        'Both descriptions can be correct at different scales. Whenever someone states a market opinion, the useful follow-up question is: on which timeframe?',
    },
    {
      question: 'What is noise, and where is it worst?',
      options: [
        'Small, essentially random wiggles from the flow of orders — worst on very short timeframes such as the 1-minute chart',
        'Loud trading floors; worst in London',
        'Gaps over the weekend; worst on daily charts',
        'Indicator signals; worst on weekly charts',
      ],
      answer: 0,
      explanation:
        'Longer timeframes filter noise out by averaging over a longer period, at the cost of speed. Treating 1-minute wiggles as meaningful information is a classic beginner trap.',
    },
    {
      question: 'Why does our strategy confirm entries on 5-minute candles rather than 1-minute or hourly ones?',
      options: [
        'Five-minute charts are the only ones brokers provide free',
        'Hourly candles do not show wicks',
        'It is a balance: 1-minute closes trigger on noise, while hourly confirmation arrives so late that entry and stop are far from the level',
        'Five minutes is the timeframe central banks use',
      ],
      answer: 3,
      explanation:
        'Five minutes is long enough that a body close beyond the level represents a genuine push, and short enough that the entry is still near the level being broken. Keeping the timeframe fixed is what makes results comparable and testable.',
    },
  ],
  'market-structure': [
    {
      question: 'What defines an uptrend in market-structure terms?',
      options: [
        'Price being above a round number',
        'A sequence of higher highs and higher lows',
        'Three green candles in a row',
        'Price rising faster than it fell yesterday',
      ],
      answer: 1,
      explanation:
        'Higher highs with higher lows means buyers keep paying more and pullbacks stop above previous troughs. Anyone marking the same swing points reaches the same conclusion — description without guesswork.',
    },
    {
      question:
        'EUR/USD peaks at 1.0900, pulls back to 1.0850, peaks at 1.0940, pulls back to 1.0880, then peaks at 1.0970. How is this structure best described?',
      options: [
        'A downtrend, because price pulled back twice',
        'Sideways, because highs and lows are close together',
        'Unclear — structure cannot be judged from swing points',
        'An uptrend — highs are rising (1.0900, 1.0940, 1.0970) and so are the lows (1.0850, 1.0880)',
      ],
      answer: 3,
      explanation:
        'The description uses only the swing points, whatever any single candle within the move looked like. Pullbacks are a normal part of a trend, not evidence against it, provided the lows keep rising.',
    },
    {
      question: 'In an uptrend, price falls below the most recent higher low. What has happened, and what does it prove?',
      options: [
        'A structure break — the old description no longer fits, but a new downtrend is not confirmed until lower highs and lower lows form',
        'A confirmed reversal — a downtrend has definitely begun',
        'Nothing — structure breaks are meaningless',
        'The uptrend has strengthened',
      ],
      answer: 0,
      explanation:
        'Markets frequently break structure, drift sideways, then resume the original direction. Confirmation always lags, because you can only describe a downtrend once lower highs and lows exist — that is the price of describing reality instead of predicting it.',
    },
    {
      question: 'Why can the daily chart show an uptrend while the 5-minute chart shows a downtrend at the same moment?',
      options: [
        'One of the charts must be faulty',
        'Daily charts only update once a week',
        'Structure is timeframe-dependent — a pullback inside a daily uptrend can itself be a clean sequence of lower highs and lows on a short timeframe',
        'Brokers show retail traders different prices on short timeframes',
      ],
      answer: 2,
      explanation:
        'Both descriptions are correct at their own scale, like a staircase that climbs overall while each step is flat. Arguing about whether the market is bullish without naming a timeframe is meaningless.',
    },
  ],
  'support-and-resistance': [
    {
      question: 'Why does price often react at the same area more than once?',
      options: [
        'Because of physical forces at certain prices',
        'Because exchanges set official turning points',
        'Because traders remember — they buy again where price bounced, place orders hoping for a second chance, or sell to escape at break-even',
        'Because indicators force price to turn there',
      ],
      answer: 2,
      explanation:
        'Support and resistance are clustered human behaviour around memorable prices, including round numbers. There is no magic in the level itself — it holds, when it holds, because enough orders happen to be there.',
    },
    {
      question: 'Price dips 6 pips into the top of a support zone, then turns back up. How should you read that?',
      options: [
        'Support has broken decisively',
        'Normal behaviour — levels are zones, not hair-thin lines, and wicks overshooting into a zone are common; a body close well beyond the whole zone is a different event',
        'The zone was drawn in the wrong place and must be moved',
        'Proof that support never works',
      ],
      answer: 1,
      explanation:
        'Different traders place orders at slightly different prices around a memorable level, so the level in practice is the whole cluster. Drawing zones rather than lines sets healthy expectations about overshoots.',
    },
    {
      question: 'Support breaks decisively and price falls. Later, price rallies back up to that same zone and stalls. What is this called?',
      options: [
        'A margin call',
        'A doji',
        'Slippage',
        'Role reversal — broken support acting as resistance, often as trapped buyers sell to escape at break-even',
      ],
      answer: 3,
      explanation:
        'Role reversal is a tendency, never a law, and it is the idea behind the retest. It gives you a place to watch and a way to interpret what happens there — nothing more.',
    },
    {
      question: 'A level has held four times. Is it now guaranteed to hold a fifth time?',
      options: [
        'No — each test consumes orders waiting there, so a repeatedly tested level can weaken and eventually give way',
        'Yes — four holds make a level permanent',
        'Yes, provided you drew it as a thin line',
        'Only on a daily chart',
      ],
      answer: 0,
      explanation:
        'Repeated tests can weaken a level as easily as strengthen it, like a floorboard creaking louder each time. There is no reliable rule that converts touches into a probability.',
    },
  ],
  'trending-and-ranging-markets': [
    {
      question: 'What distinguishes a ranging market from a trending one?',
      options: [
        'In a range, price oscillates between support and resistance without sustained progress; in a trend, highs and lows keep progressing in one direction',
        'Ranges only happen at weekends',
        'Trends have no pullbacks; ranges have no direction at all',
        'Ranges move faster than trends',
      ],
      answer: 0,
      explanation:
        'Conditions are obvious in hindsight and genuinely ambiguous in real time — a range might be a pause before a trend resumes. EUR/USD spends a great deal of its time ranging or drifting rather than trending cleanly.',
    },
    {
      question:
        'A breakout trader keeps taking small losses: price breaks the top of a range, they buy, price falls back inside. What is the honest diagnosis?',
      options: [
        'The method is broken and should be abandoned immediately',
        'The broker is trading against them personally',
        'The method suits trends, and ranging conditions produce exactly this drip of small losses — the conditions do not suit it',
        'They should double their size to win it back faster',
      ],
      answer: 2,
      explanation:
        'Trend-following bleeds in ranges and range-trading gets run over when a trend erupts; neither family is superior in the abstract. Understanding this stops you abandoning a method during the very conditions it was always going to struggle in.',
    },
    {
      question: 'Why do most breakouts from ranges fail?',
      options: [
        'Because ranges are drawn incorrectly',
        'Because breakouts are illegal during quiet sessions',
        'Because price cannot leave a range once one forms',
        'The range reflects a genuine balance; a push beyond the edge triggers clustered stops, briefly exaggerating the move, and if no real new demand follows, price drifts back',
      ],
      answer: 3,
      explanation:
        'The burst of forced orders beyond the level looks like conviction but may be stops exhausting themselves. That is why confirmation rules exist — and why even a body close cannot guarantee follow-through.',
    },
    {
      question: 'When conditions turn against your method, what should you adapt?',
      options: [
        'Your rules, improvising trade by trade',
        'Your expectations and position size, so losing stretches are survivable — while keeping the rules fixed so the method stays testable',
        'Your broker, every losing week',
        'Your stop-loss, widening it whenever a trade goes against you',
      ],
      answer: 1,
      explanation:
        'Improvising converts a testable method into untestable mood-following. Judge a method over a large sample of trades, and record the condition you believed the market was in for each one.',
    },
  ],
  'breakouts-and-false-breakouts': [
    {
      question: 'What is a breakout?',
      options: [
        'Price moving beyond a level that previously contained it, such as a resistance zone or a session high',
        'A candle with a very long wick',
        'The moment a broker widens the spread',
        'Price returning to the middle of a range',
      ],
      answer: 0,
      explanation:
        'The level matters because it marks where one side previously ran out of strength. A breakout suggests the balance may have shifted — it is an event, not a promise of a sustained move.',
    },
    {
      question:
        'The range high is 1.0880. A 5-minute candle opens at 1.0876, spikes to 1.0892, then closes at 1.0878. Under our rules, is this a confirmed breakout?',
      options: [
        'Yes — price went 12 pips beyond the level',
        'Yes — any trade beyond the level counts',
        'No — that is a wick break: price visited beyond the level but closed back inside, and our confirmation needs a body close beyond it',
        'It depends on the candle colour',
      ],
      answer: 2,
      explanation:
        'A wick is a visit; a body close is price finishing the period out there. Wicks beyond levels happen constantly and mostly lead nowhere, so the stricter test filters out much of that noise.',
    },
    {
      question: 'Which of these helps create false breakouts?',
      options: [
        'Stop losses clustering just beyond obvious levels, so a push through triggers forced orders that briefly exaggerate the move',
        'Traders journaling their trades',
        'Candles closing with their bodies beyond a level',
        'Support zones being drawn too wide',
      ],
      answer: 0,
      explanation:
        'Once the burst of triggered stops ends, momentum can end with it, trapping the most eager breakout traders. False breakouts are common enough that any breakout method must budget for them rather than treat them as freak accidents.',
    },
    {
      question: 'After a confirmed break, price retraces back inside the range. What do our strategy rules say?',
      options: [
        'Cancel the trade immediately — the breakout has failed',
        'Double the position to average in',
        'Move the stop-loss to break-even at once',
        'Nothing changes — the trade is not cancelled on a retracement; that mechanical choice accepts more false breakouts in exchange for simplicity and consistency',
      ],
      answer: 3,
      explanation:
        'Cancelling on retracement would add a judgement call making every trade in the record slightly different. The 1:2 target is what makes accepting false breakouts arithmetically viable: winners pay for more than one loss each.',
    },
  ],
  'volatility-and-liquidity': [
    {
      question: 'What is the difference between volatility and liquidity?',
      options: [
        'They are two names for the same thing',
        'Volatility is how much and how quickly price moves; liquidity is how easily you can trade near the quoted price',
        'Volatility applies to shares and liquidity to forex',
        'Liquidity is how much price moves; volatility is the spread',
      ],
      answer: 1,
      explanation:
        'A market can be volatile while going nowhere overall, and can trend with modest candles. Confusing big movement with good opportunity is a trap — big movement mainly means bigger risk per pip of stop distance.',
    },
    {
      question:
        'Recent daily candles have mostly covered 50 to 70 pips from high to low. What does that imply for a stop-loss 12 pips away?',
      options: [
        'It is generous — 12 pips is most of a day range',
        'Stop distance should never be compared with daily range',
        'It sits well inside one day ordinary wandering and is likely to be touched by noise',
        'It guarantees the trade will be stopped out at a profit',
      ],
      answer: 2,
      explanation:
        'Average-range thinking judges stops and targets against how far price normally moves, not against round numbers. Indicators such as ATR simply automate that calculation.',
    },
    {
      question: 'What happens when liquidity thins, such as around major news or in quiet hours?',
      options: [
        'Spreads narrow and fills improve',
        'Trading becomes free of cost',
        'Price stops moving altogether',
        'Spreads widen and slippage becomes more likely, so stops may fill several pips beyond their level',
      ],
      answer: 3,
      explanation:
        'The same strategy faces different spreads and fill quality at different hours. Recording the time and spread of each trade in your journal shows this in your own data.',
    },
    {
      question:
        'You risk a fixed £10 per trade. One setup needs a 25-pip stop, another a 50-pip stop. Ignoring exchange-rate effects, what pip values keep the risk at £10?',
      options: [
        '£0.40 per pip for the 25-pip stop, and £0.20 per pip for the 50-pip stop — wider stop, smaller size',
        '£0.40 per pip for both',
        '£2.50 per pip and £5 per pip',
        'Pip value does not affect money risk',
      ],
      answer: 0,
      explanation:
        'Risk is stop distance multiplied by pip value, so doubling the stop means halving the size to keep risk constant. Keeping size fixed while stop distance changes makes money risk vary wildly.',
    },
  ],
  'economic-news-and-fundamentals': [
    {
      question: 'Why do interest rates matter so much to a currency?',
      options: [
        'They do not — only chart patterns move currencies',
        'Higher rates make a currency illegal to trade',
        'Money tends to flow towards higher returns, so a rate rise can support a currency and a cut can weaken it — and the difference between two currencies rates is a constant influence on a pair',
        'Rates only affect bond markets, never forex',
      ],
      answer: 2,
      explanation:
        'Interest rates, inflation and employment are the main fundamental forces behind major currencies. Inflation data matters largely for what it implies about future rate decisions.',
    },
    {
      question:
        'A central bank raises rates, yet its currency falls. What is the most likely explanation from the lesson?',
      options: [
        'Rate rises always weaken a currency',
        'The rise was widely expected and already priced in, and gloomy language in the statement or press conference disappointed traders',
        'The market was closed',
        'Currencies never react to central banks',
      ],
      answer: 1,
      explanation:
        'The surprise usually comes from the statement and tone, not the decision itself, and these events unfold over an hour or more with price swinging both ways. Trading through that on a small account is closer to gambling on phrasing than applying a strategy.',
    },
    {
      question: 'What is a red-folder event, and what is the sensible calendar habit?',
      options: [
        'A broker promotion; sign up before it expires',
        'A weekend market closure; avoid checking charts',
        'A trading signal; enter as soon as it appears',
        'A high-impact scheduled release that can move markets sharply; check each morning which EUR and USD events fall in your trading window, with the calendar set to UK time',
      ],
      answer: 3,
      explanation:
        'The calendar is a risk-management tool first and a trading tool second. Knowing when the storm is scheduled is valuable even if you never trade it — and a wrong timezone can catch you out by an hour.',
    },
    {
      question: 'Employment grows strongly, but the currency falls on the release. Why can that happen?',
      options: [
        'Markets react to surprises versus forecasts — if even stronger growth was expected, the good news was already priced in and the actual figure disappointed',
        'Strong employment is always bad for a currency',
        'The forecast column on calendars is decorative',
        'Currencies move randomly and never respond to data',
      ],
      answer: 0,
      explanation:
        'Trading a headline means betting against the combined forecast of every professional desk, in the seconds when spreads are widest and liquidity thinnest. That combination is why our approach does not trade the news.',
    },
  ],
  'technical-indicators': [
    {
      question: 'What is a technical indicator, at heart?',
      options: [
        'A calculation performed on past price data — it contains no information that was not already in the price history',
        'A forecast produced by the broker',
        'A measure of what institutions will do next',
        'A guarantee that a trend will continue',
      ],
      answer: 0,
      explanation:
        'An indicator rearranges and summarises history to make features easier to see. When three indicators agree, you have not gathered three independent witnesses — you have asked the same witness the same question three ways.',
    },
    {
      question:
        'The last three hourly closes are 1.0800, 1.0820 and 1.0840. What is the 3-period moving average?',
      options: ['1.0840', '1.0800', '1.0860', '1.0820'],
      answer: 3,
      explanation:
        'Add the closes and divide by three: (1.0800 + 1.0820 + 1.0840) ÷ 3 = 1.0820. Price above its average suggests short-term strength, but an average of past prices must lag behind turns — smoothing and lag are the same thing.',
    },
    {
      question: 'RSI rises above 70 during a strong uptrend. What does the lesson say about selling on that alone?',
      options: [
        'It is the correct move — overbought means price must fall',
        'It is a reliable way to fight a trend — RSI can sit above 70 for days while price keeps climbing, because it describes how far price has travelled, not that it has travelled too far',
        'RSI above 70 means the market is about to close',
        'You should buy more, because RSI predicts continuation',
      ],
      answer: 1,
      explanation:
        'Overbought and oversold are misleading labels. RSI and MACD can describe momentum honestly, but neither can tell you whether momentum will continue or reverse.',
    },
    {
      question: 'Why does our strategy use no indicators for entries?',
      options: [
        'Indicators are banned by the FCA',
        'Indicators do not work on EUR/USD',
        'The entry question — has a 5-minute candle closed outside the range with its body beyond the level — is answered by the candle itself, and adding filters without testing them would be assumption, not evidence',
        'Because indicators are too expensive',
      ],
      answer: 2,
      explanation:
        'Every tool on your chart should earn its place by answering a question your rules actually ask. Price is the evidence and indicators are summaries of it — no summary outranks the thing it summarises.',
    },
  ],
};
