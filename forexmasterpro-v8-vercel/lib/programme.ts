// 30-Day Trader Development Programme — content definition.
// Demo and practice only. One mechanical strategy, learned properly.
// Weeks run 1–7, 8–14, 15–21 and 22–30 (the final week carries the
// review days, so it is a little longer — take them at your own pace).

export type ProgrammeDay = {
  day: number;
  week: number;
  title: string;
  goal: string;
  task: string;
  minutes: number;
  link?: { href: string; label: string };
};

export type ProgrammeWeek = {
  week: number;
  title: string;
  focus: string;
};

export const PROGRAMME_WEEKS: ProgrammeWeek[] = [
  {
    week: 1,
    title: 'Foundations and setup',
    focus:
      'Understand what you are actually trading, get your charts and journal set up, and learn to size a position properly — before any strategy talk.',
  },
  {
    week: 2,
    title: 'The strategy and replay practice',
    focus:
      'Learn why risk-to-reward and expectancy matter more than win rate, study the Sydney breakout rules in full, then practise them on historical charts where mistakes cost nothing.',
  },
  {
    week: 3,
    title: 'Demo discipline',
    focus:
      'Trade the rules on a demo account only — maximum one trade a day, and a no-trade day followed properly counts as a success. Journal every single day.',
  },
  {
    week: 4,
    title: 'Review, assess and plan ahead',
    focus:
      'Look honestly at your own numbers, sit the stage assessments, and write the improvement plan that shapes your next 30 days.',
  },
];

export const PROGRAMME_DAYS: ProgrammeDay[] = [
  // ---- Week 1 — Foundations and setup ----
  {
    day: 1,
    week: 1,
    title: 'Start with the roadmap',
    goal: 'See the whole journey before you take the first step, so nothing feels random.',
    task: 'Work through the Start Here roadmap from top to bottom. Do not rush ahead into lessons yet — just get clear on the order things happen in, and note down in your reflection below where you honestly are right now: complete beginner, some experience, or starting again after bouncing between strategies.',
    minutes: 20,
    link: { href: '/start-here', label: 'Open the Start Here roadmap' },
  },
  {
    day: 2,
    week: 1,
    title: 'What forex actually is',
    goal: 'Understand the market you are stepping into, in plain English.',
    task: 'Read the first two Academy lessons: "What Is Forex Trading?" and "How the Forex Market Works". In your reflection, explain in your own words what you are buying and selling when you trade EUR/USD. If you cannot explain it simply, re-read — that is exactly what today is for.',
    minutes: 30,
    link: { href: '/academy/what-is-forex-trading', label: 'Start Stage 1 of the Academy' },
  },
  {
    day: 3,
    week: 1,
    title: 'Pairs, pips and lot sizes',
    goal: 'Get comfortable with the basic units every trade is measured in.',
    task: 'Read "Currency Pairs", "Pips and Pip Values" and "Lot Sizes". Then work one example by hand: if EUR/USD moves from 1.0850 to 1.0875, how many pips is that? Write your answer and how you got it in your reflection.',
    minutes: 35,
    link: { href: '/academy/currency-pairs', label: 'Read about currency pairs' },
  },
  {
    day: 4,
    week: 1,
    title: 'Set up TradingView',
    goal: 'Have one clean EUR/USD chart you will use every day, instead of a cluttered screen.',
    task: 'Follow the TradingView setup guide: create your free account if you need one, open EUR/USD, set the 5-minute timeframe, and save the layout. Resist adding indicators — one pair, learned properly, is the whole idea here.',
    minutes: 30,
    link: { href: '/tools/tradingview', label: 'Follow the TradingView setup guide' },
  },
  {
    day: 5,
    week: 1,
    title: 'Mark the Sydney range',
    goal: 'See the session range the strategy is built around, drawn on your own chart.',
    task: 'Read "Trading Sessions" in the Academy, then follow the LuxAlgo Sessions guide to add the indicator to your EUR/USD chart and mark the Sydney session range. Scroll back over the last few days and look at how price behaved around that range — just observe today, no trading.',
    minutes: 35,
    link: { href: '/tools/luxalgo-sessions', label: 'Set up LuxAlgo Sessions' },
  },
  {
    day: 6,
    week: 1,
    title: 'Open your trading journal',
    goal: 'Have somewhere honest to record every practice day, good or bad.',
    task: 'Create your free journal account and read "Keeping a Trading Journal" in the Academy. Add a first practice entry describing today\'s setup work — it does not need to be a trade. The habit of writing it down is the point.',
    minutes: 25,
    link: { href: '/journal', label: 'Open your journal' },
  },
  {
    day: 7,
    week: 1,
    title: 'Size a position properly',
    goal: 'Know exactly how much you would risk before any trade is even considered.',
    task: 'Read "Bid, Ask and Spreads" and "Leverage and Margin", then use the position-size calculator with a pretend account balance. Try a few different stop distances and notice how the lot size changes to keep the risk the same. Note the numbers in your reflection.',
    minutes: 30,
    link: { href: '/calculators/position-size', label: 'Try the position-size calculator' },
  },

  // ---- Week 2 — The strategy and replay practice ----
  {
    day: 8,
    week: 2,
    title: 'Why risk-to-reward comes first',
    goal: 'Understand why a strategy can lose more often than it wins and still come out ahead.',
    task: 'Read "Risk-to-Reward Ratios" and "Win Rates and Break-Even". Our strategy targets 1:2 — risking 1 to make 2 — so it only needs to win a little over a third of the time to break even. Write that break-even win rate in your reflection and check it against the lesson.',
    minutes: 30,
    link: { href: '/academy/risk-to-reward-ratios', label: 'Read about risk-to-reward' },
  },
  {
    day: 9,
    week: 2,
    title: 'Expectancy: the number that matters',
    goal: 'Judge a strategy by its average result over many trades, not by any single day.',
    task: 'Read "Trading Expectancy" and "What Is a Trading Edge?". For honest context, our published backtest of this strategy came to 227 trades: 99 wins, 128 losses, +70R net, a 43.61% win rate. Notice that more trades lost than won — and the 1:2 target is what carried it. Past results never guarantee future ones; the lesson is how to read the numbers.',
    minutes: 35,
    link: { href: '/academy/trading-expectancy', label: 'Read about trading expectancy' },
  },
  {
    day: 10,
    week: 2,
    title: 'Position sizing and risk management',
    goal: 'Decide your risk per trade in advance, so no single day can do real damage.',
    task: 'Read "Position Sizing and Risk Management" and "Stop Loss and Take Profit Placement". Then decide your demo risk per trade — a small, fixed percentage you could lose several days running without it hurting — and write it down in your reflection. This number is part of your plan from now on.',
    minutes: 35,
    link: { href: '/academy/position-sizing-and-risk-management', label: 'Read about position sizing' },
  },
  {
    day: 11,
    week: 2,
    title: 'The Sydney breakout strategy, in full',
    goal: 'Learn the one mechanical strategy properly — every rule, no improvisation.',
    task: 'Read the Sydney breakout lesson slowly, twice. The rules: EUR/USD only; mark the Sydney session range; wait for a 5-minute candle to close outside the range with a body break, not just a wick; a retracement back inside afterwards does not cancel the trade; the stop sits at the most recent defined swing back inside the range; the target is 1:2; if the range has not broken by 12:00 UK time, it is a no-trade day; maximum one trade a day. Write the rules out in your own words in your reflection.',
    minutes: 40,
    link: { href: '/academy/the-sydney-breakout-strategy', label: 'Study the Sydney breakout strategy' },
  },
  {
    day: 12,
    week: 2,
    title: 'Guided replay: your first practice trades',
    goal: 'Apply the rules to historical charts, where mistakes are free lessons.',
    task: 'Complete a set of guided replay exercises. For each one, say the rule out loud before you act: is there a body-close break, where is the swing stop, where is the 1:2 target — or is it a no-trade day? Note which rule you found hardest to judge.',
    minutes: 40,
    link: { href: '/replay', label: 'Open the replay exercises' },
  },
  {
    day: 13,
    week: 2,
    title: 'Losing streaks are part of the deal',
    goal: 'Know in advance that losing runs happen even when you do everything right.',
    task: 'Read "Drawdown and Losing Streaks", then use the losing-streak calculator with a win rate around the backtest figure. See how long a losing run you should expect over a few hundred trades. Deciding now how you will respond is far easier than deciding mid-streak.',
    minutes: 30,
    link: { href: '/calculators/losing-streak', label: 'Try the losing-streak calculator' },
  },
  {
    day: 14,
    week: 2,
    title: 'Write your personal trading plan',
    goal: 'Turn everything so far into one page you can follow blindly.',
    task: 'Read "Building a Mechanical Trading Plan", then write your own plan: the pair, the range, the confirmation rule, where the stop goes, the 1:2 target, the 12:00 UK cut-off, one trade a day maximum, your demo risk per trade, and what you will do after a loss. Keep it somewhere you will see it every morning. Paste the key lines into your reflection.',
    minutes: 45,
    link: { href: '/academy/building-a-mechanical-trading-plan', label: 'Read about building your plan' },
  },

  // ---- Week 3 — Demo discipline ----
  {
    day: 15,
    week: 3,
    title: 'Build your daily routine',
    goal: 'Make each trading day boringly predictable — that is a compliment.',
    task: 'Read "A Daily Trading Routine" and set your own version: when you check the chart, when you mark the range, when you walk away. Put your written plan from Day 14 where you will see it. Demo only this week — no real money, whatever happens.',
    minutes: 25,
    link: { href: '/academy/a-daily-trading-routine', label: 'Read about the daily routine' },
  },
  {
    day: 16,
    week: 3,
    title: 'First demo day: rules only',
    goal: 'Follow the plan exactly once — including walking away if there is no valid setup.',
    task: 'Run your routine on your demo account. If the rules give you a trade, take it at your planned demo risk and then leave it alone. If the range has not broken by 12:00 UK time, close the chart — a no-trade day followed properly is a success, not a missed opportunity. Journal the day either way.',
    minutes: 30,
    link: { href: '/journal', label: 'Journal today' },
  },
  {
    day: 17,
    week: 3,
    title: 'Trading psychology, honestly',
    goal: 'Recognise the feelings that pull traders off their plan.',
    task: 'Read "Trading Psychology", then look back at yesterday: what did you feel while waiting, and did any of it nearly change what you did? Write it down without judging yourself — noticing is the skill.',
    minutes: 30,
    link: { href: '/academy/trading-psychology', label: 'Read about trading psychology' },
  },
  {
    day: 18,
    week: 3,
    title: 'FOMO and revenge trading',
    goal: 'Spot the two urges that wreck more accounts than bad analysis ever does.',
    task: 'Read "FOMO and Revenge Trading". Then run today\'s demo routine with one extra rule: whatever yesterday\'s result was, today is a fresh day with the same plan and the same risk. Journal the day, including any urge to chase or win it back.',
    minutes: 35,
    link: { href: '/academy/fomo-and-revenge-trading', label: 'Read about FOMO and revenge trading' },
  },
  {
    day: 19,
    week: 3,
    title: 'Trade the plan, or don\'t trade',
    goal: 'Practise patience as an active decision, not an empty day.',
    task: 'Re-read the strategy page to refresh the rules, then run your demo routine. Your only job today is obedience to the plan: one valid trade at most, or none. Afterwards, score yourself in your reflection purely on whether you followed the rules — not on whether the demo trade won.',
    minutes: 30,
    link: { href: '/strategy', label: 'Re-read the strategy rules' },
  },
  {
    day: 20,
    week: 3,
    title: 'Overtrading and emotional decisions',
    goal: 'Understand why "just one more trade" is where discipline quietly dies.',
    task: 'Read "Overtrading and Emotional Decisions" and "Patience and Consistency". Run your demo routine, and when the day is done — trade or no trade — close the platform. Note in your reflection what you did with the rest of the day instead of watching charts.',
    minutes: 35,
    link: { href: '/academy/overtrading-and-emotional-decisions', label: 'Read about overtrading' },
  },
  {
    day: 21,
    week: 3,
    title: 'Review your demo week',
    goal: 'See your week as a set of decisions, not a string of wins and losses.',
    task: 'Open your journal and read every entry from this week, including the no-trade days. Count how many days you followed the plan exactly. That adherence count matters more than the demo balance — write down one thing you did well and one thing to tighten up.',
    minutes: 30,
    link: { href: '/journal', label: 'Review your journal' },
  },

  // ---- Week 4 — Review, assess and plan ahead ----
  {
    day: 22,
    week: 4,
    title: 'Measure your performance properly',
    goal: 'Turn your journal into numbers you can actually learn from.',
    task: 'Read "Measuring Your Performance", then work out your demo statistics so far: trades taken, wins, losses, no-trade days, and how often you followed the plan. Small samples prove very little either way — the habit of measuring honestly is what you are building.',
    minutes: 35,
    link: { href: '/academy/measuring-your-performance', label: 'Read about measuring performance' },
  },
  {
    day: 23,
    week: 4,
    title: 'Your expectancy, with your numbers',
    goal: 'Apply the expectancy idea to your own demo results.',
    task: 'Put your demo win rate and your 1:2 target into the expectancy calculator. Compare what it says with the backtest context from Day 9 (99 wins, 128 losses, +70R over 227 trades). Remember your sample is tiny — treat the result as a learning exercise, not a verdict.',
    minutes: 25,
    link: { href: '/calculators/expectancy', label: 'Try the expectancy calculator' },
  },
  {
    day: 24,
    week: 4,
    title: 'Stage assessments: foundations',
    goal: 'Check that the early lessons have actually stuck.',
    task: 'Sit the Stage 1 assessment, then the Stage 2 assessment if you have covered those lessons. No notes, no pressure — anything you get wrong is a signpost to a lesson worth re-reading, and you can retake them. Note your scores in your reflection.',
    minutes: 40,
    link: { href: '/academy/assessment/stage-1', label: 'Sit the Stage 1 assessment' },
  },
  {
    day: 25,
    week: 4,
    title: 'Stage assessments: strategy and risk',
    goal: 'Test the parts that protect you: risk, expectancy and the rules themselves.',
    task: 'Sit the Stage 3 assessment, then the Stage 4 assessment if you have covered those lessons. Pay special attention to any question about position sizing, losing streaks or the strategy rules that you hesitated on — those are the ones to revisit before your next 30 days.',
    minutes: 40,
    link: { href: '/academy/assessment/stage-3', label: 'Sit the Stage 3 assessment' },
  },
  {
    day: 26,
    week: 4,
    title: 'The final assessment',
    goal: 'Pull the whole Academy together in one honest check.',
    task: 'Sit the final assessment when you feel ready — there is no prize for rushing it. Whatever the score, write down the two topics you most want to revisit. Passing an assessment is an educational milestone, not a qualification and not a promise about trading results.',
    minutes: 45,
    link: { href: '/academy/assessment/final', label: 'Sit the final assessment' },
  },
  {
    day: 27,
    week: 4,
    title: 'Prop firms: readiness, with eyes open',
    goal: 'Understand what prop-firm challenges demand before ever considering one.',
    task: 'Read "Prop Firms and Their Risks", then work through the readiness checklist purely as education. Most people who buy challenges fail them, often by breaking rules under pressure — the honest question is whether your demo discipline is boringly consistent yet. There is no rush, and "not yet" is a perfectly good answer.',
    minutes: 35,
    link: { href: '/calculators/prop-firm-readiness', label: 'Work through the readiness checklist' },
  },
  {
    day: 28,
    week: 4,
    title: 'Write your improvement plan',
    goal: 'Turn this month\'s lessons into specific changes, not vague intentions.',
    task: 'Read "Your Plan and the 30-Day Demo Challenge" for inspiration, then write your improvement plan: the rule you broke most, the feeling that caused it, and the one practical change you will make next month — for example, closing the platform after the daily decision. Keep it to a few honest lines you will actually follow.',
    minutes: 35,
    link: { href: '/academy/your-plan-and-the-30-day-demo-challenge', label: 'Read about planning your next steps' },
  },
  {
    day: 29,
    week: 4,
    title: 'Decide your next 30 days',
    goal: 'Choose deliberately what happens next, rather than drifting.',
    task: 'Decide your next 30 days: another demo month with the same rules is a strong default, and there is no shame in repeating this programme. If you would like company, accountability and help with questions along the way, look at what the founding-member community includes — the tools and strategy stay free either way, and the choice is entirely yours.',
    minutes: 25,
    link: { href: '/community', label: 'See what the community includes' },
  },
  {
    day: 30,
    week: 4,
    title: 'Final reflection: how far you have come',
    goal: 'Close the programme by looking at the trader you are becoming, not just the numbers.',
    task: 'Re-read your Day 1 reflection, then journal a final entry: what you understand now that you did not a month ago, how your discipline held up, and what your next 30 days will look like. Completing this programme does not guarantee profitability or readiness for real money — but a month of following one mechanical plan, journalled honestly, is real progress. Well done for sticking with it.',
    minutes: 30,
    link: { href: '/journal', label: 'Write your final journal entry' },
  },
];
