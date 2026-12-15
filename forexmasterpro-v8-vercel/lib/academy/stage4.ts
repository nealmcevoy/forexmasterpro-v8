import type { Stage } from './types';

export const STAGE_4: Stage = {
  stage: 4,
  title: 'Becoming a Disciplined Trader',
  tagline: 'The strategy is the easy part. This stage is about the person executing it.',
  description:
    'Loss aversion, FOMO, revenge trading, overtrading and boredom quietly undo more trading plans than bad analysis ever does. Stage 4 is the practical, human side of trading: building systems and routines that make discipline the default, keeping an honest journal, measuring what actually matters, understanding prop firms and scams, and pulling everything together into a written plan and a 30-day demo challenge you run yourself.',
  lessons: [
    {
      slug: 'trading-psychology',
      title: 'Trading psychology: why the hard part is you',
      summary:
        'Why losses hurt more than wins please, and why discipline works better as a system than as willpower.',
      minutes: 10,
      difficulty: 'Intermediate',
      objectives: [
        'Explain loss aversion and why it distorts trading decisions',
        'Recognise the common ways emotion overrides a mechanical plan',
        'Understand why willpower alone is a fragile basis for discipline',
        'Design your trading environment so the disciplined choice is the easy choice',
      ],
      sections: [
        {
          heading: 'A plan you cannot follow is not really a plan',
          body: `By now you have the pieces of a mechanical approach: a defined setup, a stop loss, a target, a fixed amount risked per trade, and rules for when *not* to trade. On paper, executing that is simple. In practice, most traders discover that the difficult part is not understanding the rules. It is following them at the exact moment when following them feels wrong.

That moment arrives often. Price moves against your trade and every instinct says to close it early, before it gets worse. Or price runs towards your target, stalls just short of it, and you want to grab the profit before it disappears. Or you take a loss exactly as planned, and instead of accepting it as a normal cost of the strategy, you feel an urge to win it back immediately. None of this means you are weak or unsuited to trading. It means you are a normal human being whose brain was not designed for an activity where doing nothing is frequently the correct action and where good decisions regularly produce bad short-term results.

Trading psychology is simply the study of that gap: the distance between what your plan says and what you actually do when money and pride are involved. Closing that gap, even partially, is worth more than most new indicators or strategies.`,
        },
        {
          heading: 'Loss aversion: losses hurt more than wins please',
          body: `Psychologists use the term **loss aversion** for a well-documented tendency: losing a given amount feels more painful than gaining the same amount feels pleasant. Losing £50 stings more than winning £50 delights, even though the numbers are identical. Your brain treats a loss as a threat to be avoided, not as a neutral data point.

In trading, loss aversion shows up in predictable ways:

- **Cutting winners early.** A trade is in profit, and the fear of watching that profit turn into a loss becomes unbearable, so you close it for a fraction of the planned target. You have protected yourself from a painful feeling, but broken the maths your strategy depends on. A 1:2 strategy that keeps taking 1:0.5 wins needs a far higher win rate to survive.
- **Letting losers run.** A trade reaches your stop, but closing it means accepting the loss as real. Moving the stop further away postpones that pain — while quietly turning a planned −1R loss into something much bigger.
- **Avoiding valid trades after losses.** After two or three losses, taking the next signal feels like volunteering for more pain, so you skip it. If that skipped trade wins, the frustration doubles, and the next decision gets even harder.

Notice the pattern: in each case, the trader is not really managing the trade. They are managing their feelings, using the trade as the tool. The market does not know or care, but the account balance records the difference.

> A useful reframe: a planned loss is not a mistake. It is a business cost, like rent for a shop. The mistake is only ever breaking the plan.`,
        },
        {
          heading: 'Why willpower is the wrong tool',
          body: `The natural response is to promise yourself you will simply be more disciplined next time: *I will not move my stop. I will not chase. I will stick to the plan.* Sometimes that works for a day or two. Then you have a poor night's sleep, a stressful morning, a trade that nearly hits your target before reversing — and the promise quietly dissolves.

This is not a character flaw. Willpower behaves like a battery: it drains with use, with tiredness, with stress and with every decision you make during the day. Trading asks you to spend it at precisely the moments when emotions are strongest. Relying on willpower alone is like relying on holding your breath — possible briefly, hopeless as a system.

Disciplined traders, in any field, rarely have superhuman self-control. What they have is **structure**: rules decided in advance, when they were calm, that remove decisions from the heated moment. A pilot does not rely on remembering everything under pressure; they use a checklist. A surgeon does not improvise the order of an operation. The checklist is not a sign of weakness. It is how professionals make good behaviour repeatable.

For a trader, structure means things like: a written plan, a fixed risk per trade, a maximum of one trade a day, a cutoff time after which no trade is taken, a journal entry completed before any second decision is even considered. Each rule is a decision you make once, calmly, so you do not have to remake it emotionally, repeatedly.`,
        },
        {
          heading: 'Design your environment, not just your intentions',
          body: `**Environment design** means arranging your surroundings so that the disciplined action is the path of least resistance and the impulsive action takes effort. It sounds mundane, and that is exactly why it works.

Some practical examples:

- **Trade from a plan you can see.** Keep your written rules beside your screen, or open on it. In a heated moment you will not go looking for a document; it needs to already be in front of you.
- **Remove temptation from reach.** If checking your phone app leads to impulsive trades, delete the app or log out of it. If watching every tick makes you interfere, set your stop and target, then close the chart and check back later.
- **Make the journal the gatekeeper.** A rule such as "no trade is finished until it is journalled" inserts a calm, clerical task between a loss and any next decision. It is very hard to revenge-trade while you are honestly writing down what just happened.
- **Decide your stopping rules before you start.** One trade a day, a cutoff time, a maximum daily loss: these are far easier to honour if they were written down yesterday than if you invent them mid-session.
- **Trade at a consistent time and place where possible.** Routine reduces the number of fresh decisions, and fresh decisions are where emotion sneaks in.

None of this removes emotion. You will still feel the sting of a loss and the pull of a missed move. The aim is not to feel nothing; it is to make sure feelings do not get a vote on execution. Feelings are information about your state, not instructions for your next trade.

> If you take one idea from this lesson, take this: do not ask "how can I be more disciplined?" Ask "how can I make discipline easier than the alternative?"`,
        },
        {
          heading: 'An honest expectation to carry forward',
          body: `It is worth saying plainly: leveraged forex trading is high-risk, and most retail traders lose money. Psychology is a large part of why. The market offers endless opportunities to act, instant feedback, and a perfect machine for generating regret — you can always see, afterwards, the trade you *should* have taken. Against that, a mechanical plan with structural protections is not a guarantee of profit. Nothing is. It is simply the approach that gives your strategy a fair chance to produce whatever results it genuinely produces, rather than the results your worst moments produce.

The rest of this stage turns these ideas into practice: naming the specific traps (FOMO, revenge trading, overtrading), building patience, journalling honestly, measuring what matters, and assembling a daily routine and a written plan. Treat your own behaviour as part of the strategy, because it is.`,
        },
      ],
      commonMistakes: [
        'Treating a planned loss as a personal failure rather than a normal cost of the strategy',
        'Relying on promises and willpower instead of written rules and structural limits',
        'Cutting winners early and letting losers run, which quietly destroys the reward-to-risk maths',
        'Trying to eliminate emotion completely instead of removing its vote on execution',
      ],
      exercise:
        'On paper, write down the last three moments (real or imagined) where you would have been tempted to break a trading rule, and next to each one write a structural protection that would have made breaking it harder — for example, closing the chart after entry, or journalling before any further decision. Keep the list where you trade.',
      keyTakeaways: [
        'Loss aversion means losses hurt more than equal wins please, which pushes traders to cut winners and let losers run',
        'Most plan-breaking is feeling management disguised as trade management',
        'Willpower drains; structure and checklists make discipline repeatable',
        'Design your environment so the disciplined choice is the easiest choice',
        'The goal is not to feel nothing, but to stop feelings voting on execution',
      ],
      related: ['fomo-and-revenge-trading', 'overtrading-and-emotional-decisions', 'patience-and-consistency'],
    },
    {
      slug: 'fomo-and-revenge-trading',
      title: 'FOMO and revenge trading',
      summary:
        'The two urges that blow up accounts fastest — and the structural circuit-breakers that stop them.',
      minutes: 9,
      difficulty: 'Intermediate',
      objectives: [
        'Define FOMO and revenge trading and recognise their triggers',
        'Explain why chasing and "winning it back" break strategy maths',
        'Use a one-trade-a-day rule as structural protection',
        'Apply practical circuit-breakers when the urge to act appears',
      ],
      sections: [
        {
          heading: 'Two urges, one root',
          body: `**FOMO** — fear of missing out — is the urge to enter a trade because price is moving and you are not in it. The candle is large, the move looks obvious in hindsight, and sitting still feels like falling behind. **Revenge trading** is its close relative: after a loss, the urge to take another trade immediately to win the money back and restore your pride. The first is driven by greed and regret; the second by anger and embarrassment. Both share a root: the trade is being taken to fix a feeling, not because a tested setup has appeared.

Neither urge feels like recklessness from the inside. FOMO dresses itself up as opportunity: *this is clearly going up, I would be foolish to miss it.* Revenge trading dresses itself up as determination: *I know this market, I will get it back on the next move.* That is what makes them dangerous. You will rarely catch yourself thinking "I am about to do something impulsive." You will catch yourself thinking "this one is different" — which is the same thought in a smarter costume.

A useful test, whenever you feel a sudden urgency to trade outside your plan: ask whether you would take this exact trade, at this size, if you had just woken up fresh and seen it cold. If the honest answer is no, the trade is about your state, not the chart.`,
        },
        {
          heading: 'What triggers them',
          body: `Knowing your triggers lets you see the urge coming rather than discovering it after you have clicked. Common ones include:

- **Watching price move without you.** A strong move in the direction you were considering, taken by nobody, feels like money stolen from you. It is not. A missed move costs you nothing; a chased entry with no plan can cost a great deal.
- **A loss that feels unfair.** A trade that nearly reached target before reversing to your stop, or that stopped you out by a whisker before going your way, generates far more anger than an ordinary loss. The market owes you nothing for a near miss, but it certainly feels as though it does.
- **Seeing other people's wins.** Social media is a highlight reel. Other traders post their best trades, rarely their drawdowns. Comparing your full, unedited experience with someone else's edited one is a reliable FOMO generator.
- **A losing streak.** After several losses, patience feels like passivity and any action feels like progress. This is precisely when position sizes tend to creep up — the exact opposite of what the maths suggests.
- **Boredom and spare time.** An empty afternoon in front of a live chart is a trigger all by itself, which the next lesson covers in more depth.

Notice that none of these triggers contains any information about whether the next trade is a good one. They are all information about *you*.`,
        },
        {
          heading: 'Why they are so expensive',
          body: `A mechanical strategy has an edge, if it has one, only across the specific trades it defines: a particular setup, entry, stop, target and risk. A FOMO entry typically has none of these. You enter late, after much of the move has happened, with a stop placed wherever feels comfortable rather than where the setup dictates, often risking more than usual because the opportunity feels exceptional. A revenge trade is usually worse: bigger size, weaker setup, and a trader whose judgement is actively impaired by anger.

There is also a compounding effect. One impulsive loss creates a stronger urge to recover, which creates a bigger, worse trade, which creates a deeper hole. Accounts rarely die from a single planned −1R loss. They die from the afternoon where three unplanned trades each risked more than the last. The one-trade-a-day structure taught in this Academy exists largely to make that afternoon impossible: whatever happens, win or lose, the trading day is over after one trade. You cannot revenge-trade a market you have already left, and you cannot chase a move that your rules say is no longer yours to take.

> One trade a day is not a limitation on your ambition. It is a lock on the door that FOMO and revenge trading use.`,
        },
        {
          heading: 'Circuit-breakers that work in the moment',
          body: `Rules decided in advance still need a way to interrupt the urge when it arrives. Think of these as **circuit-breakers**: pre-agreed actions that break the sequence between feeling and clicking.

- **Walk away, physically.** Stand up, leave the room, make a drink, go outside for ten minutes. Urges peak and fade like waves; most impulsive trades are taken inside the first few minutes of the feeling. You do not have to defeat the urge, only outlast its peak.
- **Journal first.** Before any further decision, write the journal entry for the trade that just finished — setup, levels, result in R, whether you followed the plan, and honestly, how you feel. Writing converts a hot emotion into a cool record. If, after journalling and a break, a valid setup appears within your rules, that is a different matter from clicking in anger.
- **Say the rule out loud.** It sounds silly and it works: "My plan allows one trade today, and I have taken it." Hearing your own voice state the rule recruits a calmer part of your brain than the one generating the urge.
- **Shrink the decision.** If you cannot resist watching, watch on demo, or mark up what you *would* have done and review it tomorrow. You get the engagement without the exposure.
- **Close the platform.** Logging out is a small friction, and small frictions are surprisingly powerful. Every extra step between urge and execution is a chance for the calmer you to intervene.

If you do break a rule — and most traders do, at some point — treat it as data, not disgrace. Journal it honestly, note the trigger, and strengthen the circuit-breaker that failed. Shame leads to hiding, hiding leads to repeating. A calm review leads to a better system.`,
        },
      ],
      commonMistakes: [
        'Chasing a move that has already happened, entering late with no defined stop or target',
        'Increasing position size after a loss to "win it back" faster',
        'Treating a near miss as the market owing you a win on the next trade',
        'Comparing your unedited results with other traders\' highlight reels on social media',
      ],
      exercise:
        'Write your personal circuit-breaker list: three specific actions you will take, in order, the moment you feel an urge to trade outside your plan (for example: stand up, journal the last trade, leave the room for ten minutes). Put the list where you can see it while trading, and practise it once on demo even when you do not need it.',
      keyTakeaways: [
        'FOMO and revenge trading are trades taken to fix a feeling, not because a setup appeared',
        'Triggers such as near misses, losing streaks and other people\'s wins say nothing about the next trade\'s quality',
        'Impulsive trades compound: each one makes the next urge stronger and the size bigger',
        'One trade a day is structural protection that makes the worst afternoons impossible',
        'Circuit-breakers — walking away, journalling first, logging out — interrupt the urge before it becomes a click',
      ],
      related: ['trading-psychology', 'overtrading-and-emotional-decisions', 'keeping-a-trading-journal'],
    },
    {
      slug: 'overtrading-and-emotional-decisions',
      title: 'Overtrading and emotional decision-making',
      summary:
        'Boredom, screen-watching and decision fatigue quietly multiply your trades and shrink your edge.',
      minutes: 9,
      difficulty: 'Intermediate',
      objectives: [
        'Recognise overtrading and its less obvious forms',
        'Explain how boredom and constant screen-watching create trades',
        'Understand decision fatigue and why late decisions are worse decisions',
        'Use pre-commitment and a state check to protect your plan',
      ],
      sections: [
        {
          heading: 'More trades is not more progress',
          body: `**Overtrading** means taking more trades than your strategy actually offers — lowering your standards until almost any movement looks like a setup. It is one of the most common ways traders turn a potentially workable approach into a losing one, because every extra, weaker trade dilutes whatever edge the real setups had, while paying the spread and risking real money each time.

Overtrading rarely announces itself. It creeps. A strategy that produces one good setup a day starts producing "nearly" setups. A timeframe you never planned to use starts looking interesting. A pair you know nothing about is moving, and moving feels like opportunity. Before long you are trading all day, exhausted, and unable to say which of your trades were actually part of the plan.

There is a simple diagnostic: if you cannot point to the written rule that authorised a trade, it was probably overtrading. A mechanical plan is, among other things, a rationing system for your attention and your risk. Trading outside it is not extra effort; it is extra exposure.`,
        },
        {
          heading: 'Boredom: the quiet trade generator',
          body: `Not all emotional trading is dramatic. A great deal of it is simply boredom. Trading, done properly, involves long stretches of waiting: waiting for your session, waiting for a break, waiting for confirmation, and on no-trade days, waiting for tomorrow. Waiting feels unproductive, especially if you have set aside time to "trade" and nothing is happening. The chart, meanwhile, is always moving, always offering *something* that could be interpreted as a signal.

So the bored trader starts manufacturing activity. They drop to a lower timeframe, where there is always a pattern. They widen their definition of a setup until it fits whatever is in front of them. They take a trade "just to be involved". Each of these feels harmless — small size, just this once — but they add up to a second, untested strategy running alongside the real one, usually with worse results and no records.

The antidote is to give waiting a job. Review yesterday's journal entry. Update your statistics. Study one historical example of your setup on the chart. Read a lesson. If there is genuinely nothing to do, close the platform and go and do something else with your day. A trader who can leave a quiet market alone has a genuine skill, and it is one the market rewards by leaving their account intact.

> If you are trading because you are bored, the market is providing your entertainment and charging you for it.`,
        },
        {
          heading: 'The screen-watching trap',
          body: `Closely related is the habit of watching every tick of an open trade. On a one-minute view, price jitters constantly, and every jitter feels meaningful: a small push against you looks like the start of a reversal; a small push for you looks like a reason to add or to grab profit early. In reality, most of that movement is noise your plan already accounted for when it placed the stop where it did.

Watching closely also changes your relationship with the trade. The longer you stare, the more the outcome feels like a verdict on you, and the stronger the urge to intervene — to move the stop, close early, or double down. Traders who set their stop and target and then walk away often follow their plan far better than traders with superior analysis who watch every candle.

Practical options: check the trade at set intervals rather than continuously; use price alerts instead of a live chart; or, if your plan genuinely requires no management after entry, close the platform entirely and review the result later. The trade will do what it does with or without an audience.`,
        },
        {
          heading: 'Decision fatigue and checking your state',
          body: `Every decision you make during a day draws on the same limited supply of attention and self-control. Psychologists call the resulting decline **decision fatigue**: as decisions accumulate, people become more impulsive, more likely to take the easy option, and less able to weigh consequences. A trader who has spent six hours watching charts, second-guessing entries and debating exits is, by the afternoon, a measurably worse decision-maker than the one who sat down in the morning — while usually feeling just as confident.

This is another quiet advantage of a one-trade-a-day approach with a cutoff time. The number of decisions is small, they are made early and fresh, and the rest of the day is protected from your tiredest self.

**Pre-commitment** ties all of this together: deciding in advance, in writing, what you will and will not do, so that in-the-moment feelings have less to negotiate with. Your plan, your checklist and your cutoff are pre-commitments. So is a simple **state check** before trading. Before your session, honestly rate a few basics:

- Did I sleep reasonably well?
- Am I calm, or am I already frustrated, rushed or distracted?
- Am I trading to follow a plan, or to fix a feeling — boredom, a loss, a bill?
- Would I be comfortable if today is a no-trade day?

If the answers are poor, the disciplined options include trading on demo, reducing size within your plan's rules, or not trading at all. Skipping a day because you are unfit to trade is not weakness; professional athletes and pilots make exactly that call. The market will be there tomorrow. Your capital, if you protect it, will be too.`,
        },
      ],
      commonMistakes: [
        'Lowering setup standards until almost any movement qualifies as a trade',
        'Trading from boredom, or dropping to lower timeframes to manufacture activity',
        'Watching every tick and intervening in trades the plan said to leave alone',
        'Making your biggest decisions late in a long session, when decision fatigue is at its worst',
      ],
      exercise:
        'For your next five demo sessions, complete a two-minute state check before you start: sleep, mood, reason for trading today, and whether you accept a possible no-trade day. Note it in your journal, and afterwards compare how well you followed your plan on good-state days versus poor-state days.',
      keyTakeaways: [
        'Overtrading dilutes your edge with weaker, unauthorised trades',
        'Boredom manufactures trades; give waiting a job or leave the screen',
        'Watching every tick invites intervention in trades that need none',
        'Decision fatigue makes late, tired decisions worse — fewer, earlier decisions protect you',
        'Pre-commitment and a pre-session state check keep feelings from negotiating with your plan',
      ],
      related: ['fomo-and-revenge-trading', 'patience-and-consistency', 'a-daily-trading-routine'],
    },
    {
      slug: 'patience-and-consistency',
      title: 'Patience and consistency',
      summary:
        'Why no-trade days are correct trades, why boring is good, and how to judge yourself on process, not results.',
      minutes: 8,
      difficulty: 'Beginner',
      objectives: [
        'Explain why a no-trade day can be a fully correct outcome',
        'Distinguish consistency of process from consistency of results',
        'Understand why a good strategy can feel boring and still lose for stretches',
        'Judge performance over a meaningful sample rather than trade by trade',
      ],
      sections: [
        {
          heading: 'The trade you correctly did not take',
          body: `New traders often measure a day by whether they traded. No trade feels like a wasted day, or worse, like cowardice. A mechanical approach asks you to flip that judgement completely: a day where your setup never appeared and you took no trade is a **correct day**, executed exactly as planned. You have protected your capital, followed your rules, and kept yourself available for the day the setup does appear.

Consider the Sydney Breakout approach from Stage 3: if the range has not broken with a confirmed candle close by the 12:00 UK cutoff, it is a no-trade day. That rule will regularly leave you watching price move later in the day without you. Sometimes it will move a long way. That is not evidence the rule is wrong; it is the known cost of a filter that also keeps you out of plenty of poor trades. Judging the rule by the one move you missed, while ignoring all the choppy afternoons it saved you from, is how good rules get abandoned.

Try recording no-trade days in your journal with the same care as trades: date, what the market did, why no trade qualified, and a tick for "plan followed". Over weeks, that record becomes proof that patience is something you *do*, not something that merely happens to you.`,
        },
        {
          heading: 'Consistency of process, not of results',
          body: `Here is an uncomfortable truth about any strategy with a win rate below 100% — which is to say, every real strategy: **results will be inconsistent even when your process is perfect.** A strategy that wins around 44% of the time at 1:2, like the backtest example from Stage 3, will produce winning weeks, losing weeks, and losing months, all while being executed flawlessly. The sequence of wins and losses is largely luck in the short run; the quality of your execution is not.

This means there are two different kinds of consistency, and only one is under your control:

- **Consistency of results** — winning every day or every week. Nobody can promise you this, and anyone who does is selling something.
- **Consistency of process** — taking only your setups, risking your planned amount, placing stops and targets where the plan says, journalling honestly. This is entirely yours to control.

Traders get into trouble when they demand the first kind and sacrifice the second to chase it: forcing trades to "finish the week green", doubling size to recover a losing month, abandoning a strategy after five losses. Judge yourself, day by day, on process. Judge the strategy, over a large sample, on results. Mixing those two judgements up is a reliable route to misery.`,
        },
        {
          heading: 'Boring is good',
          body: `A well-run mechanical approach is, frankly, boring. Same pair, same session, same checks, same risk, most days ending with either one trade or none. There is very little drama, and what drama exists is mostly waiting. New traders sometimes interpret that boredom as a sign they are doing something wrong — surely real trading is fast, varied and exciting?

Usually the opposite is true. Excitement in trading tends to correlate with oversized risk, constant activity and emotional decision-making: precisely the ingredients of blown accounts. The traders who last tend to describe their work the way a careful shopkeeper would: routine, repetitive, occasionally tedious, and sustainable. If your trading feels like a casino, something has gone wrong. If it feels like a checklist, you are probably doing it right.

Boredom is also information. When the urge for excitement appears, it is worth asking what you actually want: a better strategy, or a stronger feeling? Those are very different requests, and only one of them belongs in a trading plan.`,
        },
        {
          heading: 'Small samples lie to you',
          body: `Patience is hardest when results are poor, and poor results over a handful of trades feel far more meaningful than they are. Five losses in a row feels like proof a strategy is broken. In Stage 3 you saw the maths: at a 44% win rate, five losses in a row starting at any given trade has a probability of about 5.5%, and across a few hundred trades such runs are expected several times. They are not a verdict. They are weather.

The same applies in the other direction. A run of wins does not prove you have cracked the market, and it is a dangerous moment to increase size. Our own live diary, shared after the fact, currently stands at 11 trades — far too small a sample to prove anything, and we say so whenever we mention it. Hold your own results to the same standard.

So set your review points in advance: for example, assess your execution weekly, but only assess the strategy's results after a meaningful number of trades, such as 50 to 100, taken exactly as planned. Between review points, your job is simply to execute and record. Patience, in the end, is not a personality trait some traders are born with. It is what happens when the rules, the routine and the review schedule leave impatience with nothing useful to do.`,
        },
      ],
      commonMistakes: [
        'Treating a no-trade day as failure and forcing a trade to feel productive',
        'Demanding consistent daily profits and breaking the process to chase them',
        'Abandoning or changing a strategy after a handful of losses',
        'Increasing size after a short winning run, as if a small sample proved an edge',
      ],
      exercise:
        'For the next two weeks on demo, journal every day including no-trade days, marking each day simply "plan followed: yes or no". At the end, count your process score separately from your profit or loss, and notice how different the two judgements feel.',
      keyTakeaways: [
        'A no-trade day executed to plan is a correct day, not a wasted one',
        'You control consistency of process; consistency of results is not on offer',
        'Boring, routine trading is usually a sign of a healthy approach',
        'Losing and winning streaks are expected within a sound strategy — small samples prove little',
        'Review execution weekly, but judge strategy results only over a large sample',
      ],
      related: ['trading-psychology', 'overtrading-and-emotional-decisions', 'measuring-your-performance'],
    },
    {
      slug: 'keeping-a-trading-journal',
      title: 'Keeping a trading journal',
      summary:
        'What to record for every trade, how to review it weekly, and why honesty is the whole point.',
      minutes: 9,
      difficulty: 'Beginner',
      objectives: [
        'List the essential fields to record for every trade and no-trade day',
        'Record results in R so trades of different sizes can be compared fairly',
        'Run a short weekly review that turns records into improvements',
        'Journal honestly, including mistakes and emotions',
      ],
      sections: [
        {
          heading: 'Your memory is not a journal',
          body: `Ask a trader how their strategy is performing and, without records, you will get a story rather than an answer. Memory is a biased editor: it keeps the dramatic wins, softens the losses, forgets the impulsive trades entirely, and quietly rewrites near misses into "I knew that would happen". A trading journal exists to replace that story with evidence.

A journal is not bureaucracy. It is the tool that lets you answer the questions that actually matter. Is my strategy, executed as planned, making or losing money over a meaningful sample? Where do I break my rules, and what triggers it? Are my losses the planned −1R kind, or the unplanned, oversized kind? Without records, those questions are unanswerable, and every change you make to your approach is a guess. With records, improvement becomes a matter of reading your own data.

You do not need anything elaborate to start. A notebook works. A spreadsheet works. This site also has a [[link:/journal|free journal]] you can use. What matters is not the tool but the habit: every trade, and every no-trade day, recorded the same way, ideally immediately after the event while the details are still true.`,
        },
        {
          heading: 'What to record',
          body: `Keep the fields consistent, so entries can be compared and totalled. For each trade, record at minimum:

- **Date and setup.** Which strategy and setup this was, in your plan's own terms — for example, "Sydney Breakout, long, confirmed 5-minute close above the range".
- **Entry, stop and target.** The actual prices, not the ones you meant to use. If they differ from the plan, that difference is valuable information.
- **Amount risked and position size.** So you can check your sizing maths later.
- **Result in R.** Express the outcome as a multiple of what you risked: a full planned loss is −1R, a 1:2 win is +2R, a trade closed early for half the target might be +1R. Recording in R, rather than only in pounds, lets you compare trades fairly even if your account size changes, and it connects directly to expectancy.
- **Plan followed?** A simple yes or no, with a note if no: what rule was broken, and why.
- **Emotion and state.** One honest line. "Calm." "Annoyed after yesterday's loss, wanted to win it back." "Bored, nearly took a second trade." This field feels soft and turns out to be where the patterns hide.
- **Screenshot.** A chart image showing the setup, entry, stop and target. Weeks later, a screenshot tells the truth in a way your memory will not.

For no-trade days, a single line is enough: the date, why no trade qualified, and whether you followed the plan by staying out. Those lines matter. A month of them is evidence of patience, and they stop you rewriting history as "I never get any setups".

> Record the trade you actually took, not the trade you wish you had taken. The gap between the two is where your improvement lives.`,
        },
        {
          heading: 'Honesty is the whole point',
          body: `A journal only works if it is honest, and honesty is harder than it sounds. The temptation is to skip journalling the embarrassing trades — the impulsive one, the oversized one, the one that broke every rule. But those are precisely the entries you most need, because they are the ones costing you money. A journal containing only your respectable trades will tell you your strategy is fine while your account disagrees.

Two habits help. First, journal immediately, before the result has had time to be reinterpreted. The entry for a trade should ideally be started before or as you enter, with the outcome added when it closes. Second, separate the verdicts: a trade can lose money and still be a good trade (plan followed, −1R), and a trade can make money and still be a bad trade (rules broken, lucky). Mark both dimensions honestly. If you only praise profitable trades, you will train yourself to repeat lucky rule-breaking until the luck runs out.

Nobody else needs to see your journal. It is not a performance. Its only audience is the future you, trying to work out what to fix. Write for that reader, kindly but truthfully.`,
        },
        {
          heading: 'The weekly review',
          body: `Records that are never read are just storage. Once a week — many traders use the weekend, when markets are closed and emotions have cooled — spend twenty or thirty minutes reviewing the week's entries. You are looking for patterns, not reliving individual trades.

A simple structure:

1. **Totals.** How many trades, how many no-trade days, total result in R, and your plan-adherence rate: the percentage of days you followed the plan exactly.
2. **Rule breaks.** List every "plan followed: no" entry. What triggered each one? Is there a common thread — a time of day, a preceding loss, boredom, tiredness?
3. **Screenshots.** Flick through the week's charts. Do the setups genuinely look like your plan's setup, or have your standards drifted?
4. **One improvement.** Choose a single, specific change for next week — not five. "Journal before checking the result" is an improvement. "Be more disciplined" is a wish.

Over months, these reviews compound. You will start to see your real win rate, your real average win and loss, and your real behaviour under pressure. That is the raw material for the next lesson, on measuring performance properly — and it is something no course, indicator or signal seller can give you, because it is about *your* trading, not trading in general.`,
        },
      ],
      commonMistakes: [
        'Journalling only the respectable trades and quietly skipping the embarrassing ones',
        'Recording profit in pounds but not the result in R, making trades hard to compare',
        'Writing entries days later, after memory has edited what happened',
        'Keeping records but never reviewing them, so patterns stay invisible',
      ],
      exercise:
        'Set up your journal — notebook, spreadsheet, or the free journal on this site — with the fields from this lesson as headings. Then backfill it with your most recent five demo trades or no-trade days, as honestly as you can, including a plan-followed yes or no for each.',
      keyTakeaways: [
        'Memory edits your trading history; a journal replaces stories with evidence',
        'Record setup, entry, stop, target, risk, result in R, plan followed, emotion and a screenshot',
        'Journal no-trade days too — they are evidence of patience and plan adherence',
        'A losing trade can be a good trade and a winning trade can be a bad one; record both verdicts',
        'Review weekly for patterns and choose one specific improvement at a time',
      ],
      related: ['measuring-your-performance', 'building-a-mechanical-trading-plan', 'a-daily-trading-routine'],
    },
    {
      slug: 'measuring-your-performance',
      title: 'Measuring your performance',
      summary:
        'The metrics that tell the truth about your trading — and the popular ones that mislead.',
      minutes: 10,
      difficulty: 'Intermediate',
      objectives: [
        'Calculate expectancy, average R and plan adherence from journal data',
        'Explain why win rate and money made, on their own, mislead',
        'Understand maximum drawdown and why it matters for survival',
        'Set a sensible review cadence for execution and for strategy results',
      ],
      sections: [
        {
          heading: 'Measure what you can act on',
          body: `Once you are journalling, the next question is what to do with the numbers. Traders love statistics, but not all statistics are equally honest. Some tell you whether your approach has an edge and whether you are executing it. Others mostly tell you how you feel, dressed up as data. This lesson separates the two.

Everything here builds on Stage 3: **R** is the amount you risked on a trade, so results are expressed as multiples of risk. A planned loss is −1R; a win at 1:2 is +2R. Measuring in R strips out account size and position size, leaving the quality of the strategy and your execution visible. It is the single most useful habit in performance measurement.`,
        },
        {
          heading: 'The metrics that matter',
          body: `- **Expectancy.** Your average result per trade, in R: (win rate × average win) − (loss rate × average loss). Positive expectancy means the approach, as you execute it, makes money on average per trade before costs. This is the headline number. The Sydney Breakout backtest from Stage 3, for reference, came out at about +0.31R per trade before costs — 99 wins and 128 losses from 227 trades — and even that is a backtest, not a promise.
- **Average win and average loss in R.** These show whether your reward-to-risk is surviving contact with reality. If your plan targets +2R but your average win is +0.8R, you are probably cutting winners early.
- **Win rate.** Useful, but only alongside average win and loss. A 70% win rate can lose money if wins are small and losses large; a 40% win rate can make money at 1:2, since break-even at 1:2 is only about 33.3%.
- **Maximum drawdown.** The largest fall from a peak to a later trough, in R or as a percentage of account. Drawdown measures pain and survival: it tells you the worst stretch you had to endure, and whether your risk per trade lets you withstand a normal bad run. Remember the recovery maths from Stage 3 — lose 25% of an account and you need +33.3% just to get back; lose 50% and you need +100%.
- **Plan adherence percentage.** The share of trades and days where you followed your plan exactly. This is the metric most fully under your control, and often the first one to fix. A strategy cannot be judged until adherence is high, because until then you are not really trading the strategy.`,
        },
        {
          heading: 'A worked mini-example',
          body: `The numbers below are invented for illustration — they are not anyone's real results. Suppose your journal shows 40 demo trades taken over two months:

| Metric | Value |
| Trades taken | 40 |
| Wins / losses | 18 / 22 |
| Win rate | 45% |
| Average win | +1.9R |
| Average loss | −1.0R |
| Total result | +12.2R |
| Expectancy per trade | +0.31R |
| Maximum drawdown | −6R peak to trough |
| Plan adherence | 36 of 40 trades (90%) |

Check the arithmetic: 18 wins at an average of +1.9R gives +34.2R; 22 losses at −1.0R gives −22R; the total is +12.2R across 40 trades, which is +0.305R per trade, roughly +0.31R. Expectancy tells the same story: 0.45 × 1.9 − 0.55 × 1.0 = 0.855 − 0.55 = +0.305R.

How should you read this? Encouragingly, but carefully. The average win of +1.9R is close to a 1:2 target, suggesting winners are mostly being left alone. Adherence at 90% is decent, though the four rule-breaking trades deserve a look — are they inside those numbers, flattering or damaging them? The −6R drawdown is a reminder that even a positive-expectancy stretch contains a painful patch; at 1% risk per trade that is roughly a 6% account fall, uncomfortable but survivable. And 40 trades is still a small sample: the true expectancy could be meaningfully higher or lower. The correct conclusion is not "I have an edge" but "this is worth continuing to test, exactly as planned, to a larger sample".`,
        },
        {
          heading: 'Metrics that mislead',
          body: `Some popular numbers feel informative while quietly deceiving you:

- **Money made, on its own.** £500 profit means one thing on a £1,000 account risking 5% a trade and quite another on a £50,000 account risking 0.5%. Without R and risk, money figures mostly measure account size and bravado.
- **Win rate, on its own.** As shown above, it says nothing without average win and loss. Chasing a high win rate often pushes traders to take tiny profits and huge losses — the exact shape that eventually blows up.
- **Best trade and longest winning streak.** These are entertainment, not evidence. They describe your luckiest moments, not your typical ones.
- **Daily or weekly profit targets.** A target like "make £100 a day" pressures you to force trades on days the market offers nothing, and to keep trading after a good trade to reach an arbitrary number. Process targets — plan followed, journal complete — do not have this defect.
- **Comparison with other traders.** Different account sizes, risks, strategies and honesty levels make comparisons meaningless, quite apart from the highlight-reel problem.

None of these numbers is forbidden; just never let them stand alone, and never let them overrule expectancy, drawdown and adherence.`,
        },
        {
          heading: 'A sensible review cadence',
          body: `Different questions deserve different timescales. Review **execution** weekly: adherence, rule breaks, journal completeness, state checks. These are within your control and respond quickly to attention. Review **strategy results** over larger samples — after 50 to 100 trades taken as planned, and then periodically — because expectancy estimates from small samples swing wildly. Changing strategy parameters every fortnight in response to noise is a way of fitting your plan to the recent past, which rarely helps with the future.

One final caution: all of these metrics describe the past, including backtests. Costs such as spreads, slippage and your own imperfect execution will make live results worse than tidy calculations. Measure honestly, include costs where you can, and treat positive numbers as a reason to continue carefully — never as a guarantee. Most retail traders lose money; the purpose of measurement is to find out, truthfully and early, which side of that line your current approach is on, while the stakes are still demo-sized.`,
        },
      ],
      commonMistakes: [
        'Judging performance by win rate or money made alone, without R and risk',
        'Drawing firm conclusions from a handful of trades',
        'Setting daily profit targets that pressure you into forcing trades',
        'Changing strategy rules after every short losing run instead of at planned review points',
      ],
      exercise:
        'Using your journal (or invented practice numbers clearly labelled as such), calculate your win rate, average win and average loss in R, expectancy per trade, and plan adherence percentage. Write one sentence on what each number suggests, and one sentence on why the sample size does or does not let you trust it yet.',
      keyTakeaways: [
        'Expectancy in R per trade is the headline metric; win rate only means something beside average win and loss',
        'Maximum drawdown measures the worst stretch you must be able to survive',
        'Plan adherence is the metric most under your control — fix it before judging the strategy',
        'Money made, best trades and daily profit targets mislead when used alone',
        'Review execution weekly; judge strategy results only over 50 to 100 trades or more',
      ],
      related: ['keeping-a-trading-journal', 'patience-and-consistency', 'your-plan-and-the-30-day-demo-challenge'],
    },
    {
      slug: 'a-daily-trading-routine',
      title: 'A daily trading routine',
      summary:
        'A before, during and after structure for one-trade-a-day trading that fits around a job and a life.',
      minutes: 8,
      difficulty: 'Beginner',
      objectives: [
        'Build a before, during and after routine around a one-trade-a-day approach',
        'Use a short checklist and a cutoff time to protect discipline',
        'Complete an end-of-day review in a few minutes',
        'Fit trading around work and family without it taking over the day',
      ],
      sections: [
        {
          heading: 'Routine is discipline made automatic',
          body: `A routine turns good intentions into a sequence you barely have to think about. That matters because thinking, in the moment, is where emotion negotiates. If the steps are always the same — same preparation, same checklist, same cutoff, same review — then each day asks very little of your willpower, and deviations stand out clearly when they happen.

The routine below is built around a one-trade-a-day approach such as the Sydney Breakout from Stage 3, but the shape works for any mechanical plan: prepare, execute only if the setup appears, then review and stop. Adapt the times to your life; keep the structure intact.`,
        },
        {
          heading: 'Before: prepare while you are calm',
          body: `Preparation happens before any trade is possible, which is exactly why it works — decisions made now are made by your calmest self.

- **Check your state.** Sleep, mood, distractions. If you are unfit to trade today, deciding that now is a success, not a failure.
- **Mark your levels.** For the Sydney Breakout, draw the Sydney session high and low to form the range. Do this the same way every day, using the same session definition from your plan.
- **Check the calendar.** Note any major scheduled news that your plan says to be aware of, so a sudden spike does not surprise you into improvising.
- **Confirm your risk.** Know today's risk amount and how you will size the position for whatever stop distance the setup gives. Working this out mid-trade, under pressure, is how sizing errors happen.
- **Read your rules.** Thirty seconds with your written plan, especially the parts you have broken recently. Pilots with thousands of hours still read the checklist.

If you trade before work, this whole stage can take ten minutes. The point is not length; it is that nothing important is left to be invented later.`,
        },
        {
          heading: 'During: execute, or correctly do nothing',
          body: `During the session, your job narrows to two possibilities: your setup appears and you execute it exactly as planned, or it does not and you do nothing. Both are successful outcomes.

For the Sydney Breakout, that means waiting for a 5-minute candle to close outside the range with a body break — not merely a wick poking through. If confirmation comes, you enter according to your plan, place the stop at the most recent defined swing back inside the range, set the 1:2 target, and then leave the trade alone. A retracement back inside the range after confirmation does not cancel the trade; your plan already decided that, so you do not have to re-decide it while watching price wobble.

The **cutoff** is the other half of the structure: if the range has not broken by 12:00 UK time, it is a no-trade day. No exceptions for "it looks like it is about to go". A cutoff converts an endless day of hoping into a bounded session with an end. After the cutoff, or after your one trade is taken, the platform closes. Whatever the market does next is, by design, not your concern.

> The cutoff is not there because trades after midday are always bad. It is there so that your trading day has an ending you decided in advance.`,
        },
        {
          heading: 'After: review, record, and actually stop',
          body: `The end-of-day review takes five minutes and pays for itself many times over. Complete the journal entry: setup, entry, stop, target, result in R, plan followed yes or no, one honest line about your state, and a screenshot. On a no-trade day, record why no trade qualified and tick the plan-followed box for staying out.

Then ask three quick questions. Did I follow the plan? If not, what triggered the deviation? Is there anything to adjust in tomorrow's preparation — not the strategy, just the preparation? Write the answers down, close everything, and let the day be finished. Checking the chart again in the evening "just to see" reopens emotional accounts you had already settled, and it trains the habit of never quite being done.

Fitting this around a job is mostly a matter of choosing a session your life can actually sustain. A routine that requires you to be at a screen at an impossible hour will be abandoned within a fortnight, and abandoned routines protect nobody. If your mornings are chaos, practise on demo at the times you *can* manage, and be honest about whether live trading fits your current schedule at all. Trading is supposed to serve your life, not colonise it. A small, sustainable routine executed consistently will teach you more — and cost you less — than an ambitious one you follow only on your best days.`,
        },
      ],
      commonMistakes: [
        'Skipping preparation and inventing levels, risk and rules mid-session',
        'Ignoring the cutoff because a move looks imminent',
        'Interfering with a trade after entry instead of leaving stop and target as planned',
        'Reopening charts in the evening and never letting the trading day end',
      ],
      exercise:
        'Write your own before, during and after checklist on one page, with times that fit your actual schedule, including your cutoff and your end-of-day review. Run it for five demo days exactly as written, and note any step that proves unrealistic so you can adjust the routine — once, deliberately — rather than abandoning it.',
      keyTakeaways: [
        'A fixed routine makes discipline automatic and deviations obvious',
        'Prepare levels, risk and state of mind before any trade is possible',
        'During the session there are only two correct outcomes: execute the setup, or do nothing',
        'A cutoff such as 12:00 UK time gives your trading day a decided ending',
        'A five-minute review and journal entry closes the day properly',
      ],
      related: ['keeping-a-trading-journal', 'the-sydney-breakout-strategy', 'your-plan-and-the-30-day-demo-challenge'],
    },
    {
      slug: 'prop-firms-and-their-risks',
      title: 'Prop firms and their risks',
      summary:
        'How funded-account challenges really work, where the traps are, and why drawdown discipline comes first.',
      minutes: 10,
      difficulty: 'Intermediate',
      objectives: [
        'Explain how prop firm challenges and evaluation fees work',
        'Distinguish daily and overall drawdown, and trailing from static limits',
        'Identify payout conditions and other terms that decide whether a pass is worth anything',
        'Understand why most challengers fail, and the risk that a firm itself fails',
      ],
      sections: [
        {
          heading: 'What a prop firm challenge is',
          body: `A **proprietary trading firm**, usually shortened to **prop firm**, is a company that lets traders trade with the firm's capital in exchange for a share of the profits. In the retail forex world, this usually takes the form of a **challenge** or evaluation: you pay a fee, trade a demo-style account under strict rules, and if you hit a profit target without breaking those rules, you are offered a "funded" account and a percentage of any profits you make on it.

The appeal is obvious. Instead of needing a large account of your own, a relatively small fee appears to unlock a much larger one. For a trader with a genuinely tested edge and excellent discipline, that can be a legitimate route. But the model has a second side that marketing tends to underplay: the firm collects fees from every challenger, while only a minority pass and fewer still reach sustained payouts. Whether any individual firm is fair or not, you should understand that your fee is, for the firm, revenue — and that the rules are designed to protect the firm first.

This lesson explains the mechanics and the risks in general terms. It does not recommend any firm, because the right question is not "which firm?" but "am I ready, and do I understand exactly what I am agreeing to?"`,
        },
        {
          heading: 'The rules that decide everything: drawdown limits',
          body: `Challenges are won or lost less on profit targets than on **drawdown limits** — the maximum loss you are allowed before the account is failed. Two limits usually apply at once:

- **Daily drawdown limit.** The most you may lose in a single day, often calculated from the day's starting balance or equity. Breach it, even briefly, and the challenge ends.
- **Overall (maximum) drawdown limit.** The most you may lose in total from the starting balance, or in some models from your highest balance.

That last distinction matters enormously. With a **static** overall limit, the floor never moves: on an illustrative £100,000 account with a 10% static limit, you fail if equity falls below £90,000, however high it climbed first. With a **trailing** limit, the floor rises as your equity makes new highs. On the same illustrative account, if equity reaches £105,000, a 10% trailing floor might rise to £94,500 — meaning a fall back towards your starting balance could now fail you, even though you never went below where you began. Trailing limits punish give-back and reward locking in gains; static limits are more forgiving of normal fluctuation. Neither is automatically unfair, but confusing one for the other is an expensive misunderstanding.

Other rules to read before paying anything include: the profit target and any time limit, minimum trading days, whether overnight or weekend holding is allowed, news-trading restrictions, maximum position size or leverage, and which instruments are permitted. Every rule is a way to fail, so every rule needs to be understood before the fee is paid, not discovered afterwards.`,
        },
        {
          heading: 'Payouts, fees, and why most challengers fail',
          body: `Passing an evaluation is not the same as being paid. Funded accounts typically have **payout conditions**: a profit split in the firm's favour or yours, a minimum number of profitable days, consistency rules that cap how much of your total profit can come from a single day, withdrawal schedules, and the same drawdown limits continuing to apply. Breach a limit on a funded account and you generally lose the account, however much you had made. Read the payout terms with the same care as the challenge rules; a generous headline split means little if the conditions make withdrawals rare.

Why do most challengers fail? The honest answer is mostly the subjects of this stage. The profit target tempts traders to risk too much per trade, so a normal losing streak breaches the drawdown limit. The fee creates pressure to "get value" by trading constantly. A near-pass creates revenge trading. And many challengers simply have no tested edge at all — they are paying for an examination in a subject they have not studied. Add the pressure of a deadline, where one exists, and behaviour deteriorates further.

There is also **firm risk** itself. A prop firm is a business; businesses can change terms, delay or refuse payouts in disputes, or close altogether. Your fee, and any unpaid profits, depend on that business continuing and honouring its agreements. This is very different from holding your own money with a regulated broker, and it is a risk to weigh with open eyes, especially before paying larger fees or relying on a firm for income.`,
        },
        {
          heading: 'Practise the discipline before paying for the exam',
          body: `The sensible sequence is unglamorous. First, build a strategy you have backtested and traded on demo, with a journal proving you can follow it. Second, impose challenge-style rules on your own demo account for free: set a daily loss limit and an overall drawdown limit, and treat breaching either as a failed challenge, resetting and starting again. If you cannot respect a 5% daily limit when nothing is at stake, a paid fee will not improve your discipline; it will only add pressure to the same behaviour.

Third, do the maths on fees. Repeated challenge fees are a real cost that must be recovered from payouts before you are ahead. If you find yourself buying attempt after attempt, that is information: the edge, the risk sizing, or the discipline is not ready yet, and further fees are tuition paid to the wrong teacher.

> A prop firm challenge does not test whether you can make money in a good week. It tests whether your worst week stays inside strict limits. Train for the worst week.`,
        },
      ],
      commonMistakes: [
        'Paying for a challenge before proving an edge and discipline on demo',
        'Confusing trailing and static drawdown limits, or forgetting the daily limit',
        'Risking so much per trade that a normal losing streak breaches the limits',
        'Reading the profit target and split but not the payout conditions and firm risk',
      ],
      exercise:
        'On a demo account, set yourself a mock challenge: a profit target, a daily loss limit and an overall drawdown limit, written down in advance. Trade your normal plan for at least two weeks and record honestly whether you would have passed, failed, or broken a rule — and what that tells you about readiness.',
      keyTakeaways: [
        'A challenge fee buys an evaluation under strict rules, not a funded account',
        'Daily and overall drawdown limits, static or trailing, decide most outcomes',
        'Payout conditions and the firm\'s own survival are risks separate from your trading',
        'Most challengers fail through over-risking, pressure and having no tested edge',
        'Practise drawdown discipline free on demo before paying anyone for the exam',
      ],
      related: ['measuring-your-performance', 'why-traders-fail-and-recognising-scams', 'drawdown-and-losing-streaks'],
    },
    {
      slug: 'why-traders-fail-and-recognising-scams',
      title: 'Why traders fail, and recognising scams',
      summary:
        'The ordinary reasons most traders lose money, the red flags of trading scams, and how to check who you are dealing with.',
      minutes: 10,
      difficulty: 'Beginner',
      objectives: [
        'Identify the common, ordinary causes of trader failure',
        'Recognise the red flags of trading scams and dishonest marketing',
        'Check whether a UK financial firm is authorised using the FCA register',
        'Explain why this Academy teaches a method instead of selling signals',
      ],
      sections: [
        {
          heading: 'Failure is usually ordinary, not dramatic',
          body: `Leveraged forex and CFD trading is high-risk, and most retail traders lose money. That sentence appears on broker websites because regulators require it, and it is worth taking seriously rather than treating as small print. But *why* do most traders lose? Rarely because of one catastrophic trade or a lack of intelligence. The causes are usually ordinary, cumulative, and — importantly — largely avoidable.

- **Over-risking.** Risking 5%, 10% or more of the account on a single trade means a perfectly normal losing streak can halve the account, after which recovery requires a 100% gain. Position sizing, covered in Stage 3, is where survival is decided.
- **No plan.** Trading on hunches, headlines and other people's opinions means every decision is improvised and nothing can be tested or improved.
- **No journal.** Without records, traders cannot tell a good strategy badly executed from a bad strategy, so they change the wrong thing, or nothing.
- **Unrealistic expectations.** Expecting to double an account monthly, or to replace a salary within a year, forces risk levels that make failure likely. The expectation causes the behaviour that causes the loss.
- **Emotional trading.** FOMO, revenge trading and overtrading, covered earlier in this stage, convert a survivable strategy into an unsurvivable one.
- **Costs and leverage.** Spreads, swaps and slippage are a constant drag, and leverage magnifies every mistake. A strategy must clear its costs before it makes anything at all.

Notice how little of that list is about predicting the market. Most failure is self-inflicted through risk, structure and behaviour — which is genuinely good news, because those are the parts you can control.`,
        },
        {
          heading: 'How trading scams present themselves',
          body: `Where people hope to make money quickly, scammers gather. Trading scams range from outright theft — fake brokers who simply keep deposits — to dishonest marketing of worthless courses, indicators and signal services. The packaging varies; the red flags are remarkably consistent:

- **Guaranteed or implausible returns.** Any promise of guaranteed profit, fixed monthly percentages, or "risk-free" trading is a lie by definition. Markets do not offer guarantees, so nobody can pass one on to you.
- **Signal sellers.** Services selling "buy now, sell now" alerts ask you to rent someone else's judgement forever, usually with cherry-picked screenshots and no audited record. Even where the signals are real, you learn nothing, cannot judge risk properly, and are stranded when the service stops.
- **Lifestyle marketing.** Rented cars, watches, holidays and screenshots of large balances, with no verifiable trading record behind them. The product being sold is the feeling, not a method.
- **Pressure tactics.** Countdown timers, "only three places left", prices that supposedly rise tonight, and discouragement from taking time to think or check. Legitimate education survives your sleeping on it.
- **Recruitment and tiers.** Schemes where your main way to profit is recruiting other people into the scheme are not trading businesses, whatever they call themselves.
- **Untraceable operators.** No real company details, no address, no named people, contact only through social media, and payment requested by bank transfer or crypto to a personal account.

A useful rule: the more a pitch relies on urgency, secrecy and lifestyle, and the less it shows a plainly explained method with honest risks and records, the faster you should walk away.`,
        },
        {
          heading: 'Checking who you are dealing with',
          body: `In the UK, firms offering regulated financial services — including most brokers you might deposit money with — must be authorised by the **Financial Conduct Authority (FCA)**, the UK regulator. You can check any firm on the FCA's Financial Services Register, which is free to search on the FCA website. Look up the exact company name, confirm it is authorised for the activity it is offering you, and check that the contact details and website match the ones you are being given. Scammers frequently clone the names and registration numbers of genuine firms, so a matching name with different contact details is itself a warning sign.

A few further habits protect you:

- **Never deposit from a link in an unsolicited message.** Navigate to firms yourself, through addresses you have verified.
- **Be sceptical of anyone who contacts you first** offering to trade for you, recover losses, or move you to a "better" platform. Recovery scams target people who have already lost money.
- **Keep education and custody separate.** Learning from someone is one thing; handing them your money or your account login is quite another. No legitimate teacher needs either.
- **Take your time.** Every protection above works better slowly. Urgency is the scammer's main tool; refusing to be hurried disarms most of it.

Checking takes ten minutes. Recovering money sent to a fake firm is usually impossible. That asymmetry should settle how you spend the ten minutes.`,
        },
        {
          heading: 'Our stance: education, not signals',
          body: `ForexMasterProFX is built on the opposite approach to the red flags above, and it is worth stating plainly. We teach one mechanical strategy, show a backtest with its losing months included, and share a live diary after the fact — currently a small sample of 11 trades, which we label as such. We do not sell signals, we do not tell you what to trade today, we do not promise returns, and we repeat, because it is true, that most retail traders lose money and that you may lose yours.

That stance is not just ethics; it is practical. A method you understand can be backtested, journalled, measured and improved by you. A signal you rent cannot. If you take one protective habit from this lesson, make it this: whenever anyone offers you trading profits, ask what verifiable record supports the claim, what the risks and costs are, and why they need your money or your urgency. Honest answers to those questions are the beginning of due diligence. Evasive ones are your answer too.`,
        },
      ],
      commonMistakes: [
        'Risking a large percentage per trade, so a normal losing streak does permanent damage',
        'Believing guaranteed-return claims or cherry-picked screenshots',
        'Paying for signals instead of learning a method you can test yourself',
        'Depositing money with a firm without checking the FCA register and matching its details',
      ],
      exercise:
        'Pick any trading-related company you have seen advertised recently. Spend ten minutes checking it: search the FCA Financial Services Register if it claims UK authorisation, look for real company details, and list which red flags from this lesson, if any, its marketing uses. Write down whether you would trust it with a deposit, and why.',
      keyTakeaways: [
        'Most trader failure is ordinary: over-risking, no plan, no journal, unrealistic expectations',
        'Guaranteed returns, signal selling, lifestyle marketing and pressure tactics are scam red flags',
        'Check UK firms on the FCA Financial Services Register and match contact details exactly',
        'Never hand money or account logins to a teacher, mentor or signal seller',
        'A method you understand can be tested and improved; rented signals cannot',
      ],
      related: ['prop-firms-and-their-risks', 'trading-psychology', 'keeping-a-trading-journal'],
    },
    {
      slug: 'your-plan-and-the-30-day-demo-challenge',
      title: 'Your plan and the 30-day demo challenge',
      summary:
        'Pull everything together into a written personal plan, then test your discipline with a 30-day demo challenge you run yourself.',
      minutes: 11,
      difficulty: 'Intermediate',
      objectives: [
        'Write a complete personal trading plan on one or two pages',
        'Structure a 30-day demo challenge with a daily checklist and weekly reviews',
        'Define success as discipline and honest records, not profit',
        'Decide sensibly what to do afterwards: continue on demo, go tiny live, or stop',
      ],
      sections: [
        {
          heading: 'Everything you have learned, on two pages',
          body: `Across four stages you have covered how forex works, how to read the market, how edge, risk and backtesting fit together, one complete mechanical strategy, and the psychology and routines that let a human being actually execute it. That is a lot of knowledge. Knowledge, however, does not trade. A **written personal plan** is what converts it into behaviour, because in the moment you will not rise to the level of your education — you will fall to the level of your checklist.

Your plan does not need to be long. One or two pages, written in your own words, covering the following:

- **Market and strategy.** For example: EUR/USD only, Sydney Breakout, one trade a day. The narrower and clearer, the better.
- **Setup rules.** Exactly what must happen before a trade is allowed: range marked, 5-minute candle closing outside with a body break, entry method, stop at the most recent defined swing inside the range, target at 1:2.
- **No-trade rules.** No confirmed break by 12:00 UK time means no trade. State check failed means no trade, or demo only.
- **Risk rules.** Fixed percentage or amount risked per trade, position sizing method, maximum trades per day, and what you will do after a set number of consecutive losses — usually, keep executing at the same planned risk, or pause and review at the weekly review, but decide now.
- **Routine.** Your before, during and after checklist, with times that fit your life.
- **Journal and review.** What you record, where, and when your weekly review happens.
- **Circuit-breakers.** Your personal list for FOMO and revenge urges: walk away, journal first, close the platform.

Write it, date it, and keep it where you trade. When you change it — and you will, as you learn — change it deliberately at a weekly review, note the date and reason, and never mid-trade. A plan edited in anger is not a plan; it is a permission slip.`,
        },
        {
          heading: 'The 30-day demo challenge: structure',
          body: `A plan on paper is a hypothesis about your behaviour. The **30-day demo challenge** tests it. This is a structure you run yourself on a demo account — there is no product to buy and no certificate at the end, just thirty days of honest evidence about whether you can execute your plan. That evidence is worth more than either.

The structure is deliberately simple:

1. **Thirty calendar days, one strategy, demo money.** Trade only your plan, at a consistent planned risk per trade, so results in R are comparable.
2. **Daily checklist.** Before: state check, levels marked, risk confirmed, rules read. During: setup or no trade, cutoff respected. After: journal entry completed, including no-trade days, with plan-followed marked yes or no.
3. **Record everything.** Every trade and every no-trade day, with screenshot, result in R, and one honest line about your state. Days you skip entirely get a line too, saying why.
4. **Weekly review.** Twenty to thirty minutes: totals in R, plan adherence percentage, rule breaks and their triggers, one improvement for the coming week. No strategy changes mid-challenge unless something is genuinely broken; you are testing execution, not redesigning weekly.
5. **End-of-challenge review.** On day thirty, calculate the metrics from the measuring-performance lesson: trades taken, win rate, average win and loss, expectancy, maximum drawdown, and adherence. Then read your journal from the start. The story it tells about your behaviour matters as much as the numbers.

Thirty days will typically produce somewhere around ten to twenty trades on a one-trade-a-day approach, plus a healthy number of no-trade days. That is far too small a sample to prove a strategy has an edge — remember, our own shared diary of 11 trades proves nothing by itself either. The challenge is not really testing the strategy. It is testing *you*.`,
        },
        {
          heading: 'Success means discipline, not profit',
          body: `Define success before you start, and define it correctly: **success is a high plan-adherence rate and a complete, honest journal.** A challenge that ends slightly down in R but with 95% adherence has succeeded — you have proved you can execute, and the strategy question can be settled over a larger sample. A challenge that ends up in R but with rule-breaking, oversized impulsive trades and missing journal entries has failed, however good the number looks, because the behaviour behind it will not survive contact with real money and a losing streak.

This framing also protects you from the challenge's own traps. There is no prize for finishing "in profit", so there is no reason to force trades in the final week, double size to recover, or hide an embarrassing entry. The only way to fail is to stop being honest. Many traders find this the most valuable lesson of the thirty days: discovering, in safety, exactly where their discipline bends — after losses, on boring days, when tired, when a move runs without them — and strengthening those specific points.

If you would like company while you do it, the Premium community exists for exactly that kind of accountability: traders sharing journals and reviews, with Founding membership at £9.99 a month for the first 100 members, locked in while continuously subscribed. Details are on the [[link:/pricing|pricing page]]. It is entirely optional — the Academy, the strategy and the journal are free, and the challenge works perfectly well solo with a notebook.`,
        },
        {
          heading: 'What to do after day thirty',
          body: `At the end of the challenge, you have three respectable options, and choosing any of them deliberately is a good outcome.

**Continue on demo.** If adherence was shaky, the sample felt too small, or life is currently too busy for consistent routine, another thirty days costs nothing and teaches plenty. There is no deadline by which you must trade live, whatever social media implies.

**Go tiny live.** If adherence was high, the journal is complete, and you understand that most retail traders lose money and that you may lose yours, you might consider trading live at the smallest size your broker allows, risking only money you can genuinely afford to lose — money whose loss would not affect your rent, bills, debts or peace of mind. Expect live trading to feel different: real money amplifies every emotion in this stage, which is precisely why the size should start tiny and only ever grow slowly, if at all, on the strength of measured results over a large sample.

**Stop.** If the thirty days taught you that you dislike the routine, cannot fit it around your life, or simply do not enjoy trading, stopping is a success, not a failure. You will have learned that cheaply, on demo, with your capital intact — an outcome many traders pay a great deal more to reach.

Whichever you choose, keep the habits that got you here: a written plan, fixed risk, an honest journal, weekly reviews, and success measured by discipline first. Know your edge before you trade — and know yourself well enough to execute it. One strategy, one trade a day, no signals, no hype. The rest is patience.`,
        },
      ],
      commonMistakes: [
        'Keeping the plan in your head instead of written down where you trade',
        'Editing the plan mid-trade or mid-challenge to excuse a rule break',
        'Judging the 30 days by profit rather than adherence and honest records',
        'Jumping to meaningful live size after a short, lucky demo run',
      ],
      exercise:
        'Write your personal plan using the headings in this lesson, then set a start date for your 30-day demo challenge and create the journal and daily checklist you will use. Write your definition of success at the top of the journal before day one: adherence and honesty first, profit second.',
      keyTakeaways: [
        'A written plan converts knowledge into behaviour; keep it visible and change it only at reviews',
        'The 30-day demo challenge tests your execution, with a daily checklist and weekly reviews',
        'Success is high plan adherence and a complete journal, not finishing in profit',
        'Afterwards, continuing on demo, going tiny live with affordable money, or stopping are all valid',
        'Live money amplifies every emotion — start tiny, if at all, and let measured results decide',
      ],
      related: ['a-daily-trading-routine', 'the-sydney-breakout-strategy', 'keeping-a-trading-journal'],
    },
  ],
};
