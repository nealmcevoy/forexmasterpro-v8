// ForexMasterProFX Academy — Stage 4 lesson quizzes (Phase 2).
// Four questions per lesson, keyed by exact lesson slug. Education only.

import type { LessonQuizMap } from './quiz-types';

export const STAGE_4_QUIZZES: LessonQuizMap = {
  'trading-psychology': [
    {
      question: 'What is loss aversion, and how does it typically show up in trading?',
      options: [
        'A broker feature that limits your losses',
        'Losing a given amount hurts more than gaining the same amount pleases, pushing traders to cut winners early and let losers run',
        'Refusing to trade at all after any loss',
        'Enjoying losses, so traders seek them out',
      ],
      answer: 1,
      explanation:
        'Because losses sting more than equal wins delight, traders protect feelings instead of following the plan: grabbing small profits early and moving stops to postpone accepting a loss.',
    },
    {
      question: 'Your trade reaches its planned stop and you feel a strong urge to move the stop further away. What is really happening?',
      options: [
        'Moving stops always improves results',
        'You have spotted new information the plan missed',
        'The market is testing your patience on purpose',
        'You are managing your feelings, using the trade as the tool',
      ],
      answer: 3,
      explanation:
        'Closing at the stop means accepting the loss as real, so loss aversion pushes you to postpone that pain — while turning a planned −1R into something bigger.',
    },
    {
      question: 'Why is willpower alone a fragile basis for discipline?',
      options: [
        'Willpower drains with tiredness, stress and decisions, and trading demands it exactly when emotions are strongest',
        'Promises to yourself are legally binding',
        'Discipline does not matter if analysis is good',
        'Willpower only works on demo accounts',
      ],
      answer: 0,
      explanation:
        'Professionals use structure — written rules, checklists, fixed risk, cutoffs — decided calmly in advance, so good behaviour does not depend on holding your breath.',
    },
    {
      question: 'Which is an example of designing your environment rather than relying on intentions?',
      options: [
        'Keeping the trading app open all day, just in case',
        'Watching every tick so you can react faster',
        'A rule that no trade is finished until it is journalled, putting a calm task between a loss and any next decision',
        'Promising yourself you will be more disciplined tomorrow',
      ],
      answer: 2,
      explanation:
        'Environment design makes the disciplined action the path of least resistance. It is very hard to revenge-trade while honestly writing down what just happened.',
    },
  ],
  'fomo-and-revenge-trading': [
    {
      question: 'A trade stops you out by a whisker, then price runs to where your target was. You feel furious and want to jump straight back in. What is this urge?',
      options: [
        'Revenge trading, triggered by a loss that feels unfair',
        'Good discipline',
        'Forward testing',
        'A valid setup, because the market owes you a win',
      ],
      answer: 0,
      explanation:
        'Near misses generate far more anger than ordinary losses, but the market owes you nothing for one. The next trade must come from a tested setup, not from anger.',
    },
    {
      question: 'Which quick test helps you spot a FOMO or revenge trade before you click?',
      options: [
        'Are other traders posting wins right now?',
        'Would this trade make back today’s loss?',
        'Would I take this exact trade, at this size, if I had just woken up fresh and seen it cold?',
        'Is the candle big enough to look convincing?',
      ],
      answer: 2,
      explanation:
        'If the honest answer is no, the trade is about your state, not the chart. FOMO and revenge trades are taken to fix a feeling.',
    },
    {
      question: 'Why does a one-trade-a-day rule protect against revenge trading so effectively?',
      options: [
        'It guarantees the one trade will win',
        'It improves your win rate automatically',
        'It makes losses impossible',
        'Whatever happens, the trading day is over after one trade, so the worst afternoons cannot happen',
      ],
      answer: 3,
      explanation:
        'Accounts rarely die from one planned −1R loss; they die from three unplanned trades each risking more than the last. One trade a day locks that door.',
    },
    {
      question: 'You feel a sudden urge to trade outside your plan. Which circuit-breaker is recommended first?',
      options: [
        'Increase size so the urge passes faster',
        'Walk away physically and journal the last trade before any further decision',
        'Check social media to see what others are doing',
        'Drop to a one-minute chart for a clearer signal',
      ],
      answer: 1,
      explanation:
        'Urges peak and fade like waves. Standing up, leaving the room and writing the journal entry converts a hot emotion into a cool record.',
    },
  ],
  'overtrading-and-emotional-decisions': [
    {
      question: 'What is the simplest diagnostic that a trade was probably overtrading?',
      options: [
        'The trade was taken in the morning',
        'The trade lost money',
        'You cannot point to the written rule that authorised it',
        'The position size was small',
      ],
      answer: 2,
      explanation:
        'A mechanical plan rations your attention and risk. Trades outside it dilute whatever edge the real setups had, while still paying the spread.',
    },
    {
      question: 'It is a quiet day, your setup has not appeared, and you are bored in front of the chart. What is the disciplined response?',
      options: [
        'Widen your definition of a setup until something qualifies',
        'Drop to a lower timeframe, where there is always a pattern',
        'Take a small trade just to be involved',
        'Give waiting a job — review your journal or study a past setup — or close the platform',
      ],
      answer: 3,
      explanation:
        'Boredom quietly manufactures a second, untested strategy alongside the real one. A trader who can leave a quiet market alone keeps their account intact.',
    },
    {
      question: 'Why does watching every tick of an open trade tend to harm results?',
      options: [
        'Price moves differently when observed',
        'Normal noise starts to look meaningful, and the urge to intervene — move the stop, close early — grows',
        'Brokers charge extra for screen-watching',
        'It slows down your internet connection',
      ],
      answer: 1,
      explanation:
        'Most tick-by-tick movement is noise your plan already allowed for when it placed the stop. Set stop and target, then check back at intervals or walk away.',
    },
    {
      question: 'Before your session you slept badly, feel frustrated, and mainly want to win back yesterday’s loss. What does a state check suggest?',
      options: [
        'Trade on demo, reduce size within your plan’s rules, or do not trade at all today',
        'Trade all day until you feel better',
        'Ignore feelings — they never affect decisions',
        'Trade bigger, to get the loss back quickly',
      ],
      answer: 0,
      explanation:
        'Decision fatigue and a poor state make you a measurably worse decision-maker. Skipping a day because you are unfit to trade is a professional call, not weakness.',
    },
  ],
  'patience-and-consistency': [
    {
      question: 'The Sydney range does not break by the 12:00 UK cutoff, so you take no trade. Later, price moves a long way without you. How should you judge the day?',
      options: [
        'A reason to trade twice tomorrow',
        'A failure — you missed the move',
        'Proof the cutoff rule is wrong and should be scrapped',
        'A correct day, executed exactly as planned; the missed move is the known cost of the filter',
      ],
      answer: 3,
      explanation:
        'A no-trade day where your setup never appeared is a correct outcome. Judging the rule by one missed move, while ignoring the poor trades it kept you out of, is how good rules get abandoned.',
    },
    {
      question: 'Which kind of consistency is actually under your control?',
      options: [
        'Never having a losing month',
        'Winning every week',
        'Consistency of process — taking only your setups, at planned risk, and journalling honestly',
        'Winning every day',
      ],
      answer: 2,
      explanation:
        'Results will be inconsistent even with perfect execution, because any win rate below 100% produces losing stretches. Process consistency is entirely yours.',
    },
    {
      question: 'Your trading feels boring: same pair, same checks, one trade or none most days. What does that usually mean?',
      options: [
        'Probably that you are doing it right; excitement tends to mean oversized risk and emotional decisions',
        'You are doing something wrong — real trading is exciting',
        'You should add more pairs for variety',
        'Your strategy has stopped working',
      ],
      answer: 0,
      explanation:
        'If trading feels like a casino, something has gone wrong. If it feels like a checklist, it is likely sustainable — boring is good.',
    },
    {
      question: 'How often should you judge your execution, and how often your strategy’s results?',
      options: [
        'Both after every single trade',
        'Execution weekly; strategy results only after a meaningful sample such as 50 to 100 trades',
        'Neither — feelings are enough',
        'Execution once a year; strategy results daily',
      ],
      answer: 1,
      explanation:
        'Execution is within your control and responds quickly to attention. Strategy results need a large sample, because small samples lie in both directions.',
    },
  ],
  'keeping-a-trading-journal': [
    {
      question: 'Why record each trade’s result in R as well as in pounds?',
      options: [
        'Brokers require results in R',
        'R looks more impressive than pounds',
        'R lets you compare trades fairly even if account size changes, and connects directly to expectancy',
        'Pounds cannot be added up',
      ],
      answer: 2,
      explanation:
        'A planned loss is −1R and a 1:2 win is +2R at any account size. Measuring in R strips out size and shows the quality of the strategy and execution.',
    },
    {
      question: 'You took an impulsive, oversized trade that broke your rules — and it won. How should it be journalled?',
      options: [
        'Recorded honestly as a bad trade: rules broken, lucky outcome',
        'Recorded with the size you meant to use',
        'Recorded as a good trade, because it made money',
        'Left out, since it worked out',
      ],
      answer: 0,
      explanation:
        'A winning trade can still be a bad trade. Praising only profitable trades trains you to repeat lucky rule-breaking until the luck runs out.',
    },
    {
      question: 'What should a no-trade day entry contain?',
      options: [
        'An apology to yourself',
        'The date, why no trade qualified, and whether you followed the plan by staying out',
        'Nothing — no trade means no entry',
        'A prediction for tomorrow',
      ],
      answer: 1,
      explanation:
        'A month of no-trade lines is evidence of patience, and stops you rewriting history as “I never get any setups”.',
    },
    {
      question: 'In a weekly review, you find four rule breaks, all after a losing trade. What is the best next step?',
      options: [
        'Stop journalling, since it is bad news',
        'Set a target to “be more disciplined”',
        'Change the whole strategy immediately',
        'Choose one specific improvement for next week, such as journalling and walking away after any loss',
      ],
      answer: 3,
      explanation:
        'Reviews look for patterns and triggers, then pick a single, specific change. “Journal before any next decision” is an improvement; “be more disciplined” is a wish.',
    },
  ],
  'measuring-your-performance': [
    {
      question: 'Your journal shows 30 demo trades: 13 wins averaging +1.9R and 17 losses averaging −1R. What is the total and expectancy?',
      options: [
        'Total +7.7R, expectancy about +0.26R per trade',
        'Total +24.7R, expectancy +0.82R',
        'Total −3.3R, expectancy −0.11R',
        'Total +7.7R, expectancy +7.7R per trade',
      ],
      answer: 0,
      explanation:
        'Wins give 13 × 1.9 = +24.7R and losses cost 17R, leaving +7.7R. Shared across 30 trades, expectancy is about +0.26R per trade — encouraging, but still a small sample.',
    },
    {
      question: 'Your plan targets +2R, but your average win is only +0.8R. What does that suggest?',
      options: [
        'The strategy has no edge at all',
        'Your stops are too wide',
        'You are probably cutting winners early, so the achieved ratio is far worse than the planned one',
        'Your win rate must be too high',
      ],
      answer: 2,
      explanation:
        'Average win and average loss show whether your reward-to-risk survives contact with reality. Cutting winners early quietly destroys the maths.',
    },
    {
      question: 'Why is “money made” a misleading performance measure on its own?',
      options: [
        'Profit is irrelevant to trading',
        '£500 means very different things on a £1,000 account risking 5% a trade and a £50,000 account risking 0.5%',
        'Money cannot be measured accurately',
        'Brokers hide the real figure',
      ],
      answer: 1,
      explanation:
        'Without R and risk, money figures mostly measure account size and bravado. Expectancy, drawdown and plan adherence tell the truer story.',
    },
    {
      question: 'Your plan adherence is 70%, and results are poor. What should you fix first?',
      options: [
        'Your profit target for each day',
        'Your broker',
        'The strategy rules, immediately',
        'Adherence — until you follow the plan, you are not really trading the strategy, so it cannot be judged',
      ],
      answer: 3,
      explanation:
        'Plan adherence is the metric most fully under your control. A strategy cannot be judged until adherence is high.',
    },
  ],
  'a-daily-trading-routine': [
    {
      question: 'What belongs in the “before” stage of a one-trade-a-day routine?',
      options: [
        'Placing a trade quickly before the market moves',
        'Reviewing social media for trade ideas',
        'Checking yesterday’s profit and setting today’s target to beat it',
        'State check, levels marked, calendar noted, risk confirmed and rules read — while you are calm',
      ],
      answer: 3,
      explanation:
        'Preparation happens before any trade is possible, so decisions are made by your calmest self. Nothing important should be left to invent mid-session.',
    },
    {
      question: 'During the session, the range has not broken and the 12:00 UK cutoff arrives. Price “looks like it is about to go”. What does the routine say?',
      options: [
        'Enter early to get a better price',
        'It is a no-trade day; close the platform — the cutoff gives your day a decided ending',
        'Switch to another pair that is moving',
        'Wait another hour, just in case',
      ],
      answer: 1,
      explanation:
        'A cutoff converts an endless day of hoping into a bounded session. After it, whatever the market does is, by design, not your concern.',
    },
    {
      question: 'Your trade is open with stop and target set, and price retraces inside the range. What does the routine ask of you?',
      options: [
        'Leave it alone — the plan already decided a retracement does not cancel the trade',
        'Add a second position to average in',
        'Close the trade before it gets worse',
        'Move the stop to break-even immediately',
      ],
      answer: 0,
      explanation:
        'During the session there are only two correct outcomes: execute the setup exactly as planned, or correctly do nothing. Re-deciding rules while watching price wobble is where discipline leaks.',
    },
    {
      question: 'What does the five-minute end-of-day review include?',
      options: [
        'Changing the strategy based on today’s result',
        'Planning revenge on tomorrow’s market after a loss',
        'Journal entry completed, plan followed yes or no, one honest line about your state, then actually stopping',
        'Reopening charts in the evening to see what you missed',
      ],
      answer: 2,
      explanation:
        'Record, review briefly, and let the day be finished. Checking charts again in the evening reopens emotional accounts you had already settled.',
    },
  ],
  'prop-firms-and-their-risks': [
    {
      question: 'What are you actually buying when you pay a prop firm challenge fee?',
      options: [
        'An evaluation under strict rules — most challengers fail, and the fee is revenue for the firm',
        'Insurance against trading losses',
        'A funded account with guaranteed payouts',
        'Shares in the prop firm',
      ],
      answer: 0,
      explanation:
        'A challenge fee buys an examination, not a funded account. Only a minority pass and fewer reach sustained payouts, so understand the rules before paying.',
    },
    {
      question: 'On an illustrative £100,000 account with a 10% trailing drawdown limit, equity rises to £105,000. What happens to the failure floor?',
      options: [
        'It falls to £85,000 as a reward',
        'It stays at £90,000 forever',
        'It disappears once you are in profit',
        'It rises with your equity high — to about £94,500 in this illustration — so giving back gains can fail you',
      ],
      answer: 3,
      explanation:
        'A static floor never moves; a trailing floor rises as equity makes new highs and punishes give-back. Confusing the two is an expensive misunderstanding.',
    },
    {
      question: 'You pass an evaluation. Why might you still never see a payout?',
      options: [
        'Payouts are automatic and instant for everyone who passes',
        'Prop firms never pay anyone, by law',
        'Payout conditions — profit split, minimum profitable days, consistency rules, withdrawal schedules and continuing drawdown limits — still apply',
        'You must recruit other traders first',
      ],
      answer: 2,
      explanation:
        'Passing is not the same as being paid. Read payout terms as carefully as challenge rules, and remember firm risk: a business can change terms or close.',
    },
    {
      question: 'What is the sensible preparation before paying for any challenge?',
      options: [
        'Wait for a discount code, then decide',
        'Impose challenge-style daily and overall drawdown limits on your own demo account, free, and prove you can respect them',
        'Buy several challenges at once to increase your chances',
        'Practise risking 5% per trade so you hit targets faster',
      ],
      answer: 1,
      explanation:
        'A challenge tests whether your worst week stays inside strict limits. If you cannot respect a limit when nothing is at stake, a paid fee only adds pressure.',
    },
  ],
  'why-traders-fail-and-recognising-scams': [
    {
      question: 'Which list best matches the ordinary causes of trader failure?',
      options: [
        'Trading EUR/USD instead of exotic pairs',
        'Over-risking, no plan, no journal, unrealistic expectations and emotional trading',
        'Not buying enough indicators',
        'Bad luck, slow internet and unlucky pairs',
      ],
      answer: 1,
      explanation:
        'Most failure is self-inflicted through risk, structure and behaviour rather than poor prediction — which is good news, because those are the parts you control.',
    },
    {
      question: 'An advert promises “guaranteed 10% monthly returns, risk-free, only three places left”. What should you conclude?',
      options: [
        'The guarantee makes it safer than normal trading',
        'It is a rare opportunity — act before the places go',
        'It is fine if the website looks professional',
        'Guaranteed returns and pressure tactics are classic scam red flags; walk away',
      ],
      answer: 3,
      explanation:
        'Markets do not offer guarantees, so nobody can pass one on to you. Urgency is the scammer’s main tool; legitimate education survives your sleeping on it.',
    },
    {
      question: 'A firm claims to be UK-authorised and asks for a deposit. What check should you make first?',
      options: [
        'Search the FCA Financial Services Register and confirm the exact company, its permissions and that contact details match',
        'Ask them on social media whether they are genuine',
        'Deposit a small amount and see what happens',
        'Check how many followers they have',
      ],
      answer: 0,
      explanation:
        'Scammers clone the names and registration numbers of genuine firms, so matching contact details matters. Checking takes ten minutes; recovering money sent to a fake firm is usually impossible.',
    },
    {
      question: 'Why does this Academy teach a method instead of selling signals?',
      options: [
        'Methods are guaranteed to profit, signals are not',
        'Signals only work on exotic pairs',
        'A method you understand can be backtested, journalled and improved by you; rented signals teach nothing and strand you when they stop',
        'Signals are illegal everywhere',
      ],
      answer: 2,
      explanation:
        'Education, honest records and stated risks are the opposite of the red flags. No legitimate teacher needs your money or your account login.',
    },
  ],
  'your-plan-and-the-30-day-demo-challenge': [
    {
      question: 'What should a written personal plan cover, in one or two pages?',
      options: [
        'A daily profit target and a list of motivational quotes',
        'Every indicator you might ever use',
        'Market and strategy, setup and no-trade rules, risk rules, routine, journal and review, and circuit-breakers',
        'Only the entry signal, in as much detail as possible',
      ],
      answer: 2,
      explanation:
        'In the moment you fall to the level of your checklist, not your education. The plan converts four stages of knowledge into behaviour.',
    },
    {
      question: 'Your 30-day demo challenge ends slightly down in R, but with 95% plan adherence and a complete, honest journal. How should you judge it?',
      options: [
        'A success: you proved you can execute, and the strategy question needs a larger sample',
        'Inconclusive — profit is the only measure',
        'A failure, because it lost money',
        'A reason to double size live to recover',
      ],
      answer: 0,
      explanation:
        'Success is defined in advance as discipline and honest records, not profit. Thirty days tests you far more than it tests the strategy.',
    },
    {
      question: 'The opposite happens: the challenge ends up in R, but with rule-breaking, oversized impulsive trades and missing journal entries. Verdict?',
      options: [
        'A success — the number is what counts',
        'A failure, however good the number looks, because that behaviour will not survive real money and a losing streak',
        'Proof you are ready for meaningful live size',
        'Fine, as long as nobody finds out',
      ],
      answer: 1,
      explanation:
        'Lucky rule-breaking is the most dangerous result of all, because it rewards habits that eventually blow up accounts.',
    },
    {
      question: 'After day thirty, which options are all respectable if chosen deliberately?',
      options: [
        'Pay for several prop firm challenges immediately',
        'Quit your job and trade full-time',
        'Borrow money to trade bigger while confidence is high',
        'Continue on demo, go tiny live with money you can genuinely afford to lose, or stop altogether',
      ],
      answer: 3,
      explanation:
        'There is no deadline by which you must trade live. Continuing on demo, starting tiny live, or deciding trading is not for you are all good outcomes when chosen honestly.',
    },
  ],
};
