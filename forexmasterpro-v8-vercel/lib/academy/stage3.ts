import type { Stage } from './types';

export const STAGE_3: Stage = {
  stage: 3,
  title: 'Developing a Trading Edge',
  tagline: 'Know your edge before you trade — the maths that decides whether a strategy is worth following.',
  description:
    'Stage 3 moves from reading charts to measuring whether an approach actually works. You will learn what a trading edge is, how risk-to-reward ratios, win rates and expectancy fit together, how to size positions and place stops, how drawdowns and losing streaks behave, and how to backtest and forward test honestly — finishing with the Sydney Breakout strategy step by step and a template for your own mechanical trading plan.',
  lessons: [
    {
      slug: 'what-is-a-trading-edge',
      title: 'What is a trading edge?',
      summary: 'An edge is a measurable advantage repeated over many trades — not a prediction, and never a guarantee.',
      minutes: 9,
      difficulty: 'Intermediate',
      objectives: [
        'Define a trading edge in plain English',
        'Explain why an edge changes probabilities rather than removing uncertainty',
        'Recognise why most casual approaches have no edge at all',
        'Describe how you would know whether you have one',
      ],
      sections: [
        {
          heading: 'An edge, defined properly',
          body: `A **trading edge** is a repeatable advantage that makes the average outcome of your trades positive over a large number of trades, after costs. Every word in that sentence matters. *Repeatable* means it comes from a defined set of rules you can apply again and again, not from a lucky guess. *Average* means it describes many trades taken together, not the next one. *After costs* means spreads, commissions and slippage have already been subtracted — an approach that only works before costs does not work.

Notice what an edge is not. It is not a feeling about where price is going. It is not a high win rate on its own. It is not a strategy that won the last five trades. An edge is a statistical property of a process, and like any statistic it can only be measured over a meaningful sample of trades taken the same way.

This is why the ForexMasterPro philosophy starts with *know your edge before you trade*. If you cannot state your rules precisely and point to evidence about how they have performed, you do not yet have an edge — you have an opinion, and the market charges you the spread every time you act on one.`,
        },
        {
          heading: 'The casino analogy — done honestly',
          body: `Casinos are the standard analogy, and it is a good one if you use it carefully. In roulette, the green zero means the payouts are slightly smaller than the true odds, so over thousands of spins the house keeps a small percentage of everything wagered. The casino does not know where the ball will land next. It loses on plenty of individual spins and has losing hours and losing days. Its edge only shows up across volume.

Trading works the same way in reverse. A trader with a genuine edge is trying to be the house: accept that any single trade may lose, keep the risk on each trade small and consistent, and let a small statistical advantage accumulate over many repetitions.

But here is where the analogy breaks down, and it matters. The casino's edge is built into the rules of the game and is mathematically certain. A trader's edge is *estimated* from past data, and markets change. A pattern that worked over the last two years may weaken, disappear, or turn negative. That is why honest traders talk about an edge as something you have evidence for, never something you possess forever. Anyone who describes a trading method as certain — like the casino's — is either mistaken or selling something.`,
        },
        {
          heading: 'An edge is not certainty, and it is not a win rate',
          body: `Suppose a strategy wins 44% of the time, wins twice what it risks when it wins, and loses its full risk when it loses. Most trades lose, yet the average outcome is positive — later lessons in this stage show the arithmetic in full. A newcomer watching five losses in a row from such a strategy would probably declare it broken. A newcomer watching five wins in a row from a *bad* strategy would probably declare it brilliant. Both judgements are based on far too little information.

The reverse trap is just as common: a method that wins 80% or 90% of the time feels like a powerful edge, right up until the occasional loss wipes out weeks of small wins. Win rate alone tells you almost nothing. What matters is the combination of how often you win, how much you win, how much you lose, and what trading costs you along the way. That combination has a name — **expectancy** — and it gets its own lesson shortly.

> If someone shows you a win rate without showing you the average win, the average loss and the number of trades, they have shown you marketing, not evidence.`,
        },
        {
          heading: 'Why most retail approaches have no edge',
          body: `Most retail traders lose money — brokers are required to publish the percentage, and it is consistently a majority. That is not because retail traders are foolish. It is because the default way of trading has no edge built into it:

- **Trading on impulse.** Buying because price is rising and selling because it is falling, with no defined entry, stop or target, produces roughly random results minus costs. Random minus costs is negative.
- **Costs.** Every trade pays the spread, and often commission and slippage too. An approach with no real advantage does not break even — it slowly bleeds.
- **Inconsistent risk.** Risking a lot after wins and a little after losses, or the reverse, can turn even a sound method into a losing account.
- **No record.** Without a journal, there is no way to tell skill from luck, so nothing improves systematically.
- **Changing the rules.** Abandoning a method after a normal losing run and jumping to a new one means never giving any approach the sample size it needs.

None of this means an edge is impossible. It means an edge has to be built deliberately: fixed rules, measured results, controlled risk, and the discipline to repeat the process long enough for the statistics to mean something.`,
        },
        {
          heading: 'How would you know if you had one?',
          body: `You would know the same way you would test any claim: define the rules so precisely that someone else could follow them, apply them to historical data honestly (backtesting), then apply them live on a demo account without changing them (forward testing), and record every result including the costs. If, after a few hundred trades taken exactly to the rules, the average outcome is positive by a margin that is unlikely to be luck, you have *evidence* of an edge. Both testing methods have their own lessons later in this stage, including their many pitfalls.

Even then, you would keep measuring. An edge can decay as market conditions change, and the only way to notice is to keep the records that revealed it in the first place. The free [[link:/journal|trading journal]] on this site exists for exactly that job.

Finally, keep the scale honest. A realistic edge in trading is small — a fraction of your risk per trade on average, like the +0.31R per trade figure you will meet in the expectancy lesson. Small edges, repeated patiently with controlled risk, are how this is actually done. Large, fast and certain is how accounts are lost.`,
        },
      ],
      commonMistakes: [
        'Treating a short winning run as proof of an edge, or a short losing run as proof a method is broken.',
        'Judging a strategy by win rate alone, without average win, average loss and costs.',
        'Assuming an edge found in past data is permanent, rather than something to keep measuring.',
        'Trading opinions and impulses, then wondering why results look random minus costs.',
      ],
      exercise:
        'Write down, in one or two sentences, the exact rules of any approach you are considering: when you enter, where the stop goes, where the target goes, and how much you risk. If you cannot write it that precisely, note which part is vague — that vagueness is where an edge cannot be measured.',
      keyTakeaways: [
        'An edge is a repeatable, measurable advantage in the average outcome of many trades, after costs.',
        'An edge changes probabilities; it never predicts or guarantees the next trade.',
        'Win rate alone proves nothing — average win, average loss, costs and sample size all matter.',
        'Most casual trading has no edge because it is random behaviour minus costs.',
        'Evidence comes from defined rules, honest testing and complete records.',
      ],
      related: ['trading-expectancy', 'backtesting-a-strategy', 'probability-and-sample-sizes'],
    },
    {
      slug: 'risk-to-reward-ratios',
      title: 'Risk-to-reward ratios',
      summary: 'Risk-to-reward compares what you stand to lose with what you stand to gain — and the R multiple makes it easy to track.',
      minutes: 9,
      difficulty: 'Intermediate',
      objectives: [
        'Explain risk-to-reward ratios such as 1:2 in pounds and in pips',
        'Use R multiples to describe trade outcomes consistently',
        'Distinguish planned risk-to-reward from what you actually achieve',
        'Place targets realistically rather than wishfully',
      ],
      sections: [
        {
          heading: 'What the ratio means',
          body: `Every trade has two distances that matter before you enter: the distance from your entry to your **stop loss**, which decides how much you lose if you are wrong, and the distance from your entry to your **take profit** target, which decides how much you gain if you are right. The **risk-to-reward ratio** compares those two distances.

A ratio of **1:2** means you are risking one unit to potentially make two. If you risk £50 on a trade with a 1:2 ratio, your target is £100 of profit. A 1:1 trade risks £50 to make £50. A 1:3 trade risks £50 to make £150.

The same idea works in pips. Suppose, purely as an illustration, you buy EUR/USD at 1.0860 with a stop at 1.0835 and a target at 1.0910. Your stop is 25 pips below entry and your target is 50 pips above it, so the ratio is 25:50, which simplifies to 1:2. The diagram below shows how those distances sit on a chart.`,
        },
        {
          heading: 'Thinking in R',
          body: `Traders often describe outcomes in **R multiples**, where **1R is the amount risked on the trade**. Lose the full planned amount and the trade is −1R. Win at a 1:2 ratio and the trade is +2R. Win at 1:1 and it is +1R.

R is useful because it strips out account size and position size. A trader risking £10 a trade and a trader risking £500 a trade can compare results directly in R: +2R means the same quality of outcome for both, even though the pounds differ enormously. It also makes adding up a series of trades simple. Ten trades that produce seven +2R wins and three −1R losses total 14R − 3R = **+11R**, whatever the account size. That is exactly how the live diary on this site is reported, and you can see it on the [[link:/results|results page]].

One caution: R only works if your risk per trade is consistent. If you risk £20 on one trade and £200 on the next, adding their R multiples together hides the fact that the second trade mattered ten times as much. Consistent risk is covered in the position sizing lesson.

[[diagram:risk-to-reward]]`,
        },
        {
          heading: 'Planned versus achieved',
          body: `The ratio you plan is not always the ratio you get. Several things nibble at it:

- **The spread.** You buy at the ask price and sell at the bid, so you start every trade slightly underwater. On a trade with a 25-pip stop, a 1-pip spread is 4% of your risk before price has moved at all.
- **Slippage.** In fast markets your order may fill at a slightly worse price than requested, shrinking the reward or growing the risk.
- **Early exits.** Closing a trade before target because it feels uncomfortable turns a planned +2R into +0.8R. Done repeatedly, this quietly destroys the maths the strategy was built on.
- **Moving the stop further away.** This increases risk after entry, so a trade planned at 1:2 might become 1:1 or worse — usually at exactly the moment it is going against you.

None of this makes risk-to-reward ratios useless. It means you should judge a strategy by its *achieved* results in your journal, not by the ratios in the plan. If your plan says 1:2 but your journal shows average wins of +1.3R, the journal is the truth.`,
        },
        {
          heading: 'Targets must be realistic, not wishful',
          body: `It is tempting to fix a poor strategy by simply moving the target further away. A 1:5 ratio sounds wonderful: risk £50 to make £250, and you only need to win occasionally. The catch is that price has to actually travel that far, in your direction, before it hits your stop. The further the target, the less often it is reached. There is no free lunch hiding in a bigger ratio — win rate and ratio trade off against each other, which the next lesson quantifies.

A realistic target is one that price plausibly reaches given the setup: for example, a measured multiple of the stop distance, as in a mechanical 1:2, or a level such as previous support or resistance. A wishful target is one chosen because the number looks attractive, with no thought about how often price gets there.

> A strategy is a package: entry rules, stop placement and target placement together produce a win rate and an average win. You cannot change one part and assume the others stay the same.

This is also why copying someone else's ratio without their entry rules is meaningless. 1:2 works or fails depending on how often the specific setup reaches twice its stop distance before hitting the stop.`,
        },
        {
          heading: 'Choosing a ratio you can actually follow',
          body: `There is a behavioural side too. Higher ratios mean longer waits, more trades that go into profit and then come back to the stop, and lower win rates with longer losing runs. Some traders handle that calmly; others start interfering, closing early and wrecking the achieved ratio. A 1:2 target with a win rate in the low-to-mid 40s, as in the backtest you will examine in this stage, means losing more trades than you win while still coming out ahead on average. That is mathematically sound and psychologically demanding, and it is better to know that before you start than to discover it with real money.

Whatever ratio a strategy uses, the discipline is the same: decide it in advance, size the position from the stop distance, and let the trade reach stop or target without improvising. The ratio is part of the edge, and the edge only exists if you repeat it unchanged.`,
        },
      ],
      commonMistakes: [
        'Moving the target further away to make a weak setup look attractive, without checking how often price reaches it.',
        'Quoting the planned ratio while the journal shows much smaller achieved wins from early exits.',
        'Adding up R multiples from trades with wildly different amounts risked, as if they were equal.',
        'Forgetting that the spread and slippage reduce the ratio you actually receive.',
      ],
      exercise:
        'On a demo chart, mark a hypothetical entry, a stop 25 pips away and targets at 1:1, 1:2 and 1:3 (25, 50 and 75 pips). Scroll through the next few days of price action and note honestly which targets price would have reached before the stop. Repeat for five different starting points.',
      keyTakeaways: [
        'Risk-to-reward compares stop distance with target distance: 1:2 risks one unit to make two.',
        '1R is the amount risked; a 1:2 win is +2R and a full loss is −1R, at any account size.',
        'Spread, slippage and early exits mean achieved ratios are usually worse than planned ones.',
        'Bigger targets are reached less often — ratio and win rate trade off against each other.',
        'Judge a strategy by achieved results in your journal, not by the plan on paper.',
      ],
      related: ['win-rates-and-break-even', 'trading-expectancy', 'stop-loss-and-take-profit-placement'],
    },
    {
      slug: 'win-rates-and-break-even',
      title: 'Win rates and break-even percentages',
      summary: 'For every risk-to-reward ratio there is a break-even win rate — win more often than that and the maths is on your side.',
      minutes: 9,
      difficulty: 'Intermediate',
      objectives: [
        'Calculate the break-even win rate for any risk-to-reward ratio',
        'Read a break-even table and apply it to a strategy',
        'Spot the high-win-rate trap where rare losses erase many small wins',
        'Explain how trading costs raise the win rate you need',
      ],
      sections: [
        {
          heading: 'The break-even formula',
          body: `Your **win rate** is simply the percentage of trades that win. On its own it says little, as the previous lesson showed — but combined with your risk-to-reward ratio it tells you whether you are ahead or behind. The key figure is the **break-even win rate**: the win rate at which wins and losses exactly cancel out.

The formula is:

**Break-even win rate = 1 ÷ (1 + reward-to-risk ratio)**

For a 1:2 ratio, that is 1 ÷ (1 + 2) = 1 ÷ 3 = **33.3%**. Win more than a third of your trades at 1:2 and you come out ahead (before costs); win less and you fall behind. Here is the table for common ratios:

| Risk-to-reward | Break-even win rate |
| 1:0.5 | 66.7% |
| 1:1 | 50.0% |
| 1:1.5 | 40.0% |
| 1:2 | 33.3% |
| 1:3 | 25.0% |
| 1:5 | 16.7% |

Read the table in both directions. Aiming for bigger targets lowers the win rate you need — but, as you saw last lesson, bigger targets are also reached less often, so your actual win rate falls at the same time. The question is always whether your achieved win rate stays above the break-even line for your ratio.`,
        },
        {
          heading: 'A worked example at 1:2',
          body: `Imagine 100 trades, each risking £50 with a £100 target, and suppose 40 of them win. The 40 wins produce 40 × £100 = £4,000. The 60 losses cost 60 × £50 = £3,000. Net result: **+£1,000 before costs**, despite losing 60% of trades. In R terms that is 40 × +2R − 60 × 1R = +80R − 60R = **+20R**.

Now suppose only 30 of the 100 win. Wins produce £3,000, losses cost 70 × £50 = £3,500, and the net is **−£500**. Same ratio, same risk, different win rate — opposite outcome. The break-even point of 33.3% sits between those two examples, exactly as the formula says: at 33 wins and 67 losses you would make £3,300 against £3,350 of losses, roughly flat, and the small gap is because 33.3% of 100 trades is not a whole number.

This is the arithmetic behind the Sydney Breakout backtest figures you will meet properly in the next lesson: a 43.61% win rate at 1:2 sits comfortably above the 33.3% break-even line, which is why losing more trades than you win can still be a profitable profile.`,
        },
        {
          heading: 'The high-win-rate trap',
          body: `Now consider the mirror image: a method that wins 90% of the time but risks far more than it makes. Suppose each win earns +0.5R and each loss costs −5R — for example, taking small profits quickly but letting losses run in the hope they recover, or trading without a stop. Over 100 trades, 90 wins produce 90 × 0.5R = +45R, while 10 losses cost 10 × 5R = −50R. Net: **−5R**, despite winning nine trades out of ten.

This profile is seductive because it *feels* successful almost every day. Weeks of small wins build confidence and encourage larger position sizes — then one loss arrives and removes a large chunk of the account. Many blown accounts follow exactly this pattern. It is also why systems advertised purely on win rate deserve suspicion: a 90% win rate with a poor ratio is a losing system wearing a flattering costume.

The break-even formula exposes it instantly. Wins of 0.5R against losses of 5R is a reward-to-risk ratio of 0.1, so break-even is 1 ÷ 1.1 = **90.9%**. A 90% win rate is below that line. Whenever you see a win rate quoted, ask for the average win and average loss, and run this one calculation.`,
        },
        {
          heading: 'Costs move the goalposts',
          body: `Everything above is before costs, and costs always push the break-even win rate up. The spread means your effective win is slightly smaller than planned and your effective loss slightly larger. Commissions and slippage do the same.

To see the size of the effect, take the 1:2 example and suppose costs shave 0.1R off every trade, win or lose. Wins now net +1.9R and losses cost −1.1R. The general break-even formula becomes average loss ÷ (average win + average loss), which is 1.1 ÷ (1.9 + 1.1) = 1.1 ÷ 3.0 = **36.7%**, instead of 33.3%. You now need to win roughly 37 trades in 100 rather than 34 just to stand still.

Two lessons follow. First, strategies with tight stops suffer most, because a 1-pip spread is a much bigger fraction of a 10-pip stop than of a 40-pip stop. Second, any backtest that ignores costs flatters the results — which is why the backtesting lesson later in this stage insists on including them, and why the genuine backtest figures on this site are always described as *before costs*.`,
        },
        {
          heading: 'Using break-even thinking day to day',
          body: `Break-even maths gives you a calm way to interpret your own results. Instead of asking "did I win today?", ask "over my last 50 or 100 trades, is my win rate above the break-even line for my ratio, after costs?" That question has a factual answer in your journal, and it does not change with your mood.

It also protects you from two common errors: abandoning a sound 1:2 strategy because a 40% win rate *feels* like failure, and persisting with a flattering 85% win rate whose losses are quietly larger than its wins. Feelings track the last trade. Break-even maths tracks the process.`,
        },
      ],
      commonMistakes: [
        'Celebrating a high win rate without checking the size of the average loss against it.',
        'Assuming a bigger target automatically improves a strategy, forgetting the win rate will fall.',
        'Using the before-costs break-even figure when spreads and slippage have already raised the real one.',
        'Judging a 1:2 strategy as failing because it loses more trades than it wins, when 40% is above break-even.',
      ],
      exercise:
        'Take any strategy you are studying and write down its average win and average loss in R from your journal or demo records. Calculate its break-even win rate using average loss ÷ (average win + average loss), then compare it with the actual win rate. Note the gap — that gap is your margin of safety, or lack of it.',
      keyTakeaways: [
        'Break-even win rate = 1 ÷ (1 + reward-to-risk ratio): 50% at 1:1, 33.3% at 1:2, 25% at 1:3.',
        'At 1:2 you can lose 60% of trades and still come out ahead before costs.',
        'A 90% win rate can still lose money if the average loss dwarfs the average win.',
        'Costs shrink wins and enlarge losses, raising the win rate you need to break even.',
        'Compare your achieved win rate with the break-even line over 50–100 trades, not day by day.',
      ],
      related: ['risk-to-reward-ratios', 'trading-expectancy', 'what-is-a-trading-edge'],
    },
    {
      slug: 'trading-expectancy',
      title: 'Trading expectancy',
      summary: 'Expectancy combines win rate, average win and average loss into one number: what a strategy makes per trade on average.',
      minutes: 10,
      difficulty: 'Intermediate',
      objectives: [
        'State and apply the expectancy formula',
        'Work through a real backtest example step by step',
        'Explain why expectancy says nothing about the next single trade',
        'Recognise the sample-size caveats behind any expectancy figure',
      ],
      sections: [
        {
          heading: 'One number that summarises a strategy',
          body: `The last two lessons gave you the ingredients: risk-to-reward ratio and win rate. **Expectancy** combines them into a single figure — the average amount a strategy makes or loses per trade, usually expressed in R.

**Expectancy = (win rate × average win) − (loss rate × average loss)**

If expectancy is positive, the strategy makes money on average over many trades. If it is negative, it loses on average, and no amount of discipline or positive thinking will fix it — discipline applied to a negative-expectancy method just loses money more consistently. If expectancy is around zero, costs will drag it below zero in practice.

Expectancy is the closest thing trading has to a bottom line for a strategy, which is why it sits at the centre of this stage. An edge, from the first lesson, is simply a strategy with positive expectancy after costs, demonstrated over a meaningful sample.`,
        },
        {
          heading: 'Worked example: a genuine backtest',
          body: `Here is the calculation using the real backtest figures behind the Sydney Breakout strategy taught on this site. The test was done manually by hand, before trading costs, and covered 227 trades: 99 wins and 128 losses, with wins at +2R and losses at −1R under the strategy's fixed 1:2 target.

First, the win rate: 99 ÷ 227 = **43.61%**, so the loss rate is 100% − 43.61% = **56.39%**.

Now apply the formula:

- Win contribution: 0.4361 × 2R = 0.8722R
- Loss contribution: 0.5639 × 1R = 0.5639R
- Expectancy: 0.8722R − 0.5639R = 0.3083R, or about **+0.31R per trade**

You can cross-check it from the totals: 99 wins × +2R = +198R, minus 128 losses × 1R = 128R, gives a net of **+70R** over 227 trades. Divide +70R by 227 and you get 0.308R per trade — the same answer, as it must be.

In money terms, if a trader risked £50 on every one of those trades, +0.31R would be roughly £15.40 per trade on average before costs (0.3083 × £50 = £15.42, so about £15.40 allowing for rounding). That average hides enormous variation: most individual trades lost £50, a minority made £100, and some months lost money overall. The average is a property of the whole series, not a typical day.`,
        },
        {
          heading: 'Expectancy and the next trade',
          body: `Here is the part beginners find hardest: a positive expectancy tells you *nothing* about whether the next trade will win. In the example above, the next trade still has roughly a 56% chance of losing. Expectancy only asserts itself across repetition — the same reason a casino can lose on the next spin while remaining certain of its long-run profit.

This has a practical consequence for how you behave. If you size each trade as though it must win, or double up after losses to "get back" to the average, you are fighting the statistics instead of using them. The correct response to positive expectancy is boring: risk the same small percentage every time, take every valid setup, and let the average emerge. The correct response to negative expectancy is to stop and fix the strategy, not to trade it harder.

It also means short runs prove very little. Ten trades at +0.31R expectancy could easily produce a loss overall, and ten trades from a losing strategy could easily produce a profit. The probability lesson later in this stage puts numbers on that.`,
        },
        {
          heading: 'Costs, and the margin of safety',
          body: `The +0.31R figure is before costs, because the manual backtest did not deduct spreads or slippage. Suppose, illustratively, that real trading costs averaged 0.05R per trade. Expectancy would fall to about +0.26R — still positive, but noticeably smaller. If costs averaged 0.31R per trade, the edge would vanish entirely. This is why the size of expectancy matters, not just its sign: a strategy with +0.05R expectancy has almost no room for costs, slippage or slightly worse execution, while +0.31R has a healthier buffer.

Costs also explain why trade frequency matters. A strategy taking one trade a day pays the spread once a day. A strategy taking twenty trades a day pays it twenty times, and needs a much larger gross edge to survive. One trade a day is partly a cost-control decision, not just a lifestyle one.

> Always ask of any expectancy figure: how many trades, over what period, and before or after costs? A number without those three answers is incomplete.`,
        },
        {
          heading: 'Sample caveats you must keep in mind',
          body: `An expectancy calculated from past trades is an *estimate*, and estimates from small samples wobble a lot. The 227-trade backtest is a reasonable sample, but it is still one historical period, tested manually, before costs, with December incomplete — the backtesting lesson covers those limitations honestly. The live diary so far (11 trades, 7 wins, 4 losses, +10R) is far too small to estimate expectancy from: 7 wins from 11 is a 64% win rate, well above the backtest's 43.61%, and nobody should expect 64% to continue.

Treat expectancy figures the way a scientist treats a measurement: useful, provisional, and always attached to the size and quality of the sample behind them. Your job as a student is not to believe a number but to understand how it was produced and what could make it wrong.`,
        },
      ],
      commonMistakes: [
        'Expecting positive expectancy to make the next trade likely to win — at a 43.61% win rate it probably loses.',
        'Quoting expectancy without the sample size, period and whether costs were included.',
        'Trading a near-zero expectancy method and expecting discipline to overcome the costs.',
        'Estimating expectancy from a handful of recent trades instead of a proper sample.',
      ],
      exercise:
        'Using your demo or journal records, calculate your expectancy: win rate × average win in R, minus loss rate × average loss in R. Then repeat the calculation after subtracting an illustrative 0.05R per trade for costs. Write down both figures and the number of trades behind them.',
      keyTakeaways: [
        'Expectancy = (win rate × average win) − (loss rate × average loss), usually in R per trade.',
        'The genuine backtest example: 43.61% wins at +2R and 56.39% losses at −1R gives about +0.31R per trade before costs.',
        'Positive expectancy describes the average over many trades, never the next single trade.',
        'Costs reduce expectancy on every trade, so a small edge needs a margin of safety.',
        'Every expectancy figure is an estimate tied to its sample size and testing conditions.',
      ],
      related: ['win-rates-and-break-even', 'probability-and-sample-sizes', 'backtesting-a-strategy'],
    },
    {
      slug: 'position-sizing-and-risk-management',
      title: 'Position sizing and risk management',
      summary: 'Position sizing turns a stop distance into a trade size, so every trade risks the same planned amount.',
      minutes: 11,
      difficulty: 'Intermediate',
      objectives: [
        'Explain risk per trade as a percentage of account balance',
        'Calculate position size from the amount risked and the stop distance',
        'Show why position size must change when stop distance changes',
        'Describe how one trade a day acts as a risk control',
      ],
      sections: [
        {
          heading: 'Risk a percentage, not a feeling',
          body: `**Position sizing** is deciding how large a trade to take. Done properly, it starts not with the trade but with a risk rule: how much of your account are you willing to lose on this one trade if the stop is hit? A common practice among careful traders is to risk somewhere around **0.5% to 1% of the account per trade**. That range is mentioned here as common practice to learn from, not as personalised advice — the right figure depends on your circumstances, and this Academy is education only.

Why a percentage rather than a fixed amount? Because it scales automatically. On a £5,000 account, 1% is £50. If the account grows to £6,000, 1% becomes £60; if it falls to £4,000, 1% becomes £40, so you automatically trade smaller while you are losing. That self-adjusting quality is one of the simplest protections a trader has.

Why so small? Because losing streaks are normal, as a later lesson shows. Risking 1% per trade, even eight losses in a row cost about 7.7% of the account (0.99 multiplied by itself eight times is about 0.923). Risking 5% per trade, the same eight losses cost about 33.7% (0.95 to the power of eight is about 0.663) — and recovering from that is a long climb. Small risk is what lets a genuine edge survive its own bad luck.`,
        },
        {
          heading: 'The position size formula',
          body: `Once you know the amount you are risking and where your stop is, the size is arithmetic, not judgement:

**Units = amount risked ÷ stop distance in price terms**

Worked example. Account £5,000, risking 1%, so the amount risked is £50. Your stop is 25 pips from entry. For EUR/USD a pip is 0.0001, so 25 pips is 0.0025 in price terms. Then:

50 ÷ 0.0025 = **20,000 units**, which is **0.20 lots** (since one standard lot is 100,000 units).

Check it with pip values: 20,000 units × 0.0001 = $2 per pip in quote-currency terms, and 25 pips × $2 = $50 of movement. This example ignores the exchange-rate adjustment between a GBP account and EUR/USD's USD quote currency; in live trading your platform makes that adjustment at the current rate, so treat the figures as the method rather than an exact ticket. The diagram below walks through the same steps visually.

If you preferred to risk 0.5% instead, the amount risked would be £25 and the size would halve: 25 ÷ 0.0025 = 10,000 units, or 0.10 lots. Same trade, same stop, half the size, half the risk.`,
        },
        {
          heading: 'Size follows the stop, never the other way round',
          body: `Because size is calculated from stop distance, it changes whenever the stop changes — and that is exactly as it should be. Keeping the £50 risk from the example:

| Stop distance | Calculation | Position size |
| 10 pips (0.0010) | 50 ÷ 0.0010 | 50,000 units (0.50 lots) |
| 25 pips (0.0025) | 50 ÷ 0.0025 | 20,000 units (0.20 lots) |
| 50 pips (0.0050) | 50 ÷ 0.0050 | 10,000 units (0.10 lots) |

A wider stop means a smaller position, so the pounds at risk stay the same. The dangerous habit is the reverse: choosing a size first ("I always trade 0.20 lots") and then placing the stop wherever feels comfortable. With a fixed 0.20 lots, a 50-pip stop risks roughly double what a 25-pip stop risks, so your risk per trade wanders randomly and your R multiples stop meaning anything.

The order of decisions is always: entry, stop at the invalidation point, amount risked from your percentage rule, then size from the formula. If the resulting size is below your broker's minimum, the correct answer is to skip the trade, not to widen the risk to fit.

[[diagram:position-sizing]]`,
        },
        {
          heading: 'Never size by feel',
          body: `Sizing by confidence — bigger when a setup "looks great", smaller when nervous — feels intuitive and quietly ruins strategies. Your confidence on any given day has almost no relationship with whether that particular trade wins, especially in a mechanical system where every valid setup is by definition the same quality. What varying size does do is make your results depend on which trades you happened to size up, adding a layer of randomness on top of the strategy and making your journal impossible to interpret.

The same applies to sizing up after losses to win money back, and sizing up after wins because you feel invincible. Both convert a controlled process into a gamble on streaks. A mechanical plan fixes the risk percentage in advance precisely so that these decisions are never made in the heat of the moment.

> If two trades follow the same rules, they deserve the same risk. The market does not reward conviction; it rewards repetition of a positive-expectancy process.`,
        },
        {
          heading: 'Correlation and the one-trade-a-day control',
          body: `Risk management is not only about single trades. **Correlation** means positions that tend to move together: long EUR/USD and long GBP/USD at the same time is partly the same bet twice, because both rise when the US dollar weakens. Traders who take several correlated positions can believe they are risking 1% three times while actually risking something closer to 3% on one idea.

A simple structural defence is to limit how many trades you take. The Sydney Breakout approach taught here takes a maximum of **one trade a day** on one pair, so correlated exposure cannot stack up and daily loss is capped by the single trade's risk. It also removes the temptation to revenge-trade after a loss. Whether or not you follow that exact approach, some pre-set limit on trades per day and total open risk belongs in any serious plan — it is risk management at the level of behaviour, not just arithmetic.`,
        },
      ],
      commonMistakes: [
        'Choosing a fixed lot size first and letting the stop distance decide the real risk by accident.',
        'Sizing up on confident days or after losses, which adds randomness and breaks R-based records.',
        'Risking several percent per trade, so a normal losing streak does serious damage.',
        'Holding several correlated positions while believing each is an independent 1% risk.',
      ],
      exercise:
        'On paper, take a £5,000 account and calculate position sizes for 1% risk (£50) with stops of 15, 30 and 45 pips on EUR/USD, ignoring exchange-rate adjustment. Check each answer by multiplying units by 0.0001 to get value per pip, then by the stop in pips, and confirm each comes back to about £50.',
      keyTakeaways: [
        'Risk per trade is commonly framed around 0.5–1% of account as common practice, not advice.',
        'Units = amount risked ÷ stop distance in price terms; £50 risk with a 25-pip stop is 20,000 units.',
        'Wider stops require smaller positions so the amount risked stays constant.',
        'Never size by confidence, recent results or feel — same rules, same risk.',
        'Limits such as one trade a day control correlated exposure and revenge trading.',
      ],
      related: ['stop-loss-and-take-profit-placement', 'drawdown-and-losing-streaks', 'lot-sizes'],
    },
    {
      slug: 'stop-loss-and-take-profit-placement',
      title: 'Stop-loss and take-profit placement',
      summary: 'Stops belong at the point where your trade idea is wrong, and targets at a planned multiple of the risk.',
      minutes: 10,
      difficulty: 'Intermediate',
      objectives: [
        'Place a stop at an invalidation point such as a swing inside a range',
        'Recognise stops that are too tight or too wide for the setup',
        'Set targets as a planned multiple, such as 1:2, of the stop distance',
        'Explain moving stops, guaranteed stops and slippage through stops',
      ],
      sections: [
        {
          heading: 'The stop marks where you are wrong',
          body: `A **stop loss** is an order that closes your trade if price reaches a level you choose in advance. Its job is not to predict the exact turning point. Its job is to define, before you enter, the point at which your reason for the trade no longer holds — the **invalidation point** — and to cap your loss there.

For a breakout trade, a natural invalidation point is a **swing** back inside the range: a recent local high or low formed by price before the break. If price breaks out of a range and then falls back through the most recent swing inside it, the breakout has failed on its own terms, and there is nothing left to wait for. The Sydney Breakout rules use exactly this: the stop sits at the most recent defined swing back inside the Sydney range. The diagram below shows the arrangement.`,
        },
        {
          heading: 'Too tight and too wide',
          body: `Stops fail in two opposite ways.

A stop that is **too tight** sits inside the normal noise of the market. Price wiggles a few pips against almost every entry before going anywhere; if your stop is inside that wiggle, you will be stopped out of trades that would have worked, and your win rate collapses. Tight stops also magnify costs: a 1-pip spread is 10% of a 10-pip stop, so you start each trade deep in a hole relative to your risk. Choosing a tight stop purely so you can trade a bigger position size is one of the most common beginner errors — the size formula will happily oblige, and the market will happily collect.

A stop that is **too wide** has the opposite problem. If the stop is far beyond any sensible invalidation point, you are paying for room the trade idea does not need, your position size shrinks accordingly, and the target at 1:2 becomes a long way away — so it is reached less often. Wide stops chosen from fear of being stopped out ("give it room to breathe") usually mean the entry itself was poorly located.

The honest test is structural: *where would price have to go for this idea to be wrong?* Put the stop just beyond that point, then let position sizing handle the rest. If the resulting size or target looks unreasonable, skip the trade rather than bending the stop to fit your wishes.

[[diagram:stop-and-target-placement]]`,
        },
        {
          heading: 'Targets at a planned multiple',
          body: `In a mechanical approach the **take profit** target is set as a multiple of the stop distance — 1:2 in the strategy taught here. Illustrative example: you enter a long trade at 1.0865 with a stop at 1.0840, a distance of 25 pips. A 1:2 target is 50 pips above entry, at 1.0915. Risking £50, the target is worth £100 before costs. For a short trade the geometry mirrors: entry 1.0815, stop 1.0840 (25 pips above), target 1.0765 (50 pips below).

Setting the target mechanically has a quiet advantage: it removes the in-trade decision about when to take profit, which is where fear and greed do most of their damage. The trade either reaches +2R or −1R, and the journal records which. Over many trades, that consistency is what makes expectancy measurable.

Alternative approaches place targets at chart levels such as previous resistance. That can be legitimate, but it makes every trade's ratio different, and the strategy then has to be tested exactly as traded. What does not work is choosing the target after entry based on how the trade feels.`,
        },
        {
          heading: 'Moving stops: the rules of the road',
          body: `Once a trade is open, three stop adjustments are commonly seen, and they are not equally wise:

- **Moving the stop further away** increases your risk beyond the plan. It is almost always done to avoid accepting a loss, and it breaks both your risk percentage and your R records. In a mechanical plan it is simply not allowed.
- **Moving the stop to break-even** once price has moved in your favour feels safe, but it changes the strategy's maths: some trades that would have recovered and reached target now exit at zero. If a backtest did not include break-even moves, adding them live means trading an untested strategy.
- **Trailing stops** that follow price can suit some trend approaches, but again they define a different strategy that needs its own testing.

The principle is not that stops must never move. It is that whatever the plan says about moving them must be decided and tested in advance. Improvising mid-trade is discretion creeping back into a mechanical process, usually at the worst emotional moment.`,
        },
        {
          heading: 'Guaranteed stops, slippage and news',
          body: `A standard stop is an instruction to close at the next available price once your level is touched. In fast markets — major news releases are the classic case — price can jump through your stop level without trading there, and you are filled at a worse price. This is **slippage**, and it means a planned −1R loss can occasionally become −1.2R or more. It is another reason achieved results differ slightly from planned ones, and why risking a small percentage matters: the occasional overshoot should be an irritation, not a disaster.

Some brokers offer **guaranteed stops**, which promise to fill exactly at your level even if price gaps through it. That protection is not free: it is typically paid for through a wider spread, a premium, or a minimum stop distance. Whether it is worth it depends on the strategy and the events you trade through, but understand the trade-off — you are buying insurance, and insurance has a price that comes straight out of expectancy.

> A stop loss is not a guarantee of an exact loss figure; it is a planned exit that usually fills close to your level. Size positions so that "usually" is good enough.`,
        },
      ],
      commonMistakes: [
        'Placing the stop where the loss feels comfortable instead of where the trade idea is invalidated.',
        'Using a very tight stop to justify a larger position size, then being stopped out by normal noise.',
        'Moving the stop further away mid-trade to avoid taking the planned loss.',
        'Adding break-even or trailing-stop rules live that were never part of the tested strategy.',
      ],
      exercise:
        'On a demo chart, find a recent range breakout and mark the most recent swing inside the range. Using an illustrative entry at the breakout, measure the stop distance in pips and place a 1:2 target. Then check what price actually did next, and note whether stop or target was reached first.',
      keyTakeaways: [
        'The stop belongs at the invalidation point, such as the most recent swing back inside the range.',
        'Too-tight stops are hit by noise and magnify costs; too-wide stops make targets unreachable.',
        'A mechanical 1:2 target is twice the stop distance from entry, decided before the trade.',
        'Moving stops must follow pre-tested rules, never mid-trade emotion.',
        'Slippage at news can fill stops worse than planned; guaranteed stops cost money to prevent that.',
      ],
      related: ['position-sizing-and-risk-management', 'risk-to-reward-ratios', 'the-sydney-breakout-strategy'],
    },
    {
      slug: 'drawdown-and-losing-streaks',
      title: 'Drawdown and consecutive losing trades',
      summary: 'Drawdowns and losing streaks are guaranteed features of trading — position size decides whether you survive them.',
      minutes: 10,
      difficulty: 'Intermediate',
      objectives: [
        'Define drawdown and read it from an equity curve',
        'Calculate the gain needed to recover from a given loss',
        'Estimate how often losing streaks occur at a typical win rate',
        'Explain why position size decides whether streaks are survivable',
      ],
      sections: [
        {
          heading: 'What drawdown is',
          body: `Your **equity curve** is a line showing your account balance trade by trade. A **drawdown** is the fall from a previous peak on that curve to a later low point, usually expressed as a percentage. If your account peaks at £5,500 and later falls to £4,950 before recovering, that is a drawdown of £550, which is 10% of the peak.

Every strategy with a win rate below 100% has drawdowns, including profitable ones. They are not a sign that something has gone wrong; they are the price of admission for the average gain. The diagram below shows a rising equity curve with a drawdown marked — notice that the overall direction and the painful dip coexist quite happily.

What separates strategies, and traders, is the *depth* of drawdown they must endure and whether they can keep following the rules while inside one. A method that makes money on average but demands surviving a 60% drawdown is unusable for almost everyone, because the account — or the trader's nerve — gives out first.

[[diagram:equity-curve-and-drawdown]]`,
        },
        {
          heading: 'The recovery maths is not symmetric',
          body: `Losses and gains do not cancel symmetrically, because after a loss you are growing from a smaller base. The gain needed to recover is:

**Recovery gain = loss percentage ÷ (1 − loss percentage)**

| Loss | Gain needed to recover |
| 10% | 11.1% |
| 20% | 25.0% |
| 25% | 33.3% |
| 30% | 42.9% |
| 50% | 100% |
| 75% | 300% |

Check one line: lose 25% of £4,000 and you have £3,000. To get back to £4,000 you need to gain £1,000 on £3,000, which is 33.3%. Lose half your account and you must double what remains just to stand where you started.

This asymmetry is the mathematical core of risk management. Small drawdowns are a nuisance; deep drawdowns are a trap, because the recovery percentage grows much faster than the loss. Keeping individual trade risk small is how you stay in the shallow end of this table, where recovery is a matter of weeks of normal trading rather than a heroic comeback.`,
        },
        {
          heading: 'Losing streaks are normal, not a verdict',
          body: `At the backtest win rate of about 44%, the loss rate is about 56%, so losing any single trade is more likely than winning it. Streaks follow automatically. The following figures are **illustrative probability maths**, not a record of any actual results:

- Three losses in a row from any given starting trade: 0.56 × 0.56 × 0.56 ≈ **17.6%** — roughly one starting point in six.
- Five in a row: 0.56 to the power of five ≈ **5.5%** per starting point. Across a few hundred trades there are hundreds of starting points, so a run of five or more losses is expected to happen multiple times.
- Eight in a row: 0.56 to the power of eight ≈ **1%** per starting point — uncommon, but still likely to appear somewhere across a few hundred trades.

The diagram below visualises how unremarkable such runs are. The practical point: if you trade a 44% win-rate strategy for a year, you *will* meet losing streaks that feel personal. They are not the strategy breaking, and they are not evidence you are cursed. They are the distribution doing what distributions do. Traders who understand this in advance can sit through a streak; traders who expect steady wins abandon sound methods at exactly the wrong moment, usually right before the average reasserts itself.

[[diagram:losing-streaks]]`,
        },
        {
          heading: 'Position size decides whether a streak is survivable',
          body: `The same streak is a shrug or a catastrophe depending entirely on risk per trade. Take eight consecutive losses, risking a fixed percentage of the current balance each time:

| Risk per trade | Account after 8 losses | Drawdown |
| 1% | 92.3% remains | about 7.7% |
| 2% | 85.1% remains | about 14.9% |
| 5% | 66.3% remains | about 33.7% |

At 1% risk, eight losses cost about 7.7% and need roughly an 8.3% gain to recover — unpleasant, entirely manageable. At 5% risk, the same ordinary streak digs a hole needing about a 50.7% gain to climb out of (33.7 ÷ 66.3), and the psychological pressure to gamble your way back becomes intense. Nothing about the strategy changed; only the sizing did.

This is why risk percentage is chosen for the bad weeks, not the good ones. You are not sizing for the average trade. You are sizing so that the worst normal run leaves you still in the game, still calm enough to take the next valid setup at the same size.`,
        },
        {
          heading: 'Losing months happen in genuine results',
          body: `This is not theory. In the genuine manual backtest behind this site's strategy — 227 trades, +70R overall — there were losing months: February recorded 5 wins and 14 losses for −4R (5 × +2R − 14 × 1R = −4R), and November was the same, 5 wins and 14 losses for −4R. A trader following that strategy through February would have taken 19 trades, lost 14 of them, and finished the month behind, while following a method that was profitable across the full test.

Knowing this in advance changes how such a month feels. It is still unpleasant — nobody enjoys losing — but it is recognisable as a known feature of the distribution rather than a surprise that demands the strategy be torn up. When you evaluate any method, including your own, always ask what its losing months looked like and whether you could honestly have kept going through them at your chosen risk size. If the answer is no, reduce the risk until it is yes.`,
        },
      ],
      commonMistakes: [
        'Treating a normal losing streak as proof the strategy has stopped working and abandoning it mid-drawdown.',
        'Assuming a 25% loss needs a 25% gain to recover, when the true figure is 33.3%.',
        'Choosing risk per trade based on good weeks, leaving no room for an ordinary eight-loss run.',
        'Increasing size during a drawdown to recover faster, which deepens the hole the recovery maths describes.',
      ],
      exercise:
        'Using the recovery formula, calculate the gain needed to recover from losses of 15% and 40%. Then, for your intended risk per trade, work out what ten consecutive losses would do to a £5,000 account by multiplying (1 − risk) by itself ten times. Decide honestly whether you could keep following your rules through that.',
      keyTakeaways: [
        'Drawdown is the fall from an equity peak to a later low, and every real strategy has them.',
        'Recovery is asymmetric: lose 25% and you need +33.3%; lose 50% and you need +100%.',
        'At a 44% win rate, five losses in a row is expected multiple times across a few hundred trades.',
        'Risk per trade decides whether a streak costs 7.7% or 33.7% of the account.',
        'Genuine profitable backtests contain losing months, such as −4R months with 5 wins and 14 losses.',
      ],
      related: ['position-sizing-and-risk-management', 'probability-and-sample-sizes', 'trading-psychology'],
    },
    {
      slug: 'probability-and-sample-sizes',
      title: 'Probability and sample sizes',
      summary: 'Small samples mislead in both directions — understanding variance stops you judging a strategy too early.',
      minutes: 10,
      difficulty: 'Advanced',
      objectives: [
        'Explain why small samples give misleading win rates',
        'Describe variance and the law of large numbers in plain English',
        'Judge honestly what a 10-trade live diary does and does not prove',
        'Estimate how many trades you need before judging a strategy',
      ],
      sections: [
        {
          heading: 'Why small samples lie',
          body: `Flip a fair coin ten times and you might easily get seven heads. Nobody concludes the coin is biased — we all understand that ten flips is too few to judge. Yet traders routinely judge strategies on ten trades, which is the same mistake with money attached.

The reason is **variance**: the natural scatter of results around the true average. In small samples that scatter is wide relative to the average, so the observed win rate can sit far from the strategy's real win rate in either direction. A good strategy can look terrible for a month; a terrible strategy can look brilliant. The smaller the sample, the bigger the lie it can tell.

A rough guide to the size of the wobble is the **standard error** of a win rate: approximately the square root of (win rate × loss rate ÷ number of trades). For a strategy with a true win rate around 44%, that gives a typical wobble of about ±15.7 percentage points over 10 trades, ±7.0 points over 50 trades, ±5.0 points over 100 trades, and ±3.3 points over 227 trades. These are approximations, and a wobble of twice that size happens occasionally — but they show why early results deserve so little weight.`,
        },
        {
          heading: 'The law of large numbers, in plain English',
          body: `The **law of large numbers** says that as you repeat something more and more times, the average of your results moves closer to the true expected average. It does not say results even out in the short run, and it absolutely does not say that after a run of losses a win is "due". Each trade in a mechanical system is independent of the last; the market does not keep a tally and correct itself for your benefit. Believing a win is due after losses is the gambler's fallacy, and it leads directly to doubling up at the worst possible time.

What the law does promise is slower and more useful: over hundreds of trades, your achieved win rate and expectancy will settle near the strategy's true values, and luck — good or bad — washes out. That is the entire basis of having an edge. You are not trying to be right today; you are arranging to be right *on average* across a sample large enough for the average to mean something.

Notice the tension this creates. The statistics need hundreds of trades; your emotions want a verdict by Friday. Almost every beginner mistake in this area — abandoning methods early, oversizing after wins, revenge trading after losses — comes from demanding small-sample certainty from a large-sample process.`,
        },
        {
          heading: 'An honest look at an 11-trade diary',
          body: `Apply this to real figures. The live diary shared on this site currently stands at 11 trades: 7 wins, 4 losses, +10R (7 × +2R − 4 × 1R). That is a 64% win rate, far above the 43.61% win rate of the 227-trade backtest behind the same strategy.

Honest interpretation: +10R is a pleasing start, and it proves the trades were taken and recorded as described. It does **not** prove the strategy wins 64% of the time, and it does not prove the live edge matches the backtest. With a typical wobble of about ±15.0 percentage points at this sample size, a true 44% strategy producing 7 wins from 11 is unremarkable luck, and a true win rate well below 64% could easily have produced the same diary. The same logic would apply in reverse: 2 wins from the first 11 would not have disproved anything either.

This is said plainly because it is the standard you should apply everywhere, including to this site. Anyone presenting a short run of results as proof — however good it looks — is asking you to make the coin-flip mistake. The [[link:/results|results page]] reports the diary as it grows, and its meaning will grow with the sample.`,
        },
        {
          heading: 'How many trades before you can judge?',
          body: `There is no magic number, but there are sensible landmarks:

- **Under 30 trades:** essentially anecdotes. Useful for checking you can follow the rules, useless for judging the strategy.
- **Around 50 trades:** a first rough indication. The win-rate wobble is still about ±7 percentage points, so treat conclusions as provisional.
- **100 trades:** a meaningful sample. Wobble around ±5 points; expectancy estimates start to deserve some trust.
- **200+ trades:** a serious sample, of the size of the backtest discussed in this stage. Wobble around ±3.3 points — still not exact, but solid evidence if the testing was honest.

Two qualifications matter. First, the trades must all follow the same rules; 200 trades taken five different ways is five small samples, not one large one. Second, sample size cannot rescue biased testing — 500 cherry-picked trades prove less than 100 honest ones, which is the subject of the next lesson.

At one trade a day, 100 trades takes roughly five months of trading days. That timescale is itself a lesson: real evidence in trading accumulates slowly, which is why backtesting exists to gather a sample faster, and why patience is a genuine trading skill rather than a poster slogan.`,
        },
        {
          heading: 'Living with variance',
          body: `Understanding variance changes daily behaviour. A losing week inside a strategy you have tested over hundreds of trades is information about variance, not a command to change the rules. A winning week is equally uninformative about your genius. The questions worth asking each week are process questions: Did I take every valid setup? Was my risk the planned percentage? Did I record everything? Those you control completely, and they are what allow the large-sample average to arrive.

> Judge the process weekly and the strategy over hundreds of trades. Reversing those two timescales is how good methods get abandoned and bad ones get funded.`,
        },
      ],
      commonMistakes: [
        'Judging a strategy after 10–20 trades, when the win-rate wobble is wider than the edge itself.',
        'Believing a win is due after a losing streak and increasing size to collect it.',
        'Treating a short winning diary — anyone\'s, including this site\'s — as proof of a high win rate.',
        'Counting trades taken under different rules as one large sample.',
      ],
      exercise:
        'Flip a coin 10 times and record the percentage of heads. Repeat the whole set five times and note how far the percentages scatter from 50%. Then imagine each set was a strategy you were about to fund or abandon, and write down what verdict you would have reached each time.',
      keyTakeaways: [
        'Small samples have wide variance, so observed win rates can sit far from the true rate.',
        'At a 44% win rate, the typical wobble is about ±15.7 points over 10 trades but ±3.3 over 227.',
        'The law of large numbers works over hundreds of trades and never makes a win "due".',
        'An 11-trade diary at +10R is a good start that proves little yet — and that honesty is the point.',
        'Judge the process weekly; judge the strategy over 100–200+ trades taken to the same rules.',
      ],
      related: ['trading-expectancy', 'drawdown-and-losing-streaks', 'backtesting-a-strategy'],
    },
    {
      slug: 'backtesting-a-strategy',
      title: 'How to backtest a strategy honestly',
      summary: 'Backtesting applies your rules to past data — done honestly it builds evidence, done carelessly it builds illusions.',
      minutes: 12,
      difficulty: 'Advanced',
      objectives: [
        'Follow a step-by-step method for an honest manual backtest',
        'Record every trade, including losers and no-trade days',
        'Include realistic cost and spread assumptions',
        'Recognise overfitting, look-ahead bias and cherry-picking',
      ],
      sections: [
        {
          heading: 'What backtesting is for',
          body: `**Backtesting** means applying a fixed set of trading rules to historical price data to see how they would have performed. Its purpose is evidence-gathering at speed: as the previous lesson showed, 200 live trades at one a day takes most of a year, while a backtest can cover that many setups in days of careful work.

A backtest cannot prove a strategy will work in future — markets change, and the past is one particular path prices took. What it can do is reject bad ideas cheaply, estimate win rate and expectancy, reveal losing months and streaks you would need to survive, and give you a baseline to compare live results against. That is a great deal of value, provided the test is honest. A dishonest backtest is worse than none, because it manufactures confidence.

The golden rule is simple to state and hard to keep: **test the rules exactly as you would trade them, with only the information available at the time, and record every result**.`,
        },
        {
          heading: 'A step-by-step method',
          body: `Here is a practical method for a manual backtest, the same spirit in which the strategy on this site was tested:

1. **Write the rules down first.** Entry condition, stop placement, target, maximum trades per day, and what counts as a no-trade day. If a rule needs judgement, define how you will judge it before you see any outcomes.
2. **Choose the test period in advance.** For example, a full calendar year. Do not extend or shorten it because of how results look partway through.
3. **Work forwards through the chart one day at a time.** Ideally hide future price action — many charting platforms let you replay or step bar by bar — so each decision uses only past information.
4. **Apply the rules mechanically.** If the setup qualifies, it is a trade, however ugly it looks. If it does not qualify, it is not, however obvious the move looks in hindsight.
5. **Record every trade** in a spreadsheet or journal: date, direction, entry, stop, target, result in R, and any notes. Also record no-trade days, so you know the true frequency.
6. **Summarise honestly at the end:** total trades, wins, losses, win rate, net R, expectancy, best and worst months, and the longest losing streak you observed.

Manual testing is slow, and that is partly a virtue: you see every setup the way you would have seen it live, including the ambiguous ones automated tests gloss over.`,
        },
        {
          heading: 'Costs and spread assumptions',
          body: `A backtest that assumes perfect fills at chart prices overstates results. At minimum, account for the spread: you buy at the ask and sell at the bid, so entries and exits are each slightly worse than the mid-price on the chart. A simple honest approach is to deduct a fixed cost per trade in R — for example an illustrative 0.05R — or to require price to travel the spread distance beyond your levels before counting a target as hit, and count a stop as hit when price merely touches it.

Be especially careful with stops and targets that price only just reached. In live trading, a target touched by a fraction of a pip may not fill, while a stop touched by a fraction of a pip almost certainly does. Counting marginal targets as wins and marginal stops as escapes is a quiet form of self-deception that can flip a negative expectancy to a positive-looking one.

Also decide in advance how you treat news spikes and gaps through stops. The conservative choice — assume the worse fill — is the one that keeps your evidence trustworthy.`,
        },
        {
          heading: 'The biases that ruin backtests',
          body: `Three failure modes account for most worthless backtests:

- **Look-ahead bias:** using information that was not available at the time. Drawing a range or trend line with hindsight, or choosing the "obvious" swing after seeing where price turned, are classic forms. Stepping forwards bar by bar is the defence.
- **Cherry-picking:** skipping setups that look like losers, starting the test after a bad patch, or quietly dropping the worst month. The defence is rules fixed in advance and every qualifying trade recorded.
- **Overfitting (curve-fitting):** tweaking rules until they fit the historical data beautifully — a stop at exactly 23 pips, a filter that removes precisely the losing trades. Each tweak fits the noise of that particular history rather than a real pattern, and performance collapses on new data. The defence is simple rules, few parameters, and suspicion of any adjustment whose only justification is that it improves the backtest.

A useful test of your own honesty: if your backtest has no losing months and no uncomfortable streaks, you have probably made one of these errors. Real strategies tested over hundreds of trades always have both.`,
        },
        {
          heading: 'A genuine example, with its limitations',
          body: `The Sydney Breakout backtest behind this site is a fair illustration of both the value and the limits. It was tested manually, trade by trade, and produced 227 trades: 99 wins, 128 losses, a 43.61% win rate, net +70R, expectancy of about +0.31R per trade and a profit factor of 1.55 (total wins of 198R divided by total losses of 128R). It included losing months — February and November each recorded 5 wins and 14 losses for −4R — which is what honest testing looks like.

Its limitations are stated just as plainly. It was manual, so human judgement in applying the rules cannot be ruled out. It was calculated **before costs**, so live expectancy will be somewhat lower. December was incomplete in the test period. And there are no trade-by-trade records published, so figures such as maximum drawdown or longest losing streak cannot be quoted from it — anyone inventing those numbers would be guessing.

That combination — solid sample, positive expectancy, openly stated limitations — is what credible evidence looks like. It justifies forward testing and cautious live trading at small risk. It does not justify certainty, large position sizes, or claims about future income, and you should hold every strategy you meet, including this one, to exactly that standard.`,
        },
      ],
      commonMistakes: [
        'Adjusting rules during the test whenever a trade loses, which overfits the history.',
        'Skipping ugly qualifying setups or starting the test period after a bad patch.',
        'Counting marginal target touches as wins while giving marginal stop touches the benefit of the doubt.',
        'Ignoring spread and slippage, then being surprised when live results fall short of the backtest.',
      ],
      exercise:
        'Write down a simple rule set (for example, a range breakout with a swing stop and 1:2 target) and backtest it manually over one month of historical charts, stepping forwards day by day. Record every qualifying trade and every no-trade day, deduct an illustrative 0.05R cost per trade, and summarise win rate and expectancy.',
      keyTakeaways: [
        'Backtesting gathers evidence quickly but can never prove future performance.',
        'Fix the rules and test period in advance, step forwards, and record every qualifying trade.',
        'Include spread and slippage assumptions, and treat marginal fills conservatively.',
        'Look-ahead bias, cherry-picking and overfitting are the three classic ways to fool yourself.',
        'Credible results state their limitations: manual testing, before costs, incomplete periods.',
      ],
      related: ['probability-and-sample-sizes', 'forward-testing-and-demo-trading', 'the-sydney-breakout-strategy'],
    },
    {
      slug: 'forward-testing-and-demo-trading',
      title: 'Forward testing and demo trading',
      summary: 'Forward testing runs your rules on live prices with pretend money — the bridge between a backtest and real trading.',
      minutes: 9,
      difficulty: 'Intermediate',
      objectives: [
        'Explain how forward testing differs from backtesting',
        'Run a demo account with the same discipline as a live account',
        'Judge when demo results start to mean something',
        'Describe the emotional gap between demo and live trading',
      ],
      sections: [
        {
          heading: 'Backtest versus forward test',
          body: `A backtest applies your rules to history, where the outcomes are already known and the temptation to cheat — even unconsciously — is constant. **Forward testing** applies the same rules to live, unfolding prices, so each decision is made without knowing what happens next, exactly as in real trading. The usual vehicle is a **demo account**: a practice account with pretend money but real market prices.

Forward testing catches things a backtest cannot. You discover whether you can actually spot the setup in real time, whether your routine fits your life, how spreads behave at the moments you trade, and whether ambiguous situations arise that your written rules do not cover. It also tests *you*: can you take every valid setup, at the planned size, without improvising, for weeks on end?

What it cannot do is reproduce the emotional weight of real money, and its fills are often kinder than live fills. Treat it as a necessary stage, not a final proof.`,
        },
        {
          heading: 'Demo discipline: same rules, same records',
          body: `A demo account only produces useful evidence if you trade it exactly as you intend to trade live:

- **Same account size and risk percentage** as your planned live account, or as close as the platform allows. Practising with a pretend £100,000 when you will trade £2,000 teaches position sizes and emotions that will not transfer.
- **Same rules, no exceptions.** Every valid setup taken, no extra trades for entertainment, no widening stops because it is only pretend.
- **Same journal.** Record every trade in R with the same fields you would use live, including the ones you would rather forget. The free [[link:/journal|trading journal]] works just as well for demo trades.
- **Same routine.** Check the chart at the planned time, place orders the planned way, and walk away when the plan says so.

If you find yourself breaking rules on demo because the money is not real, pay attention: that is valuable information about habits that will likely follow you to a live account, where they cost actual pounds.`,
        },
        {
          heading: 'When do demo results mean something?',
          body: `The sample-size lesson applies with full force. Ten demo trades prove you can operate the platform. Fifty begin to say something rough about execution. Around 100 trades taken strictly to the rules, you have a meaningful check on whether live-market results resemble your backtest: is the win rate in the same neighbourhood, is expectancy still positive after the spreads you actually paid, are the losing streaks within what you prepared for?

Exact agreement with the backtest is not expected — different period, real spreads, your own execution. What you are looking for is broad consistency. If the backtest showed 44% wins at 1:2 and 100 demo trades show 30%, something differs: perhaps the rules are being applied differently, costs are larger than assumed, or the backtest was flattered by bias. That discrepancy is the forward test doing its job, and it is far better discovered with pretend money.

One approach some students use is a structured 30-day demo period: one planned trade a day maximum, full journal, review at the end. Thirty trades is not enough to judge a strategy, but it is enough to judge whether you can follow a plan — which, honestly, is the first thing that needs proving.`,
        },
        {
          heading: 'The emotional gap to live trading',
          body: `Almost every trader discovers that live trading feels different. Losses sting, wins tempt you to size up, and the urge to interfere mid-trade — close early, move the stop, take an extra setup to recover — arrives with real money in a way it never did on demo. This gap does not mean demo trading was wasted; the mechanical skills and routine transfer. It means your first live period is itself a test, and should be sized like one.

The standard bridge is to start live at the smallest risk that still feels real — for many people a fraction of their planned percentage — and increase only after a run of trades executed exactly to plan. Judge that period on rule-following, not profit. If you can take 30 live trades precisely as planned, including through a losing streak, you have evidence about the most important variable in the system: you.

> Demo trading proves the rules can be followed. Small-stakes live trading proves *you* can follow them when it hurts. Both proofs are needed, in that order.`,
        },
        {
          heading: 'Moving on from demo',
          body: `You are ready to consider live trading when three things are true: the backtest showed positive expectancy over a serious sample with limitations understood; the forward test broadly reproduced it under live conditions; and you followed the rules throughout without improvising. Even then, leveraged forex trading is high-risk and most retail traders lose money, so start small, keep risk percentages modest, and never trade money you cannot afford to lose.

If any of the three is missing, the demo account is still your classroom. There is no prize for going live early, and the market will still be there when your evidence is ready.`,
        },
      ],
      commonMistakes: [
        'Trading a huge pretend balance with oversized positions that teach nothing transferable.',
        'Breaking rules on demo because the money is not real, then expecting discipline to appear live.',
        'Declaring a strategy proven after ten winning demo trades.',
        'Going live at full planned risk immediately, instead of bridging with small stakes.',
      ],
      exercise:
        'Set up a demo account at the balance you realistically plan to trade, write your rules and risk percentage at the top of your journal, and commit to a fixed block of trades — for example the next 30 valid setups — taken exactly to plan. Review rule-following first and profit second.',
      keyTakeaways: [
        'Forward testing applies fixed rules to live prices without hindsight, usually on a demo account.',
        'Demo evidence only counts if balance, risk, rules and journal match your live intentions.',
        'Around 100 disciplined demo trades let you compare live behaviour with the backtest.',
        'Real money changes emotions; bridge to live trading with small stakes judged on rule-following.',
        'Backtest, forward test, then small live trading — in that order, with no skipping.',
      ],
      related: ['backtesting-a-strategy', 'probability-and-sample-sizes', 'building-a-mechanical-trading-plan'],
    },
    {
      slug: 'the-sydney-breakout-strategy',
      title: 'The Sydney Breakout strategy, step by step',
      summary: 'The complete mechanical rules: mark the Sydney range on EUR/USD, wait for a confirmed break, risk to the swing, target 1:2.',
      minutes: 14,
      difficulty: 'Intermediate',
      objectives: [
        'State every rule of the Sydney Breakout strategy precisely',
        'Distinguish valid setups from invalid ones, including wick-only breaks',
        'Work through entry, stop and target maths for a long and a short example',
        'Describe the backtest and live diary evidence with honest caveats',
      ],
      sections: [
        {
          heading: 'One strategy, one trade a day',
          body: `Everything in this stage now comes together in one complete, mechanical strategy. The **Sydney Breakout** is the approach taught and traded at ForexMasterPro: **one strategy, one trade a day, no signals, no hype**. It is deliberately simple — simple enough to write on an index card, test honestly, and follow without interpretation. That simplicity is the point. A strategy you can state exactly is a strategy whose edge you can measure, which is the theme of this whole stage.

The idea in one sentence: during the quiet Sydney session, EUR/USD tends to form a relatively contained range; when price later breaks out of that range with confirmation, you trade in the direction of the break, with your stop at the most recent swing inside the range and a target twice your risk.

Two boundaries before the rules. First, this lesson is education, not a signal service or personalised advice: it explains how the strategy works so you can study and test it yourself, on demo first. Second, leveraged forex trading is high-risk and most retail traders lose money. The evidence section below is presented with its limitations, and you should weigh it the way this stage has taught you.`,
        },
        {
          heading: 'The rules, exactly',
          body: `Here is the complete rule set. Nothing is added and nothing is left to feel:

1. **Pair:** EUR/USD only. One pair, learned deeply, rather than many pairs traded casually.
2. **Mark the range:** identify the high and low of the Sydney session. That high-to-low span is the range for the day. (Session windows shift with the seasons and clock changes; what matters for the rules is the completed Sydney session range on your chart, however your platform displays sessions.)
3. **Wait for a confirmed break:** confirmation is a **5-minute candle closing outside the range with a body break** — the body of the candle, not just a wick, must be beyond the range boundary. A wick poking outside while the candle closes back inside is not a break.
4. **Retracement does not cancel:** once a confirmed break has happened, price pulling back inside the range afterwards does not cancel the trade. The confirmation stands.
5. **Stop loss:** at the **most recent defined swing back inside the range** — the latest clear swing high or low formed within the range before the break.
6. **Take profit:** at **1:2**, twice the distance from entry to stop.
7. **One trade a day maximum.** Win, lose or break even, there is no second trade that day.
8. **Cutoff:** if the range has not broken by **12:00 UK time**, it is a **no-trade day**. You close the chart and wait for tomorrow.

Notice how each rule removes a decision. Direction comes from the break, entry timing from the confirmation candle, stop from the swing, target from the ratio, frequency from the one-trade limit, and the cutoff stops you forcing a trade late in the day. What remains for the trader is execution and record-keeping — which is exactly where a mechanical approach wants the human effort to go. The [[link:/strategy|strategy page]] summarises the same rules, and the diagram below shows a labelled illustrative example.`,
        },
        {
          heading: 'A worked example (illustrative prices)',
          body: `The prices in this example are invented for teaching, clearly illustrative, and chosen to make the arithmetic easy to follow.

Suppose the Sydney session range on EUR/USD forms between a low of **1.0820** and a high of **1.0860** — a 40-pip range. Later in the morning, a 5-minute candle closes at **1.0865** with its body above the 1.0860 high. That is a confirmed upside break, so the trade is long, entered around the confirmation close at 1.0865.

The most recent defined swing back inside the range sits at **1.0840**, so the stop goes there. Stop distance: 1.0865 − 1.0840 = 0.0025, which is **25 pips**. The 1:2 target is 50 pips above entry: 1.0865 + 0.0050 = **1.0915**. If you risk £50 on the trade, position size is 50 ÷ 0.0025 = 20,000 units (0.20 lots, ignoring exchange-rate adjustment as in the sizing lesson), the loss if stopped is £50 (−1R), and the profit at target is £100 (+2R) before costs.

A short example mirrors it. Range high 1.0860, range low 1.0820, and a 5-minute candle closes at **1.0815** with its body below the low: confirmed downside break, short entry around 1.0815. Most recent swing inside the range at **1.0840** gives a 25-pip stop above entry, and the 1:2 target is 50 pips below at **1.0765**. Same risk, same ratio, opposite direction. In both cases, if price retraces back inside the range after confirmation, the trade stands — rule 4 — and only the stop or the target ends it.

[[diagram:sydney-breakout-example]]`,
        },
        {
          heading: 'Valid versus invalid setups',
          body: `Most of the discipline in this strategy is refusing trades that nearly qualify. Work through these cases:

- **Wick-only break — invalid.** Price spikes above the range high but the 5-minute candle closes back inside, leaving only a wick outside. No body break, no confirmation, no trade. Wait: a later candle may still confirm properly.
- **Break after the cutoff — no trade.** The first confirmed break happens after 12:00 UK time. However clean it looks, the day is a no-trade day. The cutoff exists because late breaks were not part of the tested rules, and trading them means trading an untested variant.
- **Second setup the same day — invalid.** Your first trade stopped out, and an hour later price breaks the other way beautifully. One trade a day means one. The second setup is not taken, not journalled as a trade, and not used to judge the strategy.
- **Retracement after confirmation — still valid.** Price confirms above the range, then drifts back inside for a while before moving up. The trade remains on until stop or target. Cancelling it would be improvising a rule that was never tested.
- **No break at all — no-trade day.** Price stays inside the Sydney range past the cutoff. Nothing happened, and recording "no trade" in the journal is the correct, complete action for the day.

If you test this strategy, these distinctions are where honesty is won or lost. Counting wick breaks as entries when they work and ignoring them when they do not will fabricate an edge that does not exist.`,
        },
        {
          heading: 'The evidence, with caveats',
          body: `The strategy was backtested manually over 227 trades: **99 wins, 128 losses, a 43.61% win rate, net +70R, expectancy about +0.31R per trade, profit factor 1.55**. At a 1:2 ratio the break-even win rate is 33.3%, so 43.61% sits above the line with some margin — while still losing more trades than it wins, which is the psychological reality of this profile. Losing months occurred inside that test: February and November each finished at 5 wins, 14 losses, −4R.

The caveats from the backtesting lesson apply in full. The test was **manual**, so judgement in identifying ranges and swings cannot be entirely ruled out. It was calculated **before costs**, so real expectancy will be lower once spreads and slippage are paid. **December was incomplete** in the test period. There are **no published trade-by-trade records**, so maximum drawdown and longest losing streak for the backtest cannot be quoted and should not be guessed.

Live trading is shared after the fact in a public diary, currently **11 trades: 7 wins, 4 losses, +10R**. As the probability lesson explained, that is a small sample that proves little yet — a 64% win rate will not be the long-run figure, and the diary's value grows as trades accumulate. You can follow it on the [[link:/results|results page]].

Put together, the honest summary is: a simple mechanical strategy with a positive-expectancy backtest over a reasonable sample, stated limitations, and a young live record. That is a basis for careful demo testing at small risk — not a promise. If you study it, test it exactly as written, including the no-trade days and the cutoff, and let your own records argue with the figures above. That argument, conducted honestly over a hundred trades or more, is how you come to know your edge before you trade.`,
        },
      ],
      commonMistakes: [
        'Entering on a wick outside the range before a 5-minute candle body has closed beyond it.',
        'Cancelling the trade when price retraces inside the range after a confirmed break.',
        'Taking a late break after the 12:00 UK cutoff, or a second trade after the first stops out.',
        'Quoting the 10-trade live diary as proof, instead of the small sample it honestly is.',
      ],
      exercise:
        'On a demo chart, mark the Sydney session high and low for each of the last ten trading days. For each day, record whether a 5-minute candle body closed outside the range before 12:00 UK time, where the swing stop and 1:2 target would have sat, and which was reached first. Include the no-trade days in your records.',
      keyTakeaways: [
        'EUR/USD only, one trade a day, based on the Sydney session high–low range.',
        'Confirmation is a 5-minute candle body closing outside the range; wicks alone do not count.',
        'Stop at the most recent defined swing inside the range; target at 1:2; retracement does not cancel.',
        'No confirmed break by 12:00 UK time means a no-trade day, and there is never a second trade.',
        'Backtest: 227 trades, 43.61% wins, +70R before costs, with stated limitations; live diary is a small sample so far.',
      ],
      related: ['stop-loss-and-take-profit-placement', 'breakouts-and-false-breakouts', 'building-a-mechanical-trading-plan'],
    },
    {
      slug: 'building-a-mechanical-trading-plan',
      title: 'Building a mechanical trading plan',
      summary: 'A written plan turns rules into a routine you can follow, test and review — instead of decisions made under pressure.',
      minutes: 10,
      difficulty: 'Intermediate',
      objectives: [
        'List the components every complete trading plan needs',
        'Explain why rules are written before trading, never during it',
        'Compare mechanical and discretionary approaches honestly',
        'Use a template structure to draft your own plan',
      ],
      sections: [
        {
          heading: 'Why the plan is written down',
          body: `A **trading plan** is a written document that decides, in advance and in calm conditions, everything that can be decided in advance: what you trade, when you trade, what qualifies as a setup, how much you risk, and what you do after wins, losses and quiet days. Its purpose is to move decisions from the worst moment to make them — mid-trade, money at stake, emotions loud — to the best moment: beforehand, with the evidence in front of you.

Every lesson in this stage has been quietly assembling plan components. Edge and expectancy tell you what to measure. Risk-to-reward and break-even maths set the target structure. Position sizing fixes the risk percentage. Stop placement defines invalidation. Drawdown and streak maths tell you what you must be able to survive. Sample sizes tell you how long before you may judge. The plan is where those pieces become one routine.

If it is not written down, it is not a plan; it is a mood. And moods, as the drawdown lesson showed, are exactly what losing streaks are designed to break.`,
        },
        {
          heading: 'The components checklist',
          body: `A complete plan covers at least the following. Treat this as a checklist to work through for your own approach:

- **Market and timeframe:** which pair or pairs, which chart timeframe for decisions.
- **Setup definition:** the exact conditions that qualify as a trade, stated so someone else could identify them.
- **Entry rule:** the precise trigger, such as a candle body closing beyond a level.
- **Stop rule:** where the stop goes, structurally, every time.
- **Target rule:** the ratio or level, fixed in advance.
- **Risk rule:** percentage of account risked per trade, and the sizing formula.
- **Frequency limits:** maximum trades per day, cutoff times, and what counts as a no-trade day.
- **Invalid setups:** the near-misses you explicitly refuse, such as wick-only breaks.
- **Record-keeping:** what goes in the journal for every trade and every no-trade day.
- **Review schedule:** when you assess results, and what sample size triggers a strategy review.
- **Stop-trading rules:** conditions under which you pause entirely, such as a drawdown limit or breaking your own rules repeatedly.

Notice that most of the list is about *not* trading: limits, refusals, cutoffs and pauses. That is realistic. A plan's main job is protecting the account and the process from the trader's impulses, and only secondarily finding entries.`,
        },
        {
          heading: 'Mechanical versus discretionary',
          body: `A **mechanical** plan leaves no judgement in individual trades: if the conditions are met, you take the trade at the planned size; if not, you do not. A **discretionary** approach lets the trader weigh context — news, chart feel, experience — and decide case by case.

Discretion is not automatically wrong; experienced traders use it well. But it has a measurement problem: if every trade is a unique judgement, you cannot backtest it, cannot calculate its expectancy cleanly, and cannot tell whether results came from skill or luck. For a learner, that makes improvement guesswork. Mechanical rules can be tested over hundreds of trades, which is why this Academy teaches a mechanical strategy first. Discretion, if it comes, should be added later, one defined element at a time, and tested like anything else.

The honest middle ground many traders reach: mechanical rules for entry, stop, target and size, with discretion confined to higher-level decisions made outside trading hours — for example, pausing during a major news week, if that pause is itself written into the plan in advance.`,
        },
        {
          heading: 'Reviewing the plan — on a schedule, not mid-trade',
          body: `A plan is not carved in stone, but changes follow rules too. Review on a **schedule** — for example monthly for process, and after every 50 or 100 trades for strategy statistics — never in the emotional aftermath of a single loss. At a review, ask in order:

1. Did I follow the plan? Count rule breaks honestly; they are usually the biggest leak.
2. Do the statistics still resemble the backtest and forward test, allowing for sample-size wobble?
3. Is there a *defined* change worth testing — and can I test it on historical or demo data before adopting it?

What you must not do is edit the plan mid-trade or mid-streak to make the pain stop: widening stops, skipping the next setup because the last three lost, or adding a filter that would have avoided yesterday's loss. Each such edit quietly converts a tested mechanical system into an untested discretionary one, while keeping the comforting belief that you are still following the tested version.

> Change the plan in the review meeting, test the change, then trade the new version exactly. Never change it at the chart with a position open.`,
        },
        {
          heading: 'A template you can copy',
          body: `Here is a plain structure you can copy into a document and complete for your own approach. The Sydney Breakout rules from the previous lesson would fill it in a page; yours should be similarly concise.

| Section | What to write |
| Market | Pair, timeframe, session or hours you trade |
| Setup | Exact conditions that qualify, in order |
| Entry | The trigger and the price you enter at |
| Stop | Structural placement rule |
| Target | Ratio or level, fixed in advance |
| Risk | Percentage per trade and sizing formula |
| Limits | Max trades per day, cutoff, no-trade conditions |
| Refusals | Invalid setups you will not take |
| Journal | Fields recorded for every trade and no-trade day |
| Review | Dates and sample sizes for process and strategy reviews |
| Pause rules | Drawdown or behaviour limits that stop trading |

Write it, date it, and keep old versions. When you change something after a scheduled review, note what changed and why, so your journal results can be split into "before" and "after" samples instead of blurring together.

That completes Stage 3. You now have the full measurement toolkit: edge, ratios, break-even rates, expectancy, sizing, stops, drawdowns, streaks, samples, testing and a plan to hold them together. Students who want company while practising — daily trade breakdowns, reviews and accountability — can look at the Premium community, but everything in this Academy, including the journal and tools, stays free. Either way, the work is the same: write the plan, test it honestly, and let a large sample deliver the verdict.`,
        },
      ],
      commonMistakes: [
        'Keeping the plan in your head, where it quietly rewrites itself after every loss.',
        'Editing rules mid-trade or mid-streak instead of at a scheduled review.',
        'Writing entry rules in detail but leaving risk, limits and pause rules vague.',
        'Adding discretionary tweaks one by one until the traded strategy no longer matches the tested one.',
      ],
      exercise:
        'Copy the template table into a document and complete every row for the strategy you are studying, using the Sydney Breakout rules if you have no other. Date it. Then trade it on demo for a fixed block of setups, changing nothing, and review your rule-following at the end.',
      keyTakeaways: [
        'A trading plan decides everything decidable in advance, in writing, in calm conditions.',
        'Complete plans cover setup, entry, stop, target, risk, limits, refusals, journal and reviews.',
        'Mechanical rules can be tested and measured; pure discretion cannot, which matters most for learners.',
        'Review and change the plan on a schedule with tested changes — never mid-trade.',
        'Keep dated versions so results before and after any change stay separable.',
      ],
      related: ['the-sydney-breakout-strategy', 'forward-testing-and-demo-trading', 'position-sizing-and-risk-management'],
    },
  ],
};
