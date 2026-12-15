// ForexMasterProFX Academy — Stage 3 lesson quizzes (Phase 2).
// Four questions per lesson (five for the Sydney Breakout lesson),
// keyed by exact lesson slug. Education only.

import type { LessonQuizMap } from './quiz-types';

export const STAGE_3_QUIZZES: LessonQuizMap = {
  'what-is-a-trading-edge': [
    {
      question: 'Which description best fits a trading edge?',
      options: [
        'A win rate above 80%, whatever the losses look like',
        'A strong feeling about where price will go next',
        'A repeatable advantage that makes the average outcome positive over many trades, after costs',
        'A method that has won its last five trades',
      ],
      answer: 2,
      explanation:
        'An edge is a statistical property of a repeatable process, measured over many trades and after spreads and other costs. It says nothing certain about any single trade.',
    },
    {
      question: 'A trader wins 44% of trades, making +2R on wins and losing −1R on losses. What is the fairest conclusion?',
      options: [
        'The average outcome can still be positive, because each win is worth two losses',
        'The method is guaranteed to profit every month',
        'The win rate alone proves there is an edge',
        'The method must be losing, because most trades lose',
      ],
      answer: 0,
      explanation:
        'Losing more often than you win can still work when wins are larger than losses: 0.44 × 2 − 0.56 × 1 = +0.32R per trade before costs. It is an average, never a monthly guarantee.',
    },
    {
      question: 'How does a trader’s edge differ from a casino’s edge in roulette?',
      options: [
        'The casino knows where the ball will land, while traders never do',
        'The casino’s edge is built into the game’s rules, while a trader’s edge is estimated from past data and can decay',
        'A trader’s edge is certain once a backtest looks good',
        'There is no difference at all',
      ],
      answer: 1,
      explanation:
        'The green zero makes the casino’s advantage mathematically certain. A trader’s edge is only evidence from past data, and markets change, so it must keep being measured.',
    },
    {
      question: 'Someone advertises a “90% win rate” but shows nothing else. What is missing before you can judge it?',
      options: [
        'Nothing — 90% is proof enough',
        'Only the name of the pair traded',
        'The colour of their charts',
        'The average win, the average loss, the number of trades and the costs',
      ],
      answer: 3,
      explanation:
        'A high win rate can hide rare losses that wipe out many small wins. Without average win, average loss, sample size and costs, you have marketing rather than evidence.',
    },
  ],
  'risk-to-reward-ratios': [
    {
      question: 'You risk £40 on a trade planned at a 1:2 risk-to-reward ratio. What profit does the target represent, before costs?',
      options: ['£80', '£120', '£20', '£40'],
      answer: 0,
      explanation:
        'A 1:2 ratio risks one unit to make two, so a £40 risk has an £80 target before costs.',
    },
    {
      question: 'An illustrative long entry is 1.0860, the stop is 1.0835 and the target is 1.0910. What is the planned ratio?',
      options: ['2:1', '1:2', '1:1', '1:3'],
      answer: 1,
      explanation:
        'The stop is 25 pips away and the target is 50 pips away, so the ratio is 25:50, which simplifies to 1:2.',
    },
    {
      question: 'Ten trades produce six wins of +2R and four losses of −1R. What is the total?',
      options: ['+2R', '+12R', '+4R', '+8R'],
      answer: 3,
      explanation:
        'Six wins give 6 × +2R = +12R and four losses cost 4R, leaving +8R in total, whatever the account size.',
    },
    {
      question: 'Your plan targets 1:2, but your journal shows average wins of only +1.3R because you often close early. Which figure describes your strategy?',
      options: [
        'Whichever figure is larger',
        'The planned 1:2, because intentions count',
        'The achieved +1.3R in the journal',
        'Neither — early exits do not affect results',
      ],
      answer: 2,
      explanation:
        'Spread, slippage and early exits mean achieved results are usually worse than planned ones. The journal is the truth about what your strategy actually delivers.',
    },
  ],
  'win-rates-and-break-even': [
    {
      question: 'What win rate breaks even, before costs, at a 1:2 risk-to-reward ratio?',
      options: ['50.0%', '40.0%', '25.0%', '33.3%'],
      answer: 3,
      explanation:
        'Break-even win rate = 1 ÷ (1 + 2) = 1 ÷ 3 = 33.3%. Win more often than that at 1:2 and you are ahead before costs.',
    },
    {
      question: 'A strategy targets 1:3. What is its break-even win rate before costs?',
      options: ['50.0%', '25.0%', '33.3%', '20.0%'],
      answer: 1,
      explanation:
        'Using 1 ÷ (1 + 3) = 1 ÷ 4 gives 25.0%. Bigger targets need fewer wins, but they are also reached less often.',
    },
    {
      question: 'Over 100 trades risking £50 each at 1:2, 35 trades win. What is the net result before costs?',
      options: ['−£250', '£0', '+£250', '+£1,000'],
      answer: 2,
      explanation:
        'The 35 wins make 35 × £100 = £3,500 and the 65 losses cost 65 × £50 = £3,250, leaving +£250. A 35% win rate sits just above the 33.3% break-even line.',
    },
    {
      question: 'A method wins 85% of trades with an average win of +0.4R and an average loss of −3R. How should you read that?',
      options: [
        'It loses on average despite the high win rate',
        'It breaks even exactly',
        'Win rate is all that matters here',
        'It must be profitable because it wins so often',
      ],
      answer: 0,
      explanation:
        'Expectancy is 0.85 × 0.4 − 0.15 × 3 = 0.34 − 0.45 = −0.11R per trade. This is the high-win-rate trap: rare, large losses outweigh frequent small wins.',
    },
  ],
  'trading-expectancy': [
    {
      question: 'A strategy wins 50% of trades with an average win of +1.6R and an average loss of −1R. What is its expectancy?',
      options: ['+0.60R per trade', '−0.30R per trade', '+1.30R per trade', '+0.30R per trade'],
      answer: 3,
      explanation:
        'Expectancy = 0.50 × 1.6 − 0.50 × 1 = 0.80 − 0.50 = +0.30R per trade, before any costs not already included.',
    },
    {
      question: 'Using the genuine backtest figures — 43.61% wins at +2R and 56.39% losses at −1R — what is the expectancy?',
      options: ['About −0.13R per trade', 'About +0.31R per trade', 'About +0.87R per trade', 'About +1.31R per trade'],
      answer: 1,
      explanation:
        'The check is 0.4361 × 2 − 0.5639 × 1 = 0.8722 − 0.5639 = +0.31R per trade, before costs. It also matches +70R shared across 227 trades.',
    },
    {
      question: 'Your strategy has positive expectancy but wins only about 44% of trades. What should you expect from the very next trade?',
      options: [
        'It is guaranteed to win if you follow the rules',
        'It will probably win, because expectancy is positive',
        'It will probably lose — expectancy describes the average over many trades, not the next one',
        'A win is due if the last trade lost',
      ],
      answer: 2,
      explanation:
        'At a 44% win rate, any single trade is still more likely to lose. Expectancy only asserts itself across repetition with consistent risk.',
    },
    {
      question: 'A backtest shows +0.31R expectancy before costs, and real costs average an illustrative 0.05R per trade. What is the adjusted expectancy?',
      options: ['About +0.26R per trade', 'About +0.05R per trade', 'About +0.36R per trade', 'Still exactly +0.31R per trade'],
      answer: 0,
      explanation:
        'Costs come off every trade, win or lose, so +0.31R − 0.05R leaves about +0.26R. That is why the size of an edge matters, not just its sign.',
    },
  ],
  'position-sizing-and-risk-management': [
    {
      question: 'On an £8,000 account you risk 1% (£80) with a 40-pip stop on EUR/USD. Ignoring exchange-rate adjustment, what size does the formula give?',
      options: ['80,000 units (0.80 lots)', '10,000 units (0.10 lots)', '20,000 units (0.20 lots)', '40,000 units (0.40 lots)'],
      answer: 2,
      explanation:
        'Units = amount risked ÷ stop distance in price terms. A 40-pip stop is 0.0040, so 80 ÷ 0.0040 = 20,000 units, or 0.20 lots.',
    },
    {
      question: 'You keep risking £50, but today’s stop is 50 pips away instead of the usual 25 pips. What should happen to your position size?',
      options: [
        'It halves, so the pounds at risk stay at £50',
        'It doubles, to make up for the wider stop',
        'It stays the same, so the trade feels familiar',
        'Size has nothing to do with stop distance',
      ],
      answer: 0,
      explanation:
        'Size follows the stop: £50 ÷ 0.0050 = 10,000 units, half of the 20,000 units used with a 25-pip stop. The amount risked stays constant.',
    },
    {
      question: 'Why is risking a percentage of the account usually preferred to risking a fixed amount forever?',
      options: [
        'It makes every trade win the same amount',
        'It guarantees profits as the account grows',
        'It removes the need for a stop loss',
        'It scales automatically — you trade smaller after losses and slightly larger as the account grows',
      ],
      answer: 3,
      explanation:
        'A percentage rule is self-adjusting: 1% of £4,000 is £40, while 1% of £6,000 is £60. That protection matters most during losing runs.',
    },
    {
      question: 'A setup looks especially convincing today, so you are tempted to risk three times your usual amount. What does a mechanical plan say?',
      options: [
        'Go ahead; conviction is part of the edge',
        'Keep the planned risk — confidence on one trade does not change its odds, and varying size breaks your records',
        'Risk more only if the last trade won',
        'Double up after a loss instead, to recover faster',
      ],
      answer: 1,
      explanation:
        'If two trades follow the same rules, they deserve the same risk. Sizing by feel adds randomness and makes R-based results impossible to interpret.',
    },
  ],
  'stop-loss-and-take-profit-placement': [
    {
      question: 'Where does a stop loss belong in a mechanical breakout plan?',
      options: [
        'Just beyond the target, so it is never hit',
        'Wherever the loss feels comfortable',
        'At the invalidation point, such as the most recent defined swing back inside the range',
        'A fixed 10 pips from entry on every trade',
      ],
      answer: 2,
      explanation:
        'The stop marks where the trade idea is wrong. For a range breakout, that is the most recent defined swing back inside the range.',
    },
    {
      question: 'An illustrative long entry is 1.0900 with a stop at 1.0870. Where is the 1:2 target?',
      options: ['1.0950', '1.0930', '1.0990', '1.0960'],
      answer: 3,
      explanation:
        'The stop distance is 30 pips, so a 1:2 target is 60 pips above entry: 1.0900 + 0.0060 = 1.0960.',
    },
    {
      question: 'Your trade is losing and you want to move the stop further away to give it “room to breathe”. What is the problem?',
      options: [
        'It improves the risk-to-reward ratio',
        'It increases risk beyond the plan, breaks your risk percentage and corrupts your R records',
        'It only matters if the trade later wins',
        'Nothing — wider stops are always safer',
      ],
      answer: 1,
      explanation:
        'Moving a stop further away mid-trade is usually done to avoid accepting a planned loss. In a mechanical plan it is simply not allowed.',
    },
    {
      question: 'What can happen to a standard stop loss during a major news release?',
      options: [
        'Price can jump through the level and fill you at a worse price — slippage',
        'The broker cancels the stop automatically',
        'Slippage only ever improves your fill',
        'The stop always fills at exactly your price',
      ],
      answer: 0,
      explanation:
        'A standard stop fills at the next available price, so a planned −1R can occasionally become −1.2R or more. Small risk per trade keeps that an irritation, not a disaster.',
    },
  ],
  'drawdown-and-losing-streaks': [
    {
      question: 'Your account peaks at £5,500 and later falls to £4,950 before recovering. What was the drawdown?',
      options: ['15%', '10%', '5%', '20%'],
      answer: 1,
      explanation:
        'The fall is £550 from a £5,500 peak, and 550 ÷ 5,500 = 10%. Drawdown is measured from the peak, not from where you started.',
    },
    {
      question: 'You lose 20% of your account. What gain do you now need just to get back to where you started?',
      options: ['22.5%', '40.0%', '25.0%', '20.0%'],
      answer: 2,
      explanation:
        'Recovery gain = 0.20 ÷ (1 − 0.20) = 0.20 ÷ 0.80 = 25.0%. Losses and gains are not symmetric, because you grow back from a smaller base.',
    },
    {
      question: 'At a 44% win rate, roughly how likely are three losses in a row starting at any given trade?',
      options: ['About 56%', 'About 2%', 'About 90%', 'About 17.6%'],
      answer: 3,
      explanation:
        'The loss rate is about 56%, so 0.56 × 0.56 × 0.56 ≈ 17.6% — roughly one starting point in six. Short losing runs are normal, not a verdict.',
    },
    {
      question: 'Eight losses in a row risking 1% each time cost about 7.7% of the account. The same eight losses risking 5% each time cost about…',
      options: ['33.7%', '8.0%', '15.0%', '40.0% exactly'],
      answer: 0,
      explanation:
        'Compounding matters: 0.95 multiplied by itself eight times is about 0.663, so roughly 33.7% is gone. Position size decides whether a streak is a shrug or a catastrophe.',
    },
  ],
  'probability-and-sample-sizes': [
    {
      question: 'A strategy with a true win rate around 44% wins 7 of its first 10 trades. What is the honest reading?',
      options: [
        'You should immediately double your position size',
        'It has proved a 70% win rate',
        'It is a pleasing start, but 10 trades is far too small a sample to judge the strategy',
        'The strategy is broken because 70% is too high',
      ],
      answer: 2,
      explanation:
        'Over 10 trades the typical wobble around a 44% win rate is about ±15.7 percentage points, so 7 wins from 10 is unremarkable luck, not proof.',
    },
    {
      question: 'What does the law of large numbers actually promise?',
      options: [
        'Over hundreds of trades, your average settles near the strategy’s true average',
        'Results even out within every week',
        'After several losses, a win is due',
        'A good strategy cannot have a losing month',
      ],
      answer: 0,
      explanation:
        'Each trade is independent, so no win is ever “due”. The law works slowly, across a large sample, which is the whole basis of having an edge.',
    },
    {
      question: 'Which sample of trades taken to the same rules starts to deserve real trust when judging a strategy?',
      options: ['10 trades', '30 trades', '20 trades', '100 trades or more'],
      answer: 3,
      explanation:
        'Under 30 trades is anecdote, around 50 is a rough indication, and at 100 trades the win-rate wobble is about ±5 points. Two hundred or more is a serious sample.',
    },
    {
      question: 'You have 200 journalled trades, but they were taken five different ways as you kept changing rules. How should you treat them?',
      options: [
        'As worthless — delete the journal',
        'As five small samples, not one large one',
        'As one large, reliable sample',
        'As proof of an edge, because 200 is a big number',
      ],
      answer: 1,
      explanation:
        'Sample size only counts when the trades follow the same rules. Five methods mixed together cannot tell you whether any one of them works.',
    },
  ],
  'backtesting-a-strategy': [
    {
      question: 'What is the golden rule of an honest backtest?',
      options: [
        'Skip setups that look like losers, since you would have skipped them live',
        'Test the rules exactly as you would trade them, using only information available at the time, and record every result',
        'Adjust the rules whenever a trade loses, until results look good',
        'Start the test just after a bad patch, to be fair to the strategy',
      ],
      answer: 1,
      explanation:
        'Rules fixed in advance, decisions made without hindsight, and every qualifying trade recorded — that is what separates evidence from illusion.',
    },
    {
      question: 'A trader keeps tweaking a stop to exactly 23 pips and adding filters that remove precisely the losing trades. What is this called?',
      options: ['Position sizing', 'Forward testing', 'Overfitting', 'Diversification'],
      answer: 2,
      explanation:
        'Overfitting, or curve-fitting, shapes rules to the noise of one particular history. Performance usually collapses on new data.',
    },
    {
      question: 'In the genuine backtest, total wins were 198R and total losses were 128R. What is the profit factor?',
      options: ['About 1.10', 'About 0.65', 'About 2.27', 'About 1.55'],
      answer: 3,
      explanation:
        'Profit factor is total wins divided by total losses: 198 ÷ 128 ≈ 1.55. It sits alongside the 99 wins, 128 losses and +70R net result.',
    },
    {
      question: 'Which set of limitations was openly stated for that genuine backtest?',
      options: [
        'It was manual, calculated before costs, and December was incomplete',
        'It covered only ten trades',
        'There were no limitations at all',
        'It used future prices and skipped losing months',
      ],
      answer: 0,
      explanation:
        'Honest evidence states its limits: manual testing, before costs, an incomplete December, and no published trade-by-trade records. Losing months, such as February and November at −4R each, were included.',
    },
  ],
  'forward-testing-and-demo-trading': [
    {
      question: 'How does forward testing differ from backtesting?',
      options: [
        'Forward testing is only for experienced traders',
        'Forward testing applies fixed rules to live, unfolding prices, so each decision is made without knowing what happens next',
        'Forward testing uses pretend prices, backtesting uses real ones',
        'There is no difference',
      ],
      answer: 1,
      explanation:
        'A demo account with real market prices tests whether you can spot setups in real time and follow the routine — things a backtest cannot show.',
    },
    {
      question: 'You plan to trade a £2,000 live account but practise on a pretend £100,000 demo with huge positions. What is the problem?',
      options: [
        'Demo accounts cannot be set to £2,000',
        'You will learn too quickly',
        'Nothing — bigger is always better practice',
        'The position sizes and emotions will not transfer to your real account',
      ],
      answer: 3,
      explanation:
        'Demo evidence only counts when balance, risk percentage, rules and journal match your live intentions. Practising at fifty times your real size teaches the wrong habits.',
    },
    {
      question: 'Your backtest showed 44% wins at 1:2, but 100 disciplined demo trades show only 30% wins. What is the right response?',
      options: [
        'Investigate: rules may be applied differently, costs may be larger, or the backtest may have been flattered',
        'Go live anyway at full risk',
        'Ignore it — demo results never mean anything',
        'Change the rules after every trade until demo results improve',
      ],
      answer: 0,
      explanation:
        'Broad consistency is what you are looking for. A gap that large is the forward test doing its job — far better discovered with pretend money.',
    },
    {
      question: 'What is the standard bridge from demo to live trading?',
      options: [
        'Trade live only after losses, to win money back',
        'Skip demo once you feel confident',
        'Start live at the smallest risk that still feels real, judged on rule-following rather than profit',
        'Start at double your planned risk to make it worthwhile',
      ],
      answer: 2,
      explanation:
        'Real money amplifies every emotion, so the first live period is itself a test and should be sized like one. Thirty live trades taken exactly to plan is real evidence about you.',
    },
  ],
  'the-sydney-breakout-strategy': [
    {
      question: 'Price spikes above the Sydney range high, but the 5-minute candle closes back inside the range, leaving only a wick outside. What does the strategy say?',
      options: [
        'Enter short, because the wick shows rejection',
        'Take the trade at half size as a compromise',
        'Enter long — price broke the high',
        'No trade yet: confirmation needs a 5-minute candle body closing outside the range',
      ],
      answer: 3,
      explanation:
        'A wick poking outside is not a break. Confirmation is a 5-minute candle closing outside the range with a body break.',
    },
    {
      question: 'A confirmed break happens, you enter, and price then retraces back inside the range for a while. What do the rules say?',
      options: [
        'Move the stop to break-even at once',
        'Cancel the trade immediately — the break has failed',
        'Take a second trade in the opposite direction',
        'The trade stands until stop or target; a retracement after confirmation does not cancel it',
      ],
      answer: 3,
      explanation:
        'Once a confirmed break has happened, pulling back inside the range does not cancel the trade. Only the stop at the swing or the 1:2 target ends it.',
    },
    {
      question: 'The range has not broken by 12:00 UK time, then a clean-looking break appears later in the afternoon. What do you do?',
      options: [
        'Take it only if the morning was quiet',
        'Take it — a good setup is a good setup',
        'Nothing: it is a no-trade day, and late breaks were not part of the tested rules',
        'Take it at reduced size',
      ],
      answer: 2,
      explanation:
        'If the range has not broken by 12:00 UK time, the day is a no-trade day. Trading late breaks means trading an untested variant of the strategy.',
    },
    {
      question: 'Illustrative example: a short entry at 1.0815 with the most recent swing inside the range at 1.0840. Where are the stop and the 1:2 target?',
      options: [
        'Stop 1.0840, target 1.0790',
        'Stop 1.0840, target 1.0765',
        'Stop 1.0790, target 1.0865',
        'Stop 1.0865, target 1.0765',
      ],
      answer: 1,
      explanation:
        'The stop sits at the swing, 25 pips above entry. The 1:2 target is 50 pips below entry: 1.0815 − 0.0050 = 1.0765.',
    },
    {
      question: 'Your first trade of the day stops out at −1R, and an hour later price breaks the other way beautifully. What does the strategy allow?',
      options: [
        'No second trade — one trade a day maximum, win, lose or break even',
        'A second trade, because the first one lost',
        'A second trade only on a different pair',
        'A second trade at double size to recover the loss',
      ],
      answer: 0,
      explanation:
        'EUR/USD only, one trade a day maximum. The limit caps daily loss, prevents revenge trading, and is part of the rules that were tested.',
    },
  ],
  'building-a-mechanical-trading-plan': [
    {
      question: 'Why must a trading plan be written down rather than kept in your head?',
      options: [
        'It looks professional to other traders',
        'Decisions are made in advance, in calm conditions, instead of mid-trade when emotions are loud',
        'Brokers require a written plan before opening an account',
        'Written plans guarantee profits',
      ],
      answer: 1,
      explanation:
        'A plan moves decisions from the worst moment to make them to the best. If it is not written down, it quietly rewrites itself after every loss.',
    },
    {
      question: 'Which of these belongs in a complete plan, alongside setup, entry, stop and target rules?',
      options: [
        'A list of pairs to try when bored',
        'Permission to widen stops when a trade looks promising',
        'Risk percentage, frequency limits, invalid setups, journal fields, review schedule and pause rules',
        'A daily profit target you must hit',
      ],
      answer: 2,
      explanation:
        'Most of a good plan is about not trading: limits, refusals, cutoffs and pauses protect the account and the process from impulse.',
    },
    {
      question: 'What is the main measurement advantage of mechanical rules over pure discretion?',
      options: [
        'Mechanical rules remove the need for risk management',
        'Mechanical rules never lose',
        'Discretionary traders cannot keep journals',
        'Mechanical rules can be backtested over hundreds of trades, so expectancy can actually be measured',
      ],
      answer: 3,
      explanation:
        'If every trade is a unique judgement, you cannot test it or tell skill from luck. Mechanical rules can be repeated identically, which makes improvement evidence-based.',
    },
    {
      question: 'After three losses in a row you want to add a filter that would have avoided yesterday’s loss. When should that change be considered?',
      options: [
        'At a scheduled review, and only after testing the change on historical or demo data',
        'Immediately, before the next trade',
        'Mid-trade, while a position is open',
        'Never — plans must never change',
      ],
      answer: 0,
      explanation:
        'Plans can change, but on a schedule and with tested changes. Editing rules mid-streak converts a tested system into an untested one while keeping the comforting belief that you are still following it.',
    },
  ],
};
