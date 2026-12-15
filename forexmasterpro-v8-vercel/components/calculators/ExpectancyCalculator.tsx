'use client';

import { useState } from 'react';
import { expectancy } from '@/lib/calculators';
import {
  CalcFooter,
  CalcShell,
  ExampleBox,
  FormulaBox,
  InvalidResult,
  NumberField,
  ResultBox,
  fmt,
  fmtR,
  isValid,
  num,
} from './shared';

export default function ExpectancyCalculator() {
  const [winRate, setWinRate] = useState('43.61');
  const [avgWin, setAvgWin] = useState('2');
  const [avgLoss, setAvgLoss] = useState('1');

  const winRateN = num(winRate);
  const avgWinN = num(avgWin);
  const avgLossN = num(avgLoss);
  const valid =
    isValid(winRateN, avgWinN, avgLossN) &&
    winRateN >= 0 &&
    winRateN <= 100 &&
    avgWinN > 0 &&
    avgLossN > 0;
  const exp = valid ? expectancy(winRateN, avgWinN, avgLossN) : 0;
  const exampleExp = expectancy(40, 1, 1);

  return (
    <CalcShell>
      <p>
        Expectancy is the average result of one trade, measured in R — where 1R is
        whatever you risk per trade. It folds win rate and reward-to-risk into a single
        honest number: positive means the approach made money on average over the
        sample, negative means it lost.
      </p>
      <p>
        The starting figures are Neal&apos;s backtest: a 43.61% win rate (99 wins, 128
        losses over 227 trades) with wins of about 2R and losses of 1R — the shape of
        a 1:2 strategy. Losing more often than you win, and still coming out ahead, is
        exactly what those numbers describe.
      </p>

      <div className="calc-form">
        <NumberField
          id="ex-winrate"
          label="Win rate (%)"
          value={winRate}
          onChange={setWinRate}
          step="0.01"
          min="0"
        />
        <NumberField
          id="ex-avgwin"
          label="Average win (R)"
          value={avgWin}
          onChange={setAvgWin}
          step="0.1"
          min="0"
          help="If you risk £10 and your average winner makes £20, that is 2R."
        />
        <NumberField
          id="ex-avgloss"
          label="Average loss (R)"
          value={avgLoss}
          onChange={setAvgLoss}
          step="0.1"
          min="0"
          help="Usually about 1R if you let stops do their job — more if losses are allowed to run."
        />
      </div>

      {valid ? (
        <ResultBox main={`${fmtR(exp)} per trade`}>
          <p>
            Over 100 trades at this rate, the expected total is{' '}
            <strong>{fmtR(exp * 100, 1)}</strong>
            {exp > 0
              ? ' — if you risk 1% per trade, that is roughly 1% of your account per R, compounding gently if the edge holds.'
              : exp < 0
                ? '. That is the uncomfortable truth of a negative expectancy: it cannot be fixed by trading more, sizing up, or wanting it more. More trades simply lose money faster. The fix is a better-tested approach — or not trading it at all.'
                : ' — exactly break-even before costs, which means slightly losing after spread and commission.'}
          </p>
          <p>
            Expectancy is an average, not a schedule. Individual trades still land at
            +{fmt(avgWinN)}R or −{fmt(avgLossN)}R, in lumpy, streaky order — the average
            only shows itself over a large sample.
          </p>
        </ResultBox>
      ) : (
        <InvalidResult>
          Enter a win rate between 0% and 100%, and average win and loss above zero.
        </InvalidResult>
      )}

      <FormulaBox>
        <p>
          Expectancy = (win rate × average win) − (loss rate × average loss)
          {valid
            ? ` = (${fmt(winRateN / 100, 4)} × ${fmt(avgWinN)}R) − (${fmt(1 - winRateN / 100, 4)} × ${fmt(avgLossN)}R) = ${fmtR(exp, 3)} per trade`
            : ''}
          .
        </p>
        <p>
          With the backtest figures that is (0.4361 × 2R) − (0.5639 × 1R) = +0.31R per
          trade, or about +31R per 100 trades — close to the +70R the 227-trade
          backtest actually recorded. Two cautions: past performance does not guarantee
          future results, and costs (spread, commission, slippage) shave a little off
          every trade, so a thin positive expectancy can vanish in live trading.
        </p>
      </FormulaBox>

      <ExampleBox>
        <p>
          A trader wins 40% of the time, making 1R on winners and losing 1R on losers:
          expectancy = (0.40 × 1R) − (0.60 × 1R) = <strong>{fmtR(exampleExp)} per
          trade</strong>, or {fmtR(exampleExp * 100, 0)} over 100 trades. No amount of
          extra trading rescues that — doubling the trades doubles the expected loss.
          The levers that matter are win rate, average win and average loss, tested
          honestly on demo first.
        </p>
      </ExampleBox>

      <CalcFooter />
    </CalcShell>
  );
}
