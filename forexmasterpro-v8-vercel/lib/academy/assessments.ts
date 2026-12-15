// ForexMasterProFX Academy — stage and final assessments (Phase 2).
// Ten questions per stage, fifteen for the final. Education only.

import type { Assessment } from './quiz-types';

export const ASSESSMENTS: Assessment[] = [
  {
    id: 'stage-1',
    title: 'Stage 1 Assessment — Forex Foundations',
    description:
      'Ten questions covering currency pairs, pips, lot sizes, spreads, leverage, sessions, brokers and order types. You need 70% to pass, and you can retake the assessment as often as you like — review the explanations and try again.',
    questions: [
      {
        question: 'EUR/USD is quoted at 1.0850. What does that price mean?',
        options: [
          'One US dollar buys 1.0850 euros',
          'You must deposit 1.0850 euros to trade',
          'The euro has risen 1.0850% today',
          'One euro buys 1.0850 US dollars',
        ],
        answer: 3,
        explanation:
          'The first currency is the base and the second is the quote: the price is how much quote currency one unit of base buys, so one euro buys 1.0850 dollars.',
      },
      {
        question: 'EUR/USD moves from 1.0850 to 1.0925. How many pips has it risen?',
        options: ['75 pips', '7.5 pips', '750 pips', '0.75 pips'],
        answer: 0,
        explanation:
          'One pip on EUR/USD is 0.0001. The move is 0.0075, and 0.0075 ÷ 0.0001 = 75 pips.',
      },
      {
        question: 'What is the pip value, in quote-currency terms, of a 0.30-lot EUR/USD position?',
        options: ['About $1 per pip', 'About $3 per pip', 'About $30 per pip', 'About $0.30 per pip'],
        answer: 1,
        explanation:
          'Pip value scales with size: a standard lot is about $10 per pip, so 0.30 lots (30,000 units) is about $3 per pip.',
      },
      {
        question: 'A broker quotes bid 1.0850 and ask 1.0852. What is the spread, and what does it mean for a new trade?',
        options: [
          '20 pips; the broker pays you to trade',
          '2 pips; you buy at the higher ask and sell at the lower bid, so every trade starts slightly in the red',
          '2 pips; you always trade at the better price',
          '0.2 pips; spreads do not affect results',
        ],
        answer: 1,
        explanation:
          'The gap between bid and ask is the spread, here 2 pips. You always trade at the worse price, so a trade must first clear the spread to profit.',
      },
      {
        question: 'With leverage of 1:30, roughly how much margin is required to control a £30,000 position?',
        options: ['£900,000', '£30,000', '£1,000', '£30'],
        answer: 2,
        explanation:
          'Margin required = position value ÷ leverage, so £30,000 ÷ 30 = £1,000. Leverage magnifies losses just as efficiently as gains.',
      },
      {
        question: 'You sell EUR/USD expecting the price to fall, then later buy it back to close. What have you done?',
        options: [
          'Gone long, then added to the position',
          'Gone short, then closed by doing the opposite trade',
          'Placed a limit order that can never fill',
          'Bought a currency pair outright, like shares',
        ],
        answer: 1,
        explanation:
          'Going short means selling expecting a fall, and closing means doing the opposite trade — buying back. Your broker handles the mechanics.',
      },
      {
        question: 'Which statement about the forex market’s structure is correct?',
        options: [
          'It is decentralised and over-the-counter, running 24 hours a day, five days a week, as financial centres open and close',
          'Only banks are allowed to participate',
          'It trades on one central exchange with one official price',
          'It is open 24 hours a day, seven days a week',
        ],
        answer: 0,
        explanation:
          'There is no single exchange or official price. Retail traders access the market through brokers, which is why regulation and client protections matter.',
      },
      {
        question: 'Why do quiet trading periods deserve extra caution?',
        options: [
          'Quiet periods guarantee profitable trades',
          'Prices cannot move at all in quiet periods',
          'Spreads can widen and moves may not follow through, so fills and breakouts are less reliable',
          'Brokers close all accounts overnight',
        ],
        answer: 2,
        explanation:
          'Thin liquidity means wider spreads and less dependable movement. Matching your approach to session conditions beats trading at all hours.',
      },
      {
        question: 'What does FCA regulation of a UK broker bring for retail clients?',
        options: [
          'Free trading with no spreads',
          'A promise that the broker will trade for you',
          'Guaranteed profits and no losing trades',
          'Leverage caps, negative balance protection, segregated client money and complaint routes — and you can verify the firm on the FCA Register',
        ],
        answer: 3,
        explanation:
          'Regulation provides protections, not profits. Negative balance protection means you cannot lose more than your deposit — but you can still lose all of it.',
      },
      {
        question: 'Which pairing of order types is correct?',
        options: [
          'Pending orders always fill, whatever price does',
          'A market order waits for a better price; a limit order executes immediately',
          'A market order executes immediately at the best available price; a limit order waits for a better price; a stop order triggers on a break through a level',
          'A stop-loss banks planned profit; a take-profit caps planned loss',
        ],
        answer: 2,
        explanation:
          'Pending orders only open a trade if price reaches the specified level. Decide both exits — stop-loss and take-profit — before entering any trade.',
      },
    ],
  },
  {
    id: 'stage-2',
    title: 'Stage 2 Assessment — Understanding the Market',
    description:
      'Ten questions covering charts, candlesticks, timeframes, market structure, support and resistance, breakouts, volatility, news and indicators. You need 70% to pass, and you can retake the assessment as often as you like.',
    questions: [
      {
        question: 'A candle opens at 1.0860, reaches a high of 1.0890 and a low of 1.0855, and closes at 1.0880. What does the body show?',
        options: [
          'Price fell 20 pips during the period',
          'The candle covers exactly one day',
          'Price rose from open to close by 20 pips, with wicks reaching the high and low',
          'Price never traded below 1.0860',
        ],
        answer: 2,
        explanation:
          'The body spans open to close — here a rise of 0.0020, or 20 pips — while the wicks reach to the high and low. Close above open is a bullish candle.',
      },
      {
        question: 'A doji forms after a long rise, but price then continues upward. What is the lesson?',
        options: [
          'Where a formation forms matters, patterns fail often, and none of them predict',
          'Candlestick formations should never be looked at',
          'Dojis always predict reversals, so the data must be wrong',
          'You should have traded bigger on the doji',
        ],
        answer: 0,
        explanation:
          'A doji shows indecision, not a guaranteed turn. Context matters more than shape, and hindsight makes patterns look far more reliable than they are.',
      },
      {
        question: 'What changes when you switch a chart from the 5-minute timeframe to the daily timeframe?',
        options: [
          'The market itself becomes calmer',
          'Only the lens changes: each candle now covers a day instead of five minutes, so noise falls away and major levels stand out',
          'Your open trades are closed automatically',
          'The pair becomes a different instrument',
        ],
        answer: 1,
        explanation:
          'A timeframe is the period each candle covers. Short timeframes are full of noise; longer ones are slower but cleaner, and higher timeframes give context.',
      },
      {
        question: 'Price makes a higher high, then a higher low, then another higher high. How is that structure described?',
        options: [
          'A guaranteed continuation',
          'A sideways range',
          'An uptrend, defined by higher highs and higher lows',
          'A downtrend',
        ],
        answer: 2,
        explanation:
          'Higher highs with higher lows define an uptrend, and lower highs with lower lows a downtrend. Structure describes what price has done; it never guarantees what comes next.',
      },
      {
        question: 'How should support and resistance levels be treated?',
        options: [
          'As exact prices that price can never cross',
          'As zones where price reacted before, drawn before price arrives and never redrawn to fit the past',
          'As levels that get stronger with every test, without exception',
          'As lines you move until they explain every past turn',
        ],
        answer: 1,
        explanation:
          'Levels are areas formed by clustered trader behaviour, not exact prices. Wicks overshoot, body closes matter more, and repeated tests can weaken a level as easily as strengthen it.',
      },
      {
        question: 'A breakout-based approach keeps losing small amounts during a long sideways market. What is the most likely explanation?',
        options: [
          'Most breakouts from ranges fail, and trend-following bleeds in ranging conditions — a known cost to budget for',
          'The broker is moving prices against the strategy',
          'The strategy needs a bigger position size',
          'Breakouts are guaranteed in ranges, so something else is broken',
        ],
        answer: 0,
        explanation:
          'Strategies suit some conditions and bleed in others. False breakouts are common, which is why confirmation rules and modest win-rate expectations exist.',
      },
      {
        question: 'Price pokes a wick beyond a range boundary but the candle closes back inside. What has happened?',
        options: [
          'Nothing at all — wicks carry no information',
          'A visit beyond the level, not a body close out there; it may be a false breakout trapping early entrants',
          'A guaranteed reversal signal',
          'A confirmed breakout',
        ],
        answer: 1,
        explanation:
          'A wick is a visit; a body close is price finishing the period beyond the level. That distinction is the heart of the confirmation rule taught in this Academy.',
      },
      {
        question: 'During a major news release, spreads widen sharply and your stop fills worse than planned. Which concepts explain this?',
        options: [
          'Candlestick formations',
          'Support and resistance',
          'Leverage and margin',
          'Thin liquidity and high volatility: trading near the quoted price becomes harder, so slippage is more likely',
        ],
        answer: 3,
        explanation:
          'Volatility is how much price moves; liquidity is how easily you can trade near the quoted price. Around news, both turn against tidy fills.',
      },
      {
        question: 'A central bank raises interest rates, yet its currency falls. How can that be?',
        options: [
          'Rate rises always weaken a currency',
          'The economic calendar must have been wrong',
          'Currencies never react to interest rates',
          'Markets react to surprises versus expectations, so if a bigger rise was expected, the actual decision can disappoint',
        ],
        answer: 3,
        explanation:
          'Central bank decisions move markets through expectations and tone, not just the headline rate. Good news can still send a currency down.',
      },
      {
        question: 'What is true of moving averages, RSI and MACD?',
        options: [
          'They are calculations on past price, so they lag behind turns and predict nothing by themselves',
          'Our strategy entries depend on all three agreeing',
          'An overbought RSI reading means price is about to fall',
          'They contain information from outside the price history',
        ],
        answer: 0,
        explanation:
          'Indicators summarise price history; they add no new information. That is why the entries taught here use no indicators — just the range, the candle and a body close.',
      },
    ],
  },
  {
    id: 'stage-3',
    title: 'Stage 3 Assessment — Developing a Trading Edge',
    description:
      'Ten questions covering edge, risk-to-reward, break-even win rates, expectancy, position sizing, stops, drawdowns, sample sizes, testing and the Sydney Breakout rules. You need 70% to pass, and retakes are unlimited.',
    questions: [
      {
        question: 'A friend says their method “has an edge” because it won four trades last week. What is the fairest response?',
        options: [
          'Edges only exist in casinos',
          'An edge is a repeatable advantage in the average outcome over many trades, after costs — four trades cannot show that',
          'Four wins prove an edge beyond doubt',
          'Win rate is the only measure that matters',
        ],
        answer: 1,
        explanation:
          'Short runs prove very little in either direction. Evidence needs defined rules, honest testing and a meaningful sample, with costs included.',
      },
      {
        question: 'What win rate breaks even, before costs, at a 1:1.5 risk-to-reward ratio?',
        options: ['40.0%', '50.0%', '60.0%', '33.3%'],
        answer: 0,
        explanation:
          'Break-even win rate = 1 ÷ (1 + 1.5) = 1 ÷ 2.5 = 40.0%. Costs push the real figure higher.',
      },
      {
        question: 'A strategy wins 45% of trades at +2R and loses 55% at −1R. What is its expectancy before costs?',
        options: ['−0.10R per trade', '+0.90R per trade', '+1.35R per trade', '+0.35R per trade'],
        answer: 3,
        explanation:
          'Expectancy = 0.45 × 2 − 0.55 × 1 = 0.90 − 0.55 = +0.35R per trade. Positive expectancy describes the average, never the next trade.',
      },
      {
        question: 'On a £6,000 account you risk 0.5% (£30) with a 15-pip stop on EUR/USD. Ignoring exchange-rate adjustment, what size does the formula give?',
        options: ['30,000 units (0.30 lots)', '45,000 units (0.45 lots)', '10,000 units (0.10 lots)', '20,000 units (0.20 lots)'],
        answer: 3,
        explanation:
          'A 15-pip stop is 0.0015 in price terms, so 30 ÷ 0.0015 = 20,000 units. Size always follows the stop distance and the amount risked.',
      },
      {
        question: 'Why is choosing a very tight stop purely so you can trade a larger position a common beginner error?',
        options: [
          'Tight stops make targets unreachable',
          'Normal market noise stops you out of trades that might have worked, and costs become a large fraction of your risk',
          'Brokers ban tight stops',
          'Position size cannot be calculated from a tight stop',
        ],
        answer: 1,
        explanation:
          'A 1-pip spread is 10% of a 10-pip stop, and small wiggles against entry are normal. The stop belongs at the invalidation point, with size adjusted to fit.',
      },
      {
        question: 'An account falls 25% from its peak. What gain is needed to recover to that peak?',
        options: ['33.3%', '25.0%', '50.0%', '30.0%'],
        answer: 0,
        explanation:
          'Recovery gain = 0.25 ÷ (1 − 0.25) = 0.25 ÷ 0.75 = 33.3%. This asymmetry is why keeping drawdowns shallow matters so much.',
      },
      {
        question: 'At a 44% win rate, five losses in a row starting at any given trade has a probability of about 5.5%. Across a few hundred trades, what should you expect?',
        options: [
          'Runs of five or more losses are expected to happen multiple times',
          'It will almost certainly never happen',
          'It proves the strategy is broken when it happens',
          'A win becomes due immediately afterwards',
        ],
        answer: 0,
        explanation:
          'With hundreds of possible starting points, a 5.5% event per starting point is bound to appear. Losing streaks are weather, not a verdict.',
      },
      {
        question: 'Which backtest practice is a form of cherry-picking?',
        options: [
          'Fixing the rules and test period in advance',
          'Deducting an allowance for spread on every trade',
          'Skipping qualifying setups that look like losers and quietly dropping the worst month',
          'Recording no-trade days as well as trades',
        ],
        answer: 2,
        explanation:
          'Honest testing records every qualifying trade, including ugly ones and losing months. A backtest with no uncomfortable stretches has probably been flattered.',
      },
      {
        question: 'A 5-minute candle closes with its body below the Sydney range low before the cutoff. The most recent swing inside the range is 30 pips above your entry. What are the stop and target?',
        options: [
          'Stop at the range high, wherever that is; target wherever feels right',
          'No stop is needed once a break is confirmed',
          'Stop at that swing, 30 pips above entry; target 60 pips below entry for 1:2',
          'Stop 30 pips below entry; target 60 pips above',
        ],
        answer: 2,
        explanation:
          'A confirmed downside break means a short trade, the stop sits at the most recent defined swing back inside the range, and the target is twice the stop distance.',
      },
      {
        question: 'You want to change a rule in your mechanical plan after a painful loss. What is the correct process?',
        options: [
          'Never change any plan, ever',
          'Change it immediately, before the next setup',
          'Change it mid-trade so the open position benefits',
          'Wait for the scheduled review, test the change on historical or demo data, then trade the new version exactly',
        ],
        answer: 3,
        explanation:
          'Plans are reviewed on a schedule, not in the emotional aftermath of one loss. Untested mid-streak edits quietly turn a mechanical system into a discretionary one.',
      },
    ],
  },
  {
    id: 'stage-4',
    title: 'Stage 4 Assessment — Becoming a Disciplined Trader',
    description:
      'Ten questions covering trading psychology, FOMO and revenge trading, overtrading, patience, journalling, performance measurement, routine, prop firms, scams and your 30-day demo challenge. You need 70% to pass, and you can retake it whenever you wish.',
    questions: [
      {
        question: 'A trade is in profit but short of target, and you close it early because watching the profit shrink feels unbearable. Which force is at work, and what does it cost?',
        options: [
          'Decision fatigue; it only matters late at night',
          'Loss aversion; repeated early exits shrink average wins and can break a 1:2 strategy’s maths',
          'Forward testing; it improves expectancy',
          'Good risk management; it costs nothing',
        ],
        answer: 1,
        explanation:
          'Loss aversion makes protecting a feeling feel urgent. A 1:2 strategy that keeps taking small wins needs a far higher win rate to survive.',
      },
      {
        question: 'Price runs strongly without you and social media is full of other people’s wins. You want to chase an entry with no defined stop. What is happening?',
        options: [
          'A valid setup has appeared',
          'Normal position sizing',
          'The market owes you the move',
          'FOMO — a trade taken to fix a feeling, not because a tested setup appeared',
        ],
        answer: 3,
        explanation:
          'A missed move costs you nothing; a chased entry with no plan can cost a great deal. Other people’s highlight reels say nothing about your next trade.',
      },
      {
        question: 'Which habit is a quiet form of overtrading?',
        options: [
          'Closing the platform after your one trade',
          'Recording no-trade days in your journal',
          'Dropping to a lower timeframe out of boredom, where there is always a pattern to trade',
          'Taking only setups your written rules authorise',
        ],
        answer: 2,
        explanation:
          'Boredom manufactures activity and a second, untested strategy alongside the real one. Give waiting a job, or leave the screen.',
      },
      {
        question: 'How should a week with no qualifying setups and no trades be judged?',
        options: [
          'As a reason to lower your standards next week',
          'As proof the strategy never works',
          'As a wasted week that must be made up for',
          'As correct execution, if you followed the plan and stayed out — process consistency is what you control',
        ],
        answer: 3,
        explanation:
          'Consistency of results is not on offer from any real strategy. A no-trade day executed to plan is a correct day, not a failure.',
      },
      {
        question: 'Which journal entry is the most useful?',
        options: [
          'Every trade recorded promptly with entry, stop, target, risk, result in R, plan followed yes or no, an honest line about your state, and a screenshot',
          'Profit in pounds, with no other detail',
          'Only the winning trades, written up a week later',
          'A prediction of tomorrow’s direction',
        ],
        answer: 0,
        explanation:
          'Memory edits your history; a complete, honest journal replaces stories with evidence. The embarrassing entries are precisely the ones you most need.',
      },
      {
        question: 'Over 30 trading days you followed your plan exactly on 27 of them. What is your plan adherence, and why does it matter?',
        options: [
          '27%; it does not matter',
          '90%; adherence is the metric most under your control, and the strategy cannot be judged until it is high',
          '100%, because three days were no-trade days',
          '73%; only profit matters',
        ],
        answer: 1,
        explanation:
          '27 ÷ 30 = 90% adherence. Until you are actually trading the strategy as written, its results tell you little about the strategy itself.',
      },
      {
        question: 'What is the purpose of a cutoff time such as 12:00 UK time in a daily routine?',
        options: [
          'Brokers stop accepting orders at midday',
          'Trades after midday are always bad',
          'It gives your trading day a decided ending, so hoping and forcing trades cannot stretch all afternoon',
          'It guarantees a trade every day',
        ],
        answer: 2,
        explanation:
          'The cutoff is structure, not superstition: if the range has not broken by then, it is a no-trade day and the platform closes.',
      },
      {
        question: 'A prop firm challenge has a daily drawdown limit and a trailing overall limit. What is the key risk to understand?',
        options: [
          'Daily limits can be ignored if the overall limit is fine',
          'Drawdown limits only apply after you are funded',
          'Trailing limits become easier the more profit you make',
          'Breaching either limit ends the challenge, and the trailing floor rises with your equity highs, so giving back gains can fail you',
        ],
        answer: 3,
        explanation:
          'Challenges are usually lost on drawdown limits, not profit targets. Practise respecting both limits free on demo before paying any fee.',
      },
      {
        question: 'Which combination should make you walk away from a trading offer?',
        options: [
          'Guaranteed returns, lifestyle marketing, countdown pressure and no traceable company details',
          'Education that encourages demo practice first',
          'A firm you can find on the FCA Register with matching contact details',
          'A plainly explained method, honest risks and a verifiable record',
        ],
        answer: 0,
        explanation:
          'Guarantees, urgency, secrecy and lifestyle imagery are the consistent red flags of trading scams. Checking a firm takes ten minutes; recovering money from a fake one is usually impossible.',
      },
      {
        question: 'What defines success in the 30-day demo challenge?',
        options: [
          'Beating other traders’ results',
          'High plan adherence and a complete, honest journal — profit over 30 days proves little either way',
          'Taking a trade every single day',
          'Finishing in profit, by whatever means',
        ],
        answer: 1,
        explanation:
          'Thirty days tests your execution, not the strategy’s edge. Afterwards, continuing on demo, going tiny live with affordable money, or stopping are all respectable choices.',
      },
    ],
  },
  {
    id: 'final',
    title: 'Final Assessment — The Complete Academy',
    description:
      'Fifteen questions drawn from all four stages: foundations, reading the market, developing an edge, and disciplined execution. You need 70% to pass, and retakes are unlimited — treat every attempt as part of the learning.',
    questions: [
      {
        question: 'EUR/USD rises from 1.0780 to 1.0855. How many pips is that, and what does the rise mean?',
        options: [
          '75 pips; both currencies strengthened',
          '75 pips; the euro strengthened relative to the dollar',
          '7.5 pips; the dollar strengthened against the euro',
          '750 pips; the euro strengthened relative to the dollar',
        ],
        answer: 1,
        explanation:
          'The move is 0.0075, which is 75 pips at 0.0001 per pip. A rising pair price means the base currency, the euro, strengthened relative to the quote currency.',
      },
      {
        question: 'Why does every trade start slightly in the red?',
        options: [
          'Leverage always creates an immediate loss',
          'Prices always move against new positions',
          'Brokers add a penalty to new trades',
          'You buy at the higher ask and sell at the lower bid, so the spread must be cleared before profit',
        ],
        answer: 3,
        explanation:
          'The spread is a cost on every trade, and it scales with position size. It is one reason achieved results are worse than tidy planned ratios.',
      },
      {
        question: 'A £1,000 account controls a £30,000 position at 1:30 leverage, and price moves 1% against it. Roughly what is lost?',
        options: ['£30', '£300 — about 30% of the account', '£10', '£100'],
        answer: 1,
        explanation:
          'One percent of £30,000 is £300. Leverage magnifies losses just as efficiently as gains, which is why position sizing starts from risk, not from maximum leverage.',
      },
      {
        question: 'A candle has a small body near the top of its range and a long lower wick. What is the careful reading?',
        options: [
          'Price is certain to rise next',
          'The candle must be a daily candle',
          'Wicks show where price never traded',
          'Prices were visited far below and rejected — a clue about the period, not a guarantee of what comes next',
        ],
        answer: 3,
        explanation:
          'The body spans open to close and wicks reach the high and low. A long wick suggests rejection of extreme prices, but formations fail often and context matters most.',
      },
      {
        question: 'Price makes lower highs and lower lows on the timeframe you are watching. What do you have, and what does it not give you?',
        options: [
          'Proof that support will hold',
          'A downtrend by structure, but no guarantee it continues or reverses at any particular point',
          'A ranging market, and a signal to buy',
          'An uptrend, and certainty it will continue',
        ],
        answer: 1,
        explanation:
          'Structure describes what price has done on that timeframe. A structure break means the old description no longer fits — not that a reversal is guaranteed.',
      },
      {
        question: 'Which event confirms a breakout under the rules taught in this Academy?',
        options: [
          'A 5-minute candle closing outside the level with a body break',
          'A wick poking beyond the level during a candle',
          'Price touching the level three times',
          'An indicator crossing a threshold',
        ],
        answer: 0,
        explanation:
          'Confirmation is a 5-minute candle body closing beyond the boundary. Wick-only breaks are visits, not confirmation, and false breakouts remain a known cost.',
      },
      {
        question: 'What win rate breaks even, before costs, at a 1:2 risk-to-reward ratio — and what do costs do to it?',
        options: [
          '50.0%, and costs lower it',
          '25.0%, and costs leave it unchanged',
          '33.3%, and costs lower it',
          '33.3%, and costs raise the win rate you actually need',
        ],
        answer: 3,
        explanation:
          'Break-even at 1:2 is 1 ÷ 3 = 33.3% before costs. Spreads and slippage shrink wins and enlarge losses, pushing the real break-even higher.',
      },
      {
        question: 'The genuine backtest recorded 99 wins and 128 losses at +2R and −1R. What are the net result and expectancy?',
        options: [
          'Net +198R, expectancy about +0.87R per trade',
          'Net +29R, expectancy about +0.13R per trade',
          'Net +70R over 227 trades, expectancy about +0.31R per trade before costs',
          'Net −29R, because losses outnumber wins',
        ],
        answer: 2,
        explanation:
          'Wins give 99 × 2 = +198R and losses cost 128R, leaving +70R. Shared across 227 trades that is about +0.31R per trade, before costs and with stated limitations.',
      },
      {
        question: 'On a £10,000 account you risk 1% (£100) with a 50-pip stop on EUR/USD. Ignoring exchange-rate adjustment, what position size fits?',
        options: ['10,000 units (0.10 lots)', '100,000 units (1.00 lot)', '50,000 units (0.50 lots)', '20,000 units (0.20 lots)'],
        answer: 3,
        explanation:
          'A 50-pip stop is 0.0050 in price terms, so 100 ÷ 0.0050 = 20,000 units. Wider stops need smaller positions so the amount risked stays constant.',
      },
      {
        question: 'An account loses 50% of its value. What gain is required to get back to the starting point?',
        options: ['50%', '100%', '75%', '25%'],
        answer: 1,
        explanation:
          'Recovery gain = 0.50 ÷ (1 − 0.50) = 100%. This asymmetry is the mathematical core of keeping risk per trade small.',
      },
      {
        question: 'The live diary shared after the fact stands at 11 trades: 7 wins, 4 losses, +10R. What does it prove?',
        options: [
          'Future profits are assured',
          'The backtest must be wrong',
          'Very little yet — it is a small sample, honestly labelled, whose meaning grows as trades accumulate',
          'The strategy wins about 64% of the time in the long run',
        ],
        answer: 2,
        explanation:
          'Eleven trades is far too small a sample to estimate a win rate or expectancy. The diary shows trades taken and recorded as described, nothing more.',
      },
      {
        question: 'It is 12:20 UK time, no trade has been taken, and the Sydney range has just broken cleanly. What does the strategy say?',
        options: [
          'Take the trade — the break is clean',
          'Take it at half size because it is late',
          'No trade: the range had not broken by the 12:00 UK cutoff, so it is a no-trade day',
          'Take two trades to make up for the quiet morning',
        ],
        answer: 2,
        explanation:
          'Late breaks were not part of the tested rules. Recording “no trade” and closing the platform is the correct, complete action for the day.',
      },
      {
        question: 'After a planned −1R loss, you feel an urge to take an immediate, bigger trade to win the money back. What is this, and what is the planned response?',
        options: [
          'Revenge trading; journal the loss, walk away, and remember the one-trade-a-day rule has already ended your day',
          'Position sizing; double up as the plan allows',
          'FOMO; chase the next moving pair',
          'Good aggression; take the trade quickly',
        ],
        answer: 0,
        explanation:
          'Revenge trades are taken to fix a feeling and tend to compound into the afternoons that kill accounts. Circuit-breakers and structural limits exist for exactly this moment.',
      },
      {
        question: 'A trade risks £50, reaches half of its 1:2 target, and you close it there for £50 profit. How is it recorded, and what is the concern if this becomes a habit?',
        options: [
          '+1R; repeated early exits shrink average wins below the planned +2R and undermine expectancy',
          '+0.5R; profits should never be taken',
          '+2R; no concern at all',
          '−1R; the journal must be wrong',
        ],
        answer: 0,
        explanation:
          '£50 profit on £50 risked is +1R. Recording in R makes the pattern visible: achieved results, not planned ratios, decide whether a strategy works.',
      },
      {
        question: 'An offer promises guaranteed monthly returns, sells “buy now, sell now” signals, and pressures you to pay today by bank transfer to a personal account. What is the right response?',
        options: [
          'Ask for a discount, then pay',
          'Pay quickly before the offer expires',
          'Walk away: guaranteed returns, signal selling, pressure and untraceable payment are classic scam red flags',
          'Deposit a small amount to test it',
        ],
        answer: 2,
        explanation:
          'No legitimate teacher needs your money, your urgency or your account login. A method you understand can be tested and improved; rented signals cannot.',
      },
    ],
  },
];
