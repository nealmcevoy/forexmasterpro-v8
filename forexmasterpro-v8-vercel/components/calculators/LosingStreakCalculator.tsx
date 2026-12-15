'use client';

import { useState } from 'react';
import { losingStreakProbability } from '@/lib/calculators';
import {
  CalcFooter,
  CalcShell,
  ExampleBox,
  FormulaBox,
  InvalidResult,
  NumberField,
  ResultBox,
  fmt,
  fmtInt,
  isValid,
  num,
  pct,
} from './shared';

const TABLE_STREAKS = [4, 5, 6, 7, 8, 9];

/** Avoid implying certainty when a probability merely rounds to 100%. */
function streakPct(probability: number): string {
  if (probability > 0.999 && probability < 1) return '>99.9%';
  return pct(probability);
}

export default function LosingStreakCalculator() {
  const [winRate, setWinRate] = useState('43.61');
  const [trades, setTrades] = useState('227');
  const [streak, setStreak] = useState('6');

  const winRateN = num(winRate);
  const tradesN = Math.floor(num(trades));
  const streakN = Math.floor(num(streak));
  const valid =
    isValid(winRateN, tradesN, streakN) &&
    winRateN >= 0 &&
    winRateN <= 100 &&
    tradesN > 0 &&
    streakN > 0;
  const q = valid ? 1 - winRateN / 100 : 0;
  const probability = valid ? losingStreakProbability(tradesN, streakN, q) : 0;
  const exampleProbability = losingStreakProbability(100, 5, 0.5);

  return (
    <CalcShell>
      <p>
        Every trader meets a losing streak and wonders whether their strategy has
        stopped working. Usually it hasn&apos;t — streaks are what randomness looks
        like up close. This calculator gives the exact probability of at least one run
        of consecutive losses, so you can judge a rough patch with numbers instead of
        feelings.
      </p>
      <p>
        The starting figures are Neal&apos;s own backtest of the Sydney breakout
        strategy: a 43.61% win rate (99 wins, 128 losses, +70R over 227 trades). Even
        with that positive record, long losing runs are not just possible — they are
        expected. A losing streak is normal, not a sign the strategy is broken.
      </p>

      <div className="calc-form">
        <NumberField
          id="ls-winrate"
          label="Win rate (%)"
          value={winRate}
          onChange={setWinRate}
          step="0.01"
          min="0"
          help="43.61% is the backtested win rate of Neal's strategy. Try your own journal figures if you have them."
        />
        <NumberField
          id="ls-trades"
          label="Number of trades"
          value={trades}
          onChange={setTrades}
          step="1"
          min="1"
          help="227 trades is roughly a year of one trade per trading day — and the size of Neal's backtest sample."
        />
        <NumberField
          id="ls-streak"
          label="Losing streak length"
          value={streak}
          onChange={setStreak}
          step="1"
          min="1"
          help="How many losses in a row you are asking about."
        />
      </div>

      {valid ? (
        <ResultBox main={streakPct(probability)}>
          <p>
            With a {fmt(winRateN)}% win rate over {fmtInt(tradesN)} trades, the chance
            of at least one run of {fmtInt(streakN)} losses in a row is{' '}
            <strong>{streakPct(probability)}</strong>. In other words,{' '}
            {probability >= 0.5
              ? 'you should plan on it happening — size your positions so it is merely unpleasant, not account-ending.'
              : 'it is unlikely in this sample, but unlikely is not impossible, and samples have a habit of growing.'}
          </p>
        </ResultBox>
      ) : (
        <InvalidResult>
          Enter a win rate between 0% and 100%, and whole numbers of trades and streak
          length above zero.
        </InvalidResult>
      )}

      {valid ? (
        <>
          <h2>Other streak lengths, same figures</h2>
          <table>
            <thead>
              <tr>
                <th>Losing streak</th>
                <th>Chance of at least one in {fmtInt(tradesN)} trades</th>
              </tr>
            </thead>
            <tbody>
              {TABLE_STREAKS.map((k) => (
                <tr key={k} style={k === streakN ? { fontWeight: 700 } : undefined}>
                  <td>{k} losses in a row</td>
                  <td>{streakPct(losingStreakProbability(tradesN, k, q))}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="muted small">
            At the backtested 43.61% win rate over 227 trades, even a run of eight
            straight losses is more likely than not. That is the honest texture of a
            1:2 strategy: it wins less often than it loses, and makes it back on the
            size of the wins.
          </p>
        </>
      ) : null}

      <FormulaBox>
        <p>
          There is no single tidy formula for this, so the calculator works it out
          exactly: it tracks the probability of currently sitting on a run of 0, 1, 2,
          … losses, trade by trade, and adds up every path that reaches your streak
          length. No approximation — the same method a statistician would use.
        </p>
        <p>
          One honest assumption to know about: each trade is treated as independent,
          with the same win rate every time. Real markets have moods, and your own
          execution varies, so treat the result as a planning guide rather than a
          promise about your next {valid ? fmtInt(tradesN) : '227'} trades.
        </p>
      </FormulaBox>

      <ExampleBox>
        <p>
          Even a coin-flip strategy winning 50% of the time, traded 100 times, has a{' '}
          <strong>{pct(exampleProbability, 0)}</strong> chance of hitting at least one
          run of five losses in a row. If a fair coin does that, a real strategy with a
          win rate in the forties certainly will. Plan your risk for the streak, and
          the streak loses its power to frighten you out of a sound plan.
        </p>
      </ExampleBox>

      <CalcFooter />
    </CalcShell>
  );
}
