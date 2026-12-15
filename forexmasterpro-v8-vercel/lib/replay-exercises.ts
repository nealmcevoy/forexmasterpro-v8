// Guided Bar Replay practice exercises (Phase 2).
//
// Every chart here is ILLUSTRATIVE and synthetic — hand-drawn teaching
// examples at realistic EUR/USD levels, not real market history. The UI
// labels every chart "Illustrative example — not real market data".
// Licensed historical data is not yet connected; TradingView Bar Replay
// is the real practice route (see the /replay hub).
//
// The exercises teach exactly the confirmed strategy rules and nothing
// else: EUR/USD, one trade a day maximum; the Sydney session high/low
// form the range; confirmation is a 5-minute candle closing outside the
// range with a BODY break (not just a wick); a retracement back inside
// after confirmation does not cancel the trade; the stop loss sits at
// the most recent defined swing back inside the range; the target is
// 1:2 risk-to-reward; no break by 12:00 UK time means a no-trade day.
// Sydney session clock times are unconfirmed and are never stated.

export type Candle = { o: number; h: number; l: number; c: number };

export type ChartAnnotation = {
  candleIndex: number;
  label: string;
  position: 'above' | 'below';
};

export type ChartSpec = {
  candles: Candle[];
  /** Sydney session range high/low price lines. */
  rangeHigh?: number;
  rangeLow?: number;
  /** Entry / stop / target price lines (labelled in the chart). */
  entry?: number;
  stop?: number;
  target?: number;
  annotations?: ChartAnnotation[];
  /** Plain-English description, also used as the chart's aria-label. */
  caption: string;
};

export type ExerciseChoice = {
  label: string;
  correct: boolean;
  feedback: string;
};

export type ExerciseStep = {
  heading: string;
  instruction: string;
  chart?: ChartSpec;
  choices?: ExerciseChoice[];
  reveal: string;
  /** Optional internal link shown under the reveal. */
  link?: { href: string; label: string };
};

export type ReplayExercise = {
  slug: string;
  number: number;
  title: string;
  skill: string;
  minutes: number;
  intro: string;
  steps: ExerciseStep[];
  takeaway: string;
};

/** Compact candle constructor: open, high, low, close. */
const k = (o: number, h: number, l: number, c: number): Candle => ({ o, h, l, c });

export const REPLAY_EXERCISES: ReplayExercise[] = [
  {
    slug: 'mark-the-sydney-range',
    number: 1,
    title: 'Mark the Sydney range',
    skill: 'Finding the range high and low',
    minutes: 5,
    intro:
      'Everything in this strategy starts with two lines: the highest high and the lowest low of the Sydney session. No lines, no trade. In this first exercise you will mark them on an illustrative chart, just as you would before the London session gets going.',
    steps: [
      {
        heading: 'Look at the session',
        instruction:
          'These candles stand for the Sydney session on EUR/USD. Before anything else, find the single highest point price reached. Which candle made it?',
        chart: {
          candles: [
            k(1.0852, 1.0861, 1.0848, 1.0858),
            k(1.0858, 1.0874, 1.0855, 1.087),
            k(1.087, 1.0879, 1.0863, 1.0866),
            k(1.0866, 1.0871, 1.0852, 1.0856),
            k(1.0856, 1.0862, 1.0843, 1.0847),
            k(1.0847, 1.0855, 1.0841, 1.0851),
            k(1.0851, 1.0864, 1.0849, 1.086),
            k(1.086, 1.0868, 1.0854, 1.0859),
          ],
          caption: 'Eight illustrative Sydney session candles drifting between about 1.0841 and 1.0879.',
        },
        choices: [
          {
            label: 'The third candle, high 1.0879',
            correct: true,
            feedback: 'Exactly right. The wick top at 1.0879 is the highest point of the session.',
          },
          {
            label: 'The second candle, close 1.0870',
            correct: false,
            feedback:
              'Close, but the range uses the highest high including wicks — the third candle reached 1.0879.',
          },
          {
            label: 'The last candle, high 1.0868',
            correct: false,
            feedback: 'That is a later high, but not the highest. The third candle reached 1.0879.',
          },
        ],
        reveal:
          'The range high is 1.0879 — the top of the third candle\u2019s wick. Wicks count when you mark the range: it is simply the highest price traded in the session, however briefly.',
      },
      {
        heading: 'Now the low',
        instruction: 'Same chart. This time find the lowest point price reached during the session.',
        chart: {
          candles: [
            k(1.0852, 1.0861, 1.0848, 1.0858),
            k(1.0858, 1.0874, 1.0855, 1.087),
            k(1.087, 1.0879, 1.0863, 1.0866),
            k(1.0866, 1.0871, 1.0852, 1.0856),
            k(1.0856, 1.0862, 1.0843, 1.0847),
            k(1.0847, 1.0855, 1.0841, 1.0851),
            k(1.0851, 1.0864, 1.0849, 1.086),
            k(1.086, 1.0868, 1.0854, 1.0859),
          ],
          caption: 'The same eight illustrative Sydney session candles.',
        },
        choices: [
          {
            label: 'The sixth candle, low 1.0841',
            correct: true,
            feedback: 'Spot on — 1.0841 is the lowest wick of the session.',
          },
          {
            label: 'The fifth candle, close 1.0847',
            correct: false,
            feedback: 'The close is not the low. The sixth candle\u2019s wick reached 1.0841.',
          },
          {
            label: 'The first candle, low 1.0848',
            correct: false,
            feedback: 'Price went lower later — the sixth candle reached 1.0841.',
          },
        ],
        reveal:
          'The range low is 1.0841. So this illustrative day\u2019s Sydney range runs from 1.0841 to 1.0879 — 38 pips tall. Those two lines are the whole map for the day.',
      },
      {
        heading: 'Draw the two lines',
        instruction:
          'Here is the range drawn in. Notice price is still inside it. What are you waiting for now?',
        chart: {
          candles: [
            k(1.0852, 1.0861, 1.0848, 1.0858),
            k(1.0858, 1.0874, 1.0855, 1.087),
            k(1.087, 1.0879, 1.0863, 1.0866),
            k(1.0866, 1.0871, 1.0852, 1.0856),
            k(1.0856, 1.0862, 1.0843, 1.0847),
            k(1.0847, 1.0855, 1.0841, 1.0851),
            k(1.0851, 1.0864, 1.0849, 1.086),
            k(1.086, 1.0868, 1.0854, 1.0859),
            k(1.0859, 1.0865, 1.085, 1.0862),
          ],
          rangeHigh: 1.0879,
          rangeLow: 1.0841,
          caption: 'The Sydney range marked: high 1.0879, low 1.0841, with price still inside.',
        },
        choices: [
          {
            label: 'A 5-minute candle to close outside the range with its body',
            correct: true,
            feedback: 'That is the confirmation rule, word for word. Nothing to do until then.',
          },
          {
            label: 'Price to touch the top line, then buy straight away',
            correct: false,
            feedback: 'A touch is not confirmation. The candle must close outside with its body.',
          },
          {
            label: 'A news headline to tell me which way it will go',
            correct: false,
            feedback: 'No opinions, no predictions. The range break is the only trigger.',
          },
        ],
        reveal:
          'You wait. The plan is already written: if a 5-minute candle closes above 1.0879 with its body, you look long; below 1.0841, you look short; if neither happens by 12:00 UK time, it is a no-trade day. Marking the range calmly, before anything happens, is what makes the rest mechanical.',
      },
    ],
    takeaway:
      'Range high = highest wick of the Sydney session; range low = lowest wick. Two lines, drawn before the action, and the day has a plan either way.',
  },

  {
    slug: 'body-break-vs-wick',
    number: 2,
    title: 'Body break vs wick',
    skill: 'Spotting the confirmation candle',
    minutes: 5,
    intro:
      'Confirmation is the heart of the strategy: a 5-minute candle must CLOSE outside the Sydney range with its body beyond the line. A wick poking through does not count, however exciting it looks. Let us practise telling the two apart.',
    steps: [
      {
        heading: 'Candle A: the poke',
        instruction:
          'The range high is 1.0880. The last candle spiked above it but closed back inside. Is this confirmation?',
        chart: {
          candles: [
            k(1.0862, 1.087, 1.0858, 1.0867),
            k(1.0867, 1.0876, 1.0863, 1.0872),
            k(1.0872, 1.0878, 1.0866, 1.087),
            k(1.087, 1.0891, 1.0868, 1.0874),
          ],
          rangeHigh: 1.088,
          rangeLow: 1.0845,
          annotations: [{ candleIndex: 3, label: 'wick above, body inside', position: 'above' }],
          caption: 'A candle whose wick reached 1.0891 above the 1.0880 range high, but whose body closed at 1.0874, back inside.',
        },
        choices: [
          {
            label: 'No — only the wick crossed; the body closed inside',
            correct: true,
            feedback: 'Correct. No body close outside, no confirmation, no trade.',
          },
          {
            label: 'Yes — price traded above the range high',
            correct: false,
            feedback: 'Trading above is not enough. The candle body must close outside the range.',
          },
        ],
        reveal:
          'Not confirmation. The wick reached 1.0891, but the candle closed at 1.0874 — inside the range. Wicks are just price visiting; the body close is price committing.',
      },
      {
        heading: 'Candle B: the commitment',
        instruction:
          'Same range high, 1.0880. This time the last candle opened inside and closed well above the line. Confirmation?',
        chart: {
          candles: [
            k(1.0862, 1.087, 1.0858, 1.0867),
            k(1.0867, 1.0876, 1.0863, 1.0872),
            k(1.0872, 1.0878, 1.0866, 1.087),
            k(1.087, 1.089, 1.0869, 1.0886),
          ],
          rangeHigh: 1.088,
          rangeLow: 1.0845,
          annotations: [{ candleIndex: 3, label: 'body closes above', position: 'above' }],
          caption: 'A candle closing at 1.0886, its body clearly above the 1.0880 range high.',
        },
        choices: [
          {
            label: 'Yes — the body closed outside the range',
            correct: true,
            feedback: 'Yes. Open 1.0870 inside, close 1.0886 outside: a body break.',
          },
          {
            label: 'No — I should wait for a second candle to be sure',
            correct: false,
            feedback: 'The rule asks for one body close. Adding extra conditions is how plans drift.',
          },
        ],
        reveal:
          'Confirmation. The 5-minute candle closed at 1.0886 with its body above the 1.0880 range high. That single, mechanical event is the trigger — no judgement call about whether it "looks strong".',
      },
      {
        heading: 'The borderline case',
        instruction:
          'Range low is 1.0845. The last candle closed at 1.0843, just below the line, with most of its body still inside the range. Does it count?',
        chart: {
          candles: [
            k(1.086, 1.0866, 1.0852, 1.0855),
            k(1.0855, 1.086, 1.0848, 1.0851),
            k(1.0851, 1.0857, 1.0844, 1.0849),
            k(1.0849, 1.0853, 1.0839, 1.0843),
          ],
          rangeHigh: 1.088,
          rangeLow: 1.0845,
          annotations: [{ candleIndex: 3, label: 'close 1.0843', position: 'below' }],
          caption: 'A candle closing at 1.0843, just below the 1.0845 range low.',
        },
        choices: [
          {
            label: 'Yes — the close is outside the range, so the body broke',
            correct: true,
            feedback: 'Right. The rule is binary: close outside = body break, even by 2 pips.',
          },
          {
            label: 'No — it only just crept out, so it does not count',
            correct: false,
            feedback: '"Only just" is an opinion. The rule has no minimum distance — outside is outside.',
          },
        ],
        reveal:
          'It counts. Confirmation does not grade candles by enthusiasm. A close outside the range is a body break whether it clears the line by 2 pips or 20 — that is what makes the strategy provable rather than debatable.',
      },
      {
        heading: 'Say it back',
        instruction: 'Which sentence is the confirmation rule, exactly as the strategy states it?',
        choices: [
          {
            label: 'A 5-minute candle closes outside the range with its body',
            correct: true,
            feedback: 'Word for word. That is the whole trigger.',
          },
          {
            label: 'Price trades outside the range for a few minutes',
            correct: false,
            feedback: 'Time outside is not the rule — the candle close is.',
          },
          {
            label: 'Two candles in a row close outside the range',
            correct: false,
            feedback: 'One body close is enough; the strategy never asks for two.',
          },
        ],
        reveal:
          'One rule, no wiggle room: a 5-minute candle closing outside the Sydney range with a body break. Everything else — wicks, near misses, strong feelings — is just watching.',
      },
    ],
    takeaway:
      'Wick through the line = price visiting. Body closing through the line = confirmation. The close decides, every time.',
  },

  {
    slug: 'place-the-stop-at-the-swing',
    number: 3,
    title: 'Place the stop at the swing',
    skill: 'Stop loss at the most recent swing inside the range',
    minutes: 6,
    intro:
      'Once a candle confirms, the stop loss goes at the most recent defined swing back inside the range — the last clear turning point before the break. Not a round number, not a guess: the swing. We will place one together, with real numbers.',
    steps: [
      {
        heading: 'The setup',
        instruction:
          'Range high 1.0880, range low 1.0845. The last candle closed at 1.0886 — a body break above. Before placing anything, where is the most recent defined swing low inside the range?',
        chart: {
          candles: [
            k(1.0858, 1.0866, 1.0852, 1.0862),
            k(1.0862, 1.0878, 1.086, 1.0874),
            k(1.0874, 1.0879, 1.0868, 1.0871),
            k(1.0871, 1.0875, 1.0866, 1.0869),
            k(1.0869, 1.0878, 1.0867, 1.0875),
            k(1.0875, 1.088, 1.0871, 1.0873),
            k(1.0873, 1.089, 1.0872, 1.0886),
          ],
          rangeHigh: 1.088,
          rangeLow: 1.0845,
          annotations: [
            { candleIndex: 3, label: 'swing low 1.0866', position: 'below' },
            { candleIndex: 6, label: 'confirmation close 1.0886', position: 'above' },
          ],
          caption: 'Price dips to a swing low of 1.0866 inside the range, then breaks above the 1.0880 range high, closing at 1.0886.',
        },
        choices: [
          {
            label: '1.0866 — the dip before the final push up',
            correct: true,
            feedback: 'Yes. That dip is the last defined swing low before the break.',
          },
          {
            label: '1.0845 — the bottom of the whole range',
            correct: false,
            feedback: 'That is the range low, not the most recent swing. The rule uses the latest swing.',
          },
          {
            label: '1.0880 — just under the range high',
            correct: false,
            feedback: 'That is the breakout line itself, not a swing. Price would stop you out on any retest.',
          },
        ],
        reveal:
          'The most recent defined swing inside the range is the dip to 1.0866. Price turned there, pushed up, and broke out — so 1.0866 is where the idea is proven wrong if price returns.',
      },
      {
        heading: 'Place the stop',
        instruction:
          'Entry is the confirmation close, 1.0886. The stop goes at the swing, 1.0866. How many pips of risk is that?',
        chart: {
          candles: [
            k(1.0858, 1.0866, 1.0852, 1.0862),
            k(1.0862, 1.0878, 1.086, 1.0874),
            k(1.0874, 1.0879, 1.0868, 1.0871),
            k(1.0871, 1.0875, 1.0866, 1.0869),
            k(1.0869, 1.0878, 1.0867, 1.0875),
            k(1.0875, 1.088, 1.0871, 1.0873),
            k(1.0873, 1.089, 1.0872, 1.0886),
          ],
          rangeHigh: 1.088,
          rangeLow: 1.0845,
          entry: 1.0886,
          stop: 1.0866,
          caption: 'Entry 1.0886 and stop 1.0866 marked on the chart.',
        },
        choices: [
          {
            label: '20 pips (1.0886 − 1.0866 = 0.0020)',
            correct: true,
            feedback: 'Exactly: 0.0020 is 20 pips. That distance is your 1R.',
          },
          {
            label: '6 pips (from the range high to the entry)',
            correct: false,
            feedback: 'Risk is measured entry to stop, not range line to entry: 1.0886 − 1.0866 = 20 pips.',
          },
          {
            label: '41 pips (entry down to the range low)',
            correct: false,
            feedback: 'That measures to the range low. The stop is at the swing, 1.0866 — 20 pips away.',
          },
        ],
        reveal:
          'Risk = 1.0886 − 1.0866 = 0.0020 = 20 pips. That 20 pips is 1R for this trade: everything else — target, position size, journal result — is measured against it.',
      },
      {
        heading: 'The short version',
        instruction:
          'Now a downside break. Range low 1.0845; the confirmation candle closed at 1.0839. The most recent swing high inside the range is 1.0859. Where does the stop go, and what is the risk?',
        chart: {
          candles: [
            k(1.0868, 1.0874, 1.086, 1.0863),
            k(1.0863, 1.0867, 1.0849, 1.0853),
            k(1.0853, 1.0859, 1.085, 1.0856),
            k(1.0856, 1.0858, 1.0847, 1.085),
            k(1.085, 1.0854, 1.0836, 1.0839),
          ],
          rangeHigh: 1.088,
          rangeLow: 1.0845,
          entry: 1.0839,
          stop: 1.0859,
          annotations: [{ candleIndex: 2, label: 'swing high 1.0859', position: 'above' }],
          caption: 'A downside break: entry 1.0839 below the 1.0845 range low, stop at the 1.0859 swing high inside the range.',
        },
        choices: [
          {
            label: 'Stop 1.0859, risk 20 pips (1.0859 − 1.0839)',
            correct: true,
            feedback: 'Mirror image of the long: stop at the swing, 20 pips of risk.',
          },
          {
            label: 'Stop 1.0845, risk 6 pips',
            correct: false,
            feedback: '1.0845 is the range low you just broke — not the swing. The stop belongs at 1.0859.',
          },
          {
            label: 'Stop 1.0880, risk 41 pips',
            correct: false,
            feedback: 'That is the far side of the range. The most recent swing is 1.0859.',
          },
        ],
        reveal:
          'Shorts mirror longs: entry 1.0839, stop at the most recent swing high inside the range, 1.0859, risk 20 pips. The swing defines the risk — you never choose a stop distance first and go looking for a level to justify it.',
      },
    ],
    takeaway:
      'Stop = most recent defined swing back inside the range. Entry minus stop (or stop minus entry on a short) gives your 1R in pips.',
  },

  {
    slug: 'set-the-1-to-2-target',
    number: 4,
    title: 'Set the 1:2 target',
    skill: 'Target = twice the risk, every time',
    minutes: 5,
    intro:
      'The target is never a matter of opinion. Whatever the stop distance is, the target is exactly twice as far. Risk 20 pips to make 40: that is the 1:2 that lets the strategy win less than half its trades and still come out ahead.',
    steps: [
      {
        heading: 'Continue the long',
        instruction:
          'From the last exercise: entry 1.0886, stop 1.0866, risk 20 pips. Where is the 1:2 target?',
        chart: {
          candles: [
            k(1.0862, 1.0878, 1.086, 1.0874),
            k(1.0874, 1.0879, 1.0868, 1.0871),
            k(1.0871, 1.0875, 1.0866, 1.0869),
            k(1.0869, 1.0878, 1.0867, 1.0875),
            k(1.0875, 1.088, 1.0871, 1.0873),
            k(1.0873, 1.089, 1.0872, 1.0886),
          ],
          rangeHigh: 1.088,
          rangeLow: 1.0845,
          entry: 1.0886,
          stop: 1.0866,
          target: 1.0926,
          caption: 'Entry 1.0886, stop 1.0866 (20 pips below), target 1.0926 (40 pips above).',
        },
        choices: [
          {
            label: '1.0926 — entry plus 40 pips (twice the 20-pip risk)',
            correct: true,
            feedback: '1.0886 + 0.0040 = 1.0926. Risk 20, reward 40: exactly 1:2.',
          },
          {
            label: '1.0906 — entry plus 20 pips',
            correct: false,
            feedback: 'That is 1:1. The strategy always targets twice the risk: 40 pips, 1.0926.',
          },
          {
            label: '1.0950 — the next round number up',
            correct: false,
            feedback: 'Round numbers play no part. Twice the risk from 1.0886 is 1.0926.',
          },
        ],
        reveal:
          'Target = 1.0886 + (2 × 0.0020) = 1.0926. Twenty pips risked, forty targeted. The arithmetic is identical on every trade, which is why results can be compared honestly in R.',
      },
      {
        heading: 'A different stop distance',
        instruction:
          'A wider swing this time: entry 1.0902, stop 1.0877. What is the risk, and where is the target?',
        choices: [
          {
            label: 'Risk 25 pips, target 1.0952 (entry + 50 pips)',
            correct: true,
            feedback: '1.0902 − 1.0877 = 25 pips; double it for 50; 1.0902 + 0.0050 = 1.0952.',
          },
          {
            label: 'Risk 25 pips, target 1.0927 (entry + 25 pips)',
            correct: false,
            feedback: 'That targets the same as the risk — 1:1, not 1:2.',
          },
          {
            label: 'Risk 35 pips, target 1.0972',
            correct: false,
            feedback: 'Check the subtraction: 1.0902 − 1.0877 = 0.0025, so 25 pips of risk.',
          },
        ],
        reveal:
          'The stop distance changes from trade to trade because swings differ; the ratio never does. 25 pips risked, 50 targeted, target 1.0952. Same rule, new numbers.',
      },
      {
        heading: 'Why 1:2 matters',
        instruction:
          'At 1:2, each win pays for two losses. If you win 4 trades out of 10 and lose 6, what is the result in R?',
        choices: [
          {
            label: '+2R (4 × +2R = +8R, minus 6 × −1R = +2R)',
            correct: true,
            feedback: 'Exactly. Winning 40% of trades still finishes ahead at 1:2.',
          },
          {
            label: '−2R, because you lost more trades than you won',
            correct: false,
            feedback: 'Count R, not wins: +8R from wins, −6R from losses, net +2R.',
          },
          {
            label: 'Break-even',
            correct: false,
            feedback: 'Break-even at 1:2 needs only one win in three. Four in ten is +2R.',
          },
        ],
        reveal:
          'This is the maths under the whole approach. The genuine backtest behind ForexMasterProFX — 99 wins, 128 losses from 227 trades, net +70R, a 43.61% win rate — works precisely because wins pay double. You do not need to be right most of the time; you need to follow the rules every time.',
      },
    ],
    takeaway:
      'Target is always entry ± twice the stop distance. At 1:2 you can lose more trades than you win and still finish ahead — if you never move the goalposts.',
  },

  {
    slug: 'recognise-a-no-trade-day',
    number: 5,
    title: 'Recognise a no-trade day',
    skill: 'No break by 12:00 UK time means no trade',
    minutes: 5,
    intro:
      'Some days price simply stays inside the Sydney range. The strategy has a rule for those days too: if the range has not broken by 12:00 UK time, it is a no-trade day. Walking away is a skill, and it is scored just like a trade.',
    steps: [
      {
        heading: 'A quiet morning',
        instruction:
          'Range 1.0841 to 1.0879. Price has bounced inside all morning and it is now approaching 12:00 UK time with no body close outside. What does the plan say?',
        chart: {
          candles: [
            k(1.086, 1.0868, 1.0852, 1.0864),
            k(1.0864, 1.0876, 1.086, 1.0871),
            k(1.0871, 1.0877, 1.0861, 1.0865),
            k(1.0865, 1.087, 1.0849, 1.0854),
            k(1.0854, 1.0863, 1.0846, 1.0859),
            k(1.0859, 1.0869, 1.0853, 1.0862),
            k(1.0862, 1.0867, 1.0855, 1.0858),
          ],
          rangeHigh: 1.0879,
          rangeLow: 1.0841,
          caption: 'Price contained inside the 1.0841–1.0879 range all morning, no candle closing outside.',
        },
        choices: [
          {
            label: 'If 12:00 UK time arrives with no break, the day is done — no trade',
            correct: true,
            feedback: 'That is the rule. No break by the cutoff, no trade, no exceptions.',
          },
          {
            label: 'Take a trade inside the range, since it keeps bouncing',
            correct: false,
            feedback: 'Range-bouncing is a different strategy entirely. This plan only trades the break.',
          },
          {
            label: 'Keep watching all afternoon — a break is a break whenever it comes',
            correct: false,
            feedback: 'The 12:00 UK cutoff exists precisely to stop that. After it, the setup has expired.',
          },
        ],
        reveal:
          'No break by 12:00 UK time means a no-trade day. It feels like doing nothing, but it is the strategy working as designed: capital and patience preserved for a day that actually sets up.',
      },
      {
        heading: 'The late tease',
        instruction:
          'It is after 12:00 UK time and now a candle closes above the range high with its body. Tempting. What do you do?',
        chart: {
          candles: [
            k(1.086, 1.0868, 1.0852, 1.0864),
            k(1.0864, 1.0876, 1.086, 1.0871),
            k(1.0871, 1.0877, 1.0861, 1.0865),
            k(1.0865, 1.087, 1.0849, 1.0854),
            k(1.0854, 1.0863, 1.0846, 1.0859),
            k(1.0859, 1.0872, 1.0855, 1.0868),
            k(1.0868, 1.0888, 1.0866, 1.0884),
          ],
          rangeHigh: 1.0879,
          rangeLow: 1.0841,
          annotations: [{ candleIndex: 6, label: 'breaks after 12:00 UK', position: 'above' }],
          caption: 'A body close above the range high, but only after the 12:00 UK cutoff.',
        },
        choices: [
          {
            label: 'Nothing. The cutoff passed, so today stays a no-trade day',
            correct: true,
            feedback: 'Hard, and correct. The rule does not bend because the chart got interesting.',
          },
          {
            label: 'Take it — a body break is a body break',
            correct: false,
            feedback: 'Only before 12:00 UK time. After the cutoff the setup is no longer the strategy.',
          },
        ],
        reveal:
          'You let it go. Chasing late breaks turns a mechanical plan into discretion, and discretion is what this approach is designed to remove. Journal it as a no-trade day and come back tomorrow.',
      },
      {
        heading: 'Score the day',
        instruction: 'How should a correctly observed no-trade day be scored in your journal?',
        choices: [
          {
            label: 'As a good day — the plan was followed exactly',
            correct: true,
            feedback: 'Process scored, not outcome. A no-trade day followed correctly is a win for discipline.',
          },
          {
            label: 'As a missed opportunity to make up for tomorrow',
            correct: false,
            feedback: 'There is nothing to make up. One trade a day maximum, and today offered none.',
          },
        ],
        reveal:
          'A no-trade day, recognised and respected, is the plan working. In the real diary behind this site, quiet days sit alongside the 11 trades taken (7 wins, 4 losses, +10R) — they are part of the record, not gaps in it.',
      },
    ],
    takeaway:
      'No body break by 12:00 UK time = no-trade day. Even if price breaks later. Especially if price breaks later.',
  },

  {
    slug: 'the-retracement-that-doesnt-cancel',
    number: 6,
    title: 'The retracement that doesn\u2019t cancel',
    skill: 'Holding your nerve after confirmation',
    minutes: 5,
    intro:
      'Here is the moment that shakes beginners: a candle confirms the break, you are in — and then price drifts back inside the range. It feels like the trade is wrong. The rule says otherwise: a retracement back inside after confirmation does NOT cancel the trade.',
    steps: [
      {
        heading: 'You are in',
        instruction:
          'Range high 1.0880. The confirmation candle closed at 1.0886, stop at the swing 1.0866, target 1.0926. You are long. So far, so mechanical.',
        chart: {
          candles: [
            k(1.0871, 1.0875, 1.0866, 1.0869),
            k(1.0869, 1.0878, 1.0867, 1.0875),
            k(1.0875, 1.088, 1.0871, 1.0873),
            k(1.0873, 1.089, 1.0872, 1.0886),
          ],
          rangeHigh: 1.088,
          rangeLow: 1.0845,
          entry: 1.0886,
          stop: 1.0866,
          target: 1.0926,
          annotations: [{ candleIndex: 3, label: 'confirmed', position: 'above' }],
          caption: 'Long from 1.0886, stop 1.0866, target 1.0926, after a body break above 1.0880.',
        },
        choices: [
          {
            label: 'Trade on: entry, stop and target are all set by the rules',
            correct: true,
            feedback: 'Everything is placed. Now the only job left is to leave it alone.',
          },
          {
            label: 'Wait for one more candle before entering, to be safe',
            correct: false,
            feedback: 'Confirmation already happened. Waiting for extra comfort is discretion creeping in.',
          },
        ],
        reveal:
          'Entry 1.0886, stop 1.0866 (20 pips), target 1.0926 (40 pips, 1:2). The trade is fully defined before emotion gets a vote.',
      },
      {
        heading: 'Price comes back',
        instruction:
          'The next two candles drift down and close back inside the range, at 1.0874. Your stop at 1.0866 has not been touched. What now?',
        chart: {
          candles: [
            k(1.0871, 1.0875, 1.0866, 1.0869),
            k(1.0869, 1.0878, 1.0867, 1.0875),
            k(1.0875, 1.088, 1.0871, 1.0873),
            k(1.0873, 1.089, 1.0872, 1.0886),
            k(1.0886, 1.0889, 1.0877, 1.0879),
            k(1.0879, 1.0882, 1.0871, 1.0874),
          ],
          rangeHigh: 1.088,
          rangeLow: 1.0845,
          entry: 1.0886,
          stop: 1.0866,
          target: 1.0926,
          annotations: [{ candleIndex: 5, label: 'back inside — still in', position: 'below' }],
          caption: 'After confirmation, price retraces back inside the range to 1.0874, above the 1.0866 stop.',
        },
        choices: [
          {
            label: 'Stay in. A retracement inside does not cancel the trade',
            correct: true,
            feedback: 'That is the rule, exactly. Only the stop or the target ends this trade.',
          },
          {
            label: 'Close it now — the breakout has failed',
            correct: false,
            feedback: 'It has not failed until the stop at the swing is hit. Closing here rewrites the plan mid-trade.',
          },
          {
            label: 'Move the stop up to break-even to protect myself',
            correct: false,
            feedback: 'Moving stops is not in the rules. The stop stays at the swing, 1.0866.',
          },
        ],
        reveal:
          'Stay in. The strategy is explicit: a retracement back inside the range after confirmation does not cancel the trade. Price revisiting the range is normal; the swing stop at 1.0866 is the line that decides, not your nerves.',
      },
      {
        heading: 'Two honest endings',
        instruction:
          'From here the trade ends one of two ways: target 1.0926 (+2R) or stop 1.0866 (−1R). Either way, what made it a good trade?',
        choices: [
          {
            label: 'Every rule was followed, whatever the outcome',
            correct: true,
            feedback: 'Process over outcome — that is the scoring that keeps you consistent.',
          },
          {
            label: 'It only counts as good if it reaches the target',
            correct: false,
            feedback: 'Judging by outcome teaches you to break rules. Judge by execution instead.',
          },
        ],
        reveal:
          'A rule-following loss is a good trade that lost; a rule-breaking win is a bad trade that got lucky. The retracement rule exists so that one wobble inside the range cannot talk you out of a valid setup.',
      },
    ],
    takeaway:
      'Confirmed is confirmed. Price drifting back inside the range changes nothing — only the stop or the target closes the trade.',
  },

  {
    slug: 'false-breakout-wick-only',
    number: 7,
    title: 'False breakout: wick only',
    skill: 'Refusing the trade that never confirmed',
    minutes: 5,
    intro:
      'A false breakout is price lunging through the range line and snapping straight back. Traders who jump on the lunge get trapped; this strategy never enters, because the candle body never closed outside. Watch one unfold.',
    steps: [
      {
        heading: 'The lunge',
        instruction:
          'Range high 1.0880. A candle shoots up to 1.0895 — 15 pips through the line — but closes at 1.0876. Are you in a trade?',
        chart: {
          candles: [
            k(1.0864, 1.0872, 1.086, 1.0869),
            k(1.0869, 1.0877, 1.0865, 1.0873),
            k(1.0873, 1.0895, 1.0871, 1.0876),
          ],
          rangeHigh: 1.088,
          rangeLow: 1.0845,
          annotations: [{ candleIndex: 2, label: 'wick to 1.0895, close inside', position: 'above' }],
          caption: 'A candle spiking to 1.0895 above the 1.0880 range high but closing at 1.0876, inside the range.',
        },
        choices: [
          {
            label: 'No. The body closed inside, so there was no confirmation',
            correct: true,
            feedback: 'Right. Fifteen pips of wick and still no trade — the close is what counts.',
          },
          {
            label: 'Yes. Price went 15 pips through, that must count',
            correct: false,
            feedback: 'Distance does not matter; only the body close does. 1.0876 is inside.',
          },
        ],
        reveal:
          'No trade. However dramatic the spike, the candle closed at 1.0876, inside the range. The body-break rule filtered this out automatically — no judgement needed.',
      },
      {
        heading: 'The snap-back',
        instruction:
          'Price now falls away from the range high. Anyone who bought the spike is underwater. What is your position?',
        chart: {
          candles: [
            k(1.0864, 1.0872, 1.086, 1.0869),
            k(1.0869, 1.0877, 1.0865, 1.0873),
            k(1.0873, 1.0895, 1.0871, 1.0876),
            k(1.0876, 1.0879, 1.0862, 1.0865),
            k(1.0865, 1.0869, 1.0853, 1.0857),
          ],
          rangeHigh: 1.088,
          rangeLow: 1.0845,
          caption: 'After the wick-only spike, price falls back through the range towards 1.0857.',
        },
        choices: [
          {
            label: 'Flat, and still watching for a genuine body break before 12:00 UK',
            correct: true,
            feedback: 'Exactly. No trade taken, no damage done, the day is still alive.',
          },
          {
            label: 'Short now, because the false breakout proves sellers are in charge',
            correct: false,
            feedback: 'That is a prediction, not a rule. A short needs a body close below 1.0845.',
          },
        ],
        reveal:
          'You are flat and unharmed, still entitled to the day\u2019s one trade if a real confirmation appears before the cutoff. Refusing false breakouts is not passivity — it is the filter doing its job.',
      },
      {
        heading: 'Later that morning',
        instruction:
          'Before 12:00 UK time, a candle finally closes below the range low 1.0845 with its body, at 1.0838. Now what?',
        chart: {
          candles: [
            k(1.0873, 1.0895, 1.0871, 1.0876),
            k(1.0876, 1.0879, 1.0862, 1.0865),
            k(1.0865, 1.0869, 1.0853, 1.0857),
            k(1.0857, 1.0861, 1.0849, 1.0852),
            k(1.0852, 1.0856, 1.0834, 1.0838),
          ],
          rangeHigh: 1.088,
          rangeLow: 1.0845,
          annotations: [{ candleIndex: 4, label: 'body close below', position: 'below' }],
          caption: 'After the false breakout up, price later closes at 1.0838 below the 1.0845 range low with its body.',
        },
        choices: [
          {
            label: 'This is confirmation — the short setup is on, stop at the swing inside',
            correct: true,
            feedback: 'Yes. The first genuine body break of the day, and it happens to be downwards.',
          },
          {
            label: 'Ignore it — the earlier false breakout used up the day',
            correct: false,
            feedback: 'No trade was taken earlier, so the one-trade allowance is untouched.',
          },
        ],
        reveal:
          'Confirmation at last — downwards. Because the wick-only spike never triggered a trade, this body close below 1.0845 is the day\u2019s one setup. Patience kept the powder dry for the real signal.',
      },
    ],
    takeaway:
      'A wick through the line is a false breakout until a body closes through it. The rule keeps you out of the trap and in the game.',
  },

  {
    slug: 'size-the-position',
    number: 8,
    title: 'Size the position from the stop',
    skill: 'Turning stop distance into position size',
    minutes: 7,
    intro:
      'The stop distance changes on every trade, so the position size must change with it — that is how every trade risks the same amount of money. This exercise does the maths by hand once, then hands you the calculator for everyday use.',
    steps: [
      {
        heading: 'Start with the money risk',
        instruction:
          'Say your account is £5,000 and your plan risks 1% per trade. How much money is at risk on each trade?',
        choices: [
          {
            label: '£50 (1% of £5,000)',
            correct: true,
            feedback: 'Right. Fixed money risk is the anchor; position size flexes around it.',
          },
          {
            label: '£500 (10% of £5,000)',
            correct: false,
            feedback: 'That is 10%. One per cent of £5,000 is £50.',
          },
          {
            label: 'It depends how confident I feel',
            correct: false,
            feedback: 'Confidence is not an input. The percentage is fixed in advance.',
          },
        ],
        reveal:
          '£50 per trade, decided before the chart is even opened. Win or lose, each trade risks the same £50 — that consistency is what makes R meaningful in money terms.',
      },
      {
        heading: 'Divide by the stop distance',
        instruction:
          'Today\u2019s trade: entry 1.0886, stop 1.0866, target 1.0926 — a 20-pip stop. Risking £50 over 20 pips means each pip can be worth how much?',
        chart: {
          candles: [
            k(1.0871, 1.0875, 1.0866, 1.0869),
            k(1.0869, 1.0878, 1.0867, 1.0875),
            k(1.0875, 1.088, 1.0871, 1.0873),
            k(1.0873, 1.089, 1.0872, 1.0886),
          ],
          rangeHigh: 1.088,
          rangeLow: 1.0845,
          entry: 1.0886,
          stop: 1.0866,
          target: 1.0926,
          caption: 'Entry 1.0886, stop 1.0866 (20 pips), target 1.0926 (40 pips, 1:2).',
        },
        choices: [
          {
            label: '£2.50 per pip (£50 ÷ 20 pips)',
            correct: true,
            feedback: 'Exactly. £2.50 × 20 pips = £50 at the stop; £2.50 × 40 = £100 at target.',
          },
          {
            label: '£5.00 per pip (£50 ÷ 10)',
            correct: false,
            feedback: 'Divide by the full stop distance: £50 ÷ 20 pips = £2.50 per pip.',
          },
          {
            label: '£1.25 per pip (£50 ÷ 40 pips)',
            correct: false,
            feedback: '40 pips is the target distance. Size from the stop: £50 ÷ 20 = £2.50 per pip.',
          },
        ],
        reveal:
          '£50 ÷ 20 pips = £2.50 per pip. At the stop you lose £50 (−1R); at the 40-pip target you make £100 (+2R). The 1:2 shows up in the money, not just on the chart.',
      },
      {
        heading: 'A wider stop, a smaller size',
        instruction:
          'Tomorrow the swing is further away: entry 1.0902, stop 1.0877, target 1.0952. Same £50 risk. What is the value per pip now?',
        choices: [
          {
            label: '£2.00 per pip (£50 ÷ 25-pip stop)',
            correct: true,
            feedback: 'Right — wider stop, smaller size, same £50 risk. Target 50 pips × £2 = £100.',
          },
          {
            label: 'Still £2.50 per pip, to keep things simple',
            correct: false,
            feedback: 'That would risk £62.50. Size must shrink when the stop widens.',
          },
        ],
        reveal:
          'Entry 1.0902, stop 1.0877 is a 25-pip stop, target 1.0952 is 50 pips (1:2 again). £50 ÷ 25 = £2.00 per pip. The trade looks different on the chart but risks exactly the same money.',
      },
      {
        heading: 'Let the calculator do it',
        instruction:
          'By hand you have: money risk ÷ stop pips = value per pip, then work out the lot size for your broker. In practice, which is the sensible routine?',
        choices: [
          {
            label: 'Use the position size calculator, then double-check the stop distance typed in',
            correct: true,
            feedback: 'Yes — the calculator handles pip values and lot sizes; your job is accurate inputs.',
          },
          {
            label: 'Use the same lot size every day so it feels familiar',
            correct: false,
            feedback: 'Fixed lots with varying stops means varying money risk — the opposite of the plan.',
          },
        ],
        reveal:
          'Use the free position size calculator: enter account size, risk percentage and stop distance, and it returns the lot size. Sizing from the stop is the quiet habit that keeps a losing run survivable.',
        link: { href: '/calculators/position-size', label: 'Open the position size calculator' },
      },
    ],
    takeaway:
      'Money risk is fixed; stop distance varies; position size bridges the two. £50 over 20 pips is £2.50 a pip — and the calculator does the lot-size sums for you.',
  },

  {
    slug: 'journal-the-trade',
    number: 9,
    title: 'Journal the trade',
    skill: 'Recording wins and losses the same way',
    minutes: 6,
    intro:
      'The diary is the proof. Every trade — win, loss or no-trade day — gets recorded the same way, straight after it ends, while the facts are fresh. Here is what to write down, using the trade you have been following.',
    steps: [
      {
        heading: 'The facts first',
        instruction:
          'The long from 1.0886 reached its target at 1.0926. Which set of facts belongs at the top of the journal entry?',
        chart: {
          candles: [
            k(1.0873, 1.089, 1.0872, 1.0886),
            k(1.0886, 1.0889, 1.0877, 1.0879),
            k(1.0879, 1.0898, 1.0878, 1.0894),
            k(1.0894, 1.0909, 1.089, 1.0905),
            k(1.0905, 1.0928, 1.0901, 1.0926),
          ],
          rangeHigh: 1.088,
          rangeLow: 1.0845,
          entry: 1.0886,
          stop: 1.0866,
          target: 1.0926,
          annotations: [{ candleIndex: 4, label: 'target reached', position: 'above' }],
          caption: 'The long trade reaching its 1.0926 target after retracing inside the range first.',
        },
        choices: [
          {
            label: 'Date, direction, range, entry 1.0886, stop 1.0866, target 1.0926, result +2R',
            correct: true,
            feedback: 'Complete and checkable. Anyone could verify this trade from those numbers.',
          },
          {
            label: '“Great win today, felt really confident about this one”',
            correct: false,
            feedback: 'Feelings are worth noting too — but without the numbers, nothing can be verified or learned.',
          },
        ],
        reveal:
          'Facts first: date, long/short, the Sydney range, entry, stop, target, and the result in R (+2R here). Those seven items make the diary provable rather than a highlight reel.',
      },
      {
        heading: 'Then the process',
        instruction: 'After the numbers, what is the most useful thing to record?',
        choices: [
          {
            label: 'Whether every rule was followed — including doing nothing during the retracement',
            correct: true,
            feedback: 'Yes. Process notes are where improvement hides.',
          },
          {
            label: 'What you would have made with a bigger position',
            correct: false,
            feedback: 'Imaginary profits teach nothing and encourage oversizing next time.',
          },
          {
            label: 'A prediction for tomorrow\u2019s direction',
            correct: false,
            feedback: 'No predictions. Tomorrow\u2019s range will decide, as always.',
          },
        ],
        reveal:
          'Record the process: confirmation seen, stop at the swing, size from the stop, hands off during the retracement. A short honest note — "wanted to close early, didn\u2019t" — is worth more than any chart screenshot.',
      },
      {
        heading: 'The losing version',
        instruction:
          'Same setup, but price falls to the stop at 1.0866 for −1R. How does the journal entry change?',
        choices: [
          {
            label: 'It doesn\u2019t — same facts, same process note, result −1R',
            correct: true,
            feedback: 'Identical treatment. That symmetry is what makes the diary trustworthy.',
          },
          {
            label: 'Skip it — no point dwelling on a loss',
            correct: false,
            feedback: 'Skipped losses are how diaries become fiction. The loss gets its entry.',
          },
          {
            label: 'Write it up but leave out the stop distance',
            correct: false,
            feedback: 'Every number stays in, win or lose. Selective records prove nothing.',
          },
        ],
        reveal:
          'Same entry, −1R. The public diary behind this site reads 11 trades, 7 wins, 4 losses, +10R — losses included, in the open. That honesty is the whole point of keeping one.',
      },
      {
        heading: 'No-trade days too',
        instruction: 'And on a day with no break by 12:00 UK time?',
        choices: [
          {
            label: 'One line: range marked, no confirmation by 12:00 UK, no trade, plan followed',
            correct: true,
            feedback: 'Perfect. Quiet days are data too.',
          },
          {
            label: 'Leave the day blank',
            correct: false,
            feedback: 'A blank could mean anything. One line proves the discipline happened.',
          },
        ],
        reveal:
          'Journal the quiet days in one line. Over months, the diary then shows the full picture: trades taken, trades refused, rules followed — the record of a process, not just a run of results. Keep yours in the free journal.',
        link: { href: '/journal', label: 'Open the free trading journal' },
      },
    ],
    takeaway:
      'Same entry every time: facts, result in R, process note — for wins, losses and no-trade days alike. The diary only proves something if nothing is left out.',
  },

  {
    slug: 'full-walkthrough-win-and-loss',
    number: 10,
    title: 'Full walkthrough: one win, one loss',
    skill: 'Running the whole plan end to end',
    minutes: 10,
    intro:
      'Time to run the complete plan twice: one trade that wins, one that loses, identical rules both times. Score yourself on process, not outcome — by the end you will see why a textbook loss deserves the same tick as a textbook win.',
    steps: [
      {
        heading: 'Day one: the win, part 1',
        instruction:
          'Range 1.0860 to 1.0895. Price dips to a swing low of 1.0884 inside the range, then a 5-minute candle closes at 1.0904. What is the trade?',
        chart: {
          candles: [
            k(1.0876, 1.0886, 1.0872, 1.0882),
            k(1.0882, 1.0893, 1.0879, 1.0889),
            k(1.0889, 1.0894, 1.0884, 1.0887),
            k(1.0887, 1.0892, 1.0885, 1.089),
            k(1.089, 1.0908, 1.0889, 1.0904),
          ],
          rangeHigh: 1.0895,
          rangeLow: 1.086,
          annotations: [
            { candleIndex: 2, label: 'swing low 1.0884', position: 'below' },
            { candleIndex: 4, label: 'close 1.0904', position: 'above' },
          ],
          caption: 'A body close at 1.0904 above the 1.0895 range high, after a swing low at 1.0884 inside the range.',
        },
        choices: [
          {
            label: 'Long 1.0904, stop 1.0884 (20 pips), target 1.0944 (40 pips)',
            correct: true,
            feedback: 'Textbook: body break, stop at the swing, target twice the risk.',
          },
          {
            label: 'Long 1.0904, stop 1.0860 at the range low, target 1.0944',
            correct: false,
            feedback: 'The stop belongs at the most recent swing, 1.0884 — not the far side of the range.',
          },
          {
            label: 'Wait and see if it holds above the range first',
            correct: false,
            feedback: 'Confirmation is the close itself. Waiting adds a rule that does not exist.',
          },
        ],
        reveal:
          'Long at 1.0904, stop at the swing 1.0884 — 20 pips of risk — target 1.0944, 40 pips away: exactly 1:2. One decision, made by the rules, before the outcome is known.',
      },
      {
        heading: 'Day one: the win, part 2',
        instruction:
          'Price retraces to 1.0891, back inside the range, then climbs to the target at 1.0944. Result, and how do you score your execution?',
        chart: {
          candles: [
            k(1.089, 1.0908, 1.0889, 1.0904),
            k(1.0904, 1.0907, 1.0891, 1.0894),
            k(1.0894, 1.0906, 1.0892, 1.0902),
            k(1.0902, 1.0921, 1.0899, 1.0917),
            k(1.0917, 1.0933, 1.0913, 1.0929),
            k(1.0929, 1.0946, 1.0925, 1.0944),
          ],
          rangeHigh: 1.0895,
          rangeLow: 1.086,
          entry: 1.0904,
          stop: 1.0884,
          target: 1.0944,
          caption: 'The long trade retracing inside the range, then reaching the 1.0944 target for +2R.',
        },
        choices: [
          {
            label: '+2R, and full marks — including staying in through the retracement',
            correct: true,
            feedback: 'Right on both counts: the result and the process both score.',
          },
          {
            label: '+2R, but the retracement means it was a bad trade',
            correct: false,
            feedback: 'Retracements are expected and explicitly do not cancel the trade.',
          },
        ],
        reveal:
          '+2R, executed exactly to plan. Notice the retracement inside the range on the way — the rule from exercise 6 earned its keep. Journal it, and the day is done: one trade maximum.',
      },
      {
        heading: 'Day two: the loss, part 1',
        instruction:
          'New day, new range: 1.0845 to 1.0879. Price rallies to a swing high of 1.0858 inside the range, rolls over, and a 5-minute candle closes at 1.0838, below the range low. What is the trade?',
        chart: {
          candles: [
            k(1.0862, 1.087, 1.0856, 1.0859),
            k(1.0859, 1.0862, 1.0849, 1.0853),
            k(1.0853, 1.0858, 1.085, 1.0856),
            k(1.0856, 1.0857, 1.0847, 1.085),
            k(1.085, 1.0853, 1.0834, 1.0838),
          ],
          rangeHigh: 1.0879,
          rangeLow: 1.0845,
          annotations: [
            { candleIndex: 2, label: 'swing high 1.0858', position: 'above' },
            { candleIndex: 4, label: 'close 1.0838', position: 'below' },
          ],
          caption: 'A body close at 1.0838 below the 1.0845 range low, after a swing high at 1.0858 inside the range.',
        },
        choices: [
          {
            label: 'Short 1.0838, stop 1.0858 (20 pips), target 1.0798 (40 pips)',
            correct: true,
            feedback: 'Textbook mirror of day one: body break, swing stop, 1:2 target.',
          },
          {
            label: 'Short 1.0838, stop 1.0879 at the range high, target 1.0798',
            correct: false,
            feedback: 'The stop belongs at the most recent swing, 1.0858 — not the far side of the range.',
          },
          {
            label: 'No trade: yesterday won, so today is likely to lose',
            correct: false,
            feedback: 'Yesterday has no vote. Each day\u2019s range decides on its own.',
          },
        ],
        reveal:
          'Short at 1.0838, stop at the swing high 1.0858 — 20 pips of risk — target 1.0798, 40 pips below: exactly 1:2. Identical construction to the winning long, mirrored.',
      },
      {
        heading: 'Day two: the loss, part 2',
        instruction:
          'Price bounces, climbs back through the range, and reaches the stop at 1.0858. The trade loses \u22121R. How do you score the day?',
        chart: {
          candles: [
            k(1.085, 1.0853, 1.0834, 1.0838),
            k(1.0838, 1.0847, 1.0833, 1.0843),
            k(1.0843, 1.0853, 1.084, 1.085),
            k(1.085, 1.086, 1.0847, 1.0858),
          ],
          rangeHigh: 1.0879,
          rangeLow: 1.0845,
          entry: 1.0838,
          stop: 1.0858,
          target: 1.0798,
          caption: 'The short trade reversing up to its 1.0858 stop for a \u22121R loss.',
        },
        choices: [
          {
            label: 'Full process marks: a valid trade that lost, journalled as \u22121R',
            correct: true,
            feedback: 'Exactly. Correct execution, losing outcome — the strategy working as designed.',
          },
          {
            label: 'Poor marks: a loss means the plan failed',
            correct: false,
            feedback: 'At 1:2, losses are budgeted for. The backtest lost 128 of 227 trades and still made +70R.',
          },
          {
            label: 'Take a second trade to win it back',
            correct: false,
            feedback: 'One trade a day maximum. Revenge trading is how small losses become big ones.',
          },
        ],
        reveal:
          '\u22121R, and the day still scores full marks for process. Across the two days: +2R then \u22121R, net +1R, with a 50% win rate. That is the shape of this strategy — the backtest (99 wins, 128 losses, +70R) and the live diary (7 wins, 4 losses, +10R) are built from days exactly like these.',
      },
      {
        heading: 'Your turn, for real',
        instruction:
          'You have now walked the whole plan: range, confirmation, swing stop, 1:2 target, cutoff, retracement, sizing, journal. What is the honest next step?',
        choices: [
          {
            label: 'Practise on real historical charts with TradingView Bar Replay, then demo',
            correct: true,
            feedback: 'Yes — illustrative charts teach the rules; Bar Replay on real history builds the habit.',
          },
          {
            label: 'Go straight to a live account with real money',
            correct: false,
            feedback: 'Not yet. Replay and demo first — the rules need to be boring before money is involved.',
          },
        ],
        reveal:
          'These exercises used clearly labelled illustrative charts. The real practice route is TradingView\u2019s Bar Replay on actual EUR/USD history — same rules, candle by candle, without seeing the future — followed by demo trading and journaling every day, win, lose or no-trade. Simple, mechanical, provable.',
      },
    ],
    takeaway:
      'One win (+2R), one loss (−1R), same rules, both scored on process. That is the whole strategy — now practise it on real history.',
  },
];

export function getExercise(slug: string): ReplayExercise | undefined {
  return REPLAY_EXERCISES.find((e) => e.slug === slug);
}

export function exerciseNeighbours(slug: string): {
  prev: ReplayExercise | undefined;
  next: ReplayExercise | undefined;
} {
  const i = REPLAY_EXERCISES.findIndex((e) => e.slug === slug);
  return {
    prev: i > 0 ? REPLAY_EXERCISES[i - 1] : undefined,
    next: i >= 0 && i < REPLAY_EXERCISES.length - 1 ? REPLAY_EXERCISES[i + 1] : undefined,
  };
}

/** localStorage key shared by the exercise player and the hub list. */
export const REPLAY_PROGRESS_KEY = 'fmp-replay-v1';
