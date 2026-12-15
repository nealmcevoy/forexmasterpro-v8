'use client';

import { useState } from 'react';
import { drawdownRecovery } from '@/lib/calculators';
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
  money,
  num,
} from './shared';

const TABLE_LOSSES = [5, 10, 20, 30, 50];

export default function DrawdownRecoveryCalculator() {
  const [loss, setLoss] = useState('20');
  const lossN = num(loss);
  const valid = isValid(lossN) && lossN > 0 && lossN < 100;
  const gain = valid ? drawdownRecovery(lossN) : 0;
  const remaining = valid ? 1000 * (1 - lossN / 100) : 0;

  return (
    <CalcShell>
      <p>
        Losses and gains are not symmetrical, and this one sum explains most of risk
        management. The deeper the hole, the steeper the climb out — which is why
        protecting capital with small, planned risk matters far more than chasing big
        wins.
      </p>

      <div className="calc-form">
        <NumberField
          id="dd-loss"
          label="Account loss (%)"
          value={loss}
          onChange={setLoss}
          step="0.5"
          min="0"
          help="How far the account has fallen from its peak — for example, £1,000 down to £800 is a 20% drawdown."
        />
      </div>

      {valid ? (
        <ResultBox main={`+${fmt(gain)}% to recover`}>
          <p>
            After losing {fmt(lossN)}%, you need a gain of{' '}
            <strong>{fmt(gain)}%</strong> on what is left just to get back to where you
            started. On a £1,000 account that is falling to {money(remaining, 'GBP')},
            then needing to make {money(1000 - remaining, 'GBP')} on that smaller
            amount.
          </p>
        </ResultBox>
      ) : (
        <InvalidResult>
          Enter a loss between 0% and 100%. (At 100% there is nothing left to recover
          with — the very outcome position sizing exists to prevent.)
        </InvalidResult>
      )}

      <h2>The pattern</h2>
      <table>
        <thead>
          <tr>
            <th>Loss</th>
            <th>£1,000 becomes</th>
            <th>Gain needed to recover</th>
          </tr>
        </thead>
        <tbody>
          {TABLE_LOSSES.map((l) => (
            <tr key={l}>
              <td>−{l}%</td>
              <td>{money(1000 * (1 - l / 100), 'GBP', 0)}</td>
              <td>+{fmt(drawdownRecovery(l))}%</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="muted small">
        Notice how the recovery column accelerates. A 50% loss needs a 100% gain —
        doubling your money merely to stand where you once stood.
      </p>

      <FormulaBox>
        <p>
          Gain needed = loss ÷ (100 − loss) × 100
          {valid ? ` = ${fmt(lossN)} ÷ ${fmt(100 - lossN)} × 100 = ${fmt(gain)}%` : ''}.
        </p>
        <p>
          The reason is simple: after a loss, percentages work on a smaller pot. A 10%
          gain on £800 adds £80, not the £100 a 10% gain added when the account held
          £1,000. This is why risking 1% per trade is not timid — ten losses in a row
          at 1% risk leaves you down about 9.6%, needing roughly 10.6% to recover.
          Risking 10% per trade, the same streak leaves almost nothing.
        </p>
      </FormulaBox>

      <ExampleBox>
        <p>
          An account falls from £1,000 to £800 — a 20% drawdown. Getting back needs
          +£200, and £200 on the remaining £800 is <strong>+25%</strong>, not 20%.
          Traders who do not know this often respond to a drawdown by trading bigger
          to &ldquo;win it back&rdquo;, which digs the hole faster. The calmer answer
          is smaller risk and patience.
        </p>
      </ExampleBox>

      <CalcFooter />
    </CalcShell>
  );
}
