'use client';

import { useState } from 'react';
import { pipsBetween, riskReward } from '@/lib/calculators';
import {
  CalcFooter,
  CalcShell,
  ExampleBox,
  FormulaBox,
  InvalidResult,
  NumberField,
  ResultBox,
  fmt,
  isValid,
  num,
  pct,
} from './shared';

export default function RiskRewardCalculator() {
  const [riskPips, setRiskPips] = useState('15');
  const [rewardPips, setRewardPips] = useState('30');
  const [entry, setEntry] = useState('');
  const [stopPrice, setStopPrice] = useState('');
  const [targetPrice, setTargetPrice] = useState('');

  const usingPrices =
    entry.trim() !== '' && stopPrice.trim() !== '' && targetPrice.trim() !== '';
  const risk = usingPrices ? pipsBetween(num(entry), num(stopPrice)) : num(riskPips);
  const reward = usingPrices ? pipsBetween(num(entry), num(targetPrice)) : num(rewardPips);

  const valid = isValid(risk, reward) && risk > 0 && reward > 0;
  const r = valid ? riskReward(risk, reward) : null;

  return (
    <CalcShell>
      <p>
        Risk-to-reward compares what you stand to lose if your stop is hit with what
        you stand to gain if your target is reached. Our strategy aims for 1:2 — risk
        one to make two — which is why it can lose more often than it wins and still
        come out ahead over a large sample.
      </p>

      <div className="calc-form">
        <NumberField
          id="rr-risk"
          label="Risk — stop distance (pips)"
          value={riskPips}
          onChange={setRiskPips}
          step="0.1"
          min="0"
        />
        <NumberField
          id="rr-reward"
          label="Reward — target distance (pips)"
          value={rewardPips}
          onChange={setRewardPips}
          step="0.1"
          min="0"
        />
        <p className="muted small">
          Prefer prices? Fill in all three boxes below and we will work the distances
          out from those instead.
        </p>
        <NumberField
          id="rr-entry"
          label="Entry price (optional)"
          value={entry}
          onChange={setEntry}
          step="0.0001"
          min="0"
        />
        <NumberField
          id="rr-stop"
          label="Stop-loss price (optional)"
          value={stopPrice}
          onChange={setStopPrice}
          step="0.0001"
          min="0"
        />
        <NumberField
          id="rr-target"
          label="Target price (optional)"
          value={targetPrice}
          onChange={setTargetPrice}
          step="0.0001"
          min="0"
          help={
            usingPrices && valid
              ? `Using your prices: risking ${fmt(risk, 1)} pips to make ${fmt(reward, 1)} pips.`
              : undefined
          }
        />
      </div>

      {r ? (
        <ResultBox main={`1 : ${fmt(r.ratio)}`}>
          <p>
            Risking {fmt(risk, 1)} pips to make {fmt(reward, 1)} pips. Your break-even
            win rate — the share of trades you must win just to tread water, before
            spread and other costs — is <strong>{pct(r.breakEvenWinRate)}</strong>.
          </p>
          <p>
            Win more often than {pct(r.breakEvenWinRate)} over a large sample and the
            maths is on your side; win less often and it quietly works against you,
            however good individual trades feel.
          </p>
        </ResultBox>
      ) : (
        <InvalidResult />
      )}

      <FormulaBox>
        <p>
          Ratio = reward ÷ risk
          {r ? ` = ${fmt(reward, 1)} ÷ ${fmt(risk, 1)} = ${fmt(r.ratio)}, written as 1 : ${fmt(r.ratio)}` : ''}
          .
        </p>
        <p>
          Break-even win rate = 1 ÷ (1 + ratio)
          {r ? ` = 1 ÷ (1 + ${fmt(r.ratio)}) = ${pct(r.breakEvenWinRate)}` : ''}. At 1:2
          that is 1 ÷ 3 = 33.3% — win just over one trade in three and, before costs,
          you break even. That headroom is the whole reason for aiming at twice your
          risk.
        </p>
        <p>
          Remember costs nudge the real break-even a little higher than this tidy
          figure: the spread is paid on every trade, win or lose.
        </p>
      </FormulaBox>

      <ExampleBox>
        <p>
          Risking 20 pips to make 30 pips is 1:1.5, with a break-even win rate of 1 ÷
          2.5 = <strong>40%</strong>. Compare that with 1:2 at 33.3%: the bigger target
          asks less of your win rate — but price also has further to travel to reach
          it, so the win rate itself usually falls. There is no free lunch, only a
          balance to strike and then stick to.
        </p>
      </ExampleBox>

      <CalcFooter />
    </CalcShell>
  );
}
