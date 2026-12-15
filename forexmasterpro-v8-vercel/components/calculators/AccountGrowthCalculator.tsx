'use client';

import { useState } from 'react';
import Link from 'next/link';
import { growthIllustration, type AccountCurrency } from '@/lib/calculators';
import {
  CalcFooter,
  CalcShell,
  ExampleBox,
  FormulaBox,
  InvalidResult,
  NumberField,
  ResultBox,
  SelectField,
  fmt,
  fmtInt,
  fmtR,
  isValid,
  money,
  num,
  signedMoney,
} from './shared';

const HYPOTHETICAL =
  'Hypothetical illustration only — not a projection or promise of returns; ignores variance, costs and losing streaks.';

export default function AccountGrowthCalculator() {
  const [balance, setBalance] = useState('1000');
  const [currency, setCurrency] = useState<AccountCurrency>('GBP');
  const [riskPercent, setRiskPercent] = useState('1');
  const [expR, setExpR] = useState('0.31');
  const [trades, setTrades] = useState('100');

  const bal = num(balance);
  const riskPct = num(riskPercent);
  const exp = num(expR);
  const tradesN = Math.floor(num(trades));
  const valid =
    isValid(bal, riskPct, exp, tradesN) && bal > 0 && riskPct > 0 && tradesN > 0;
  const cappedTrades = valid ? Math.min(tradesN, 1000) : 0;
  const series = valid
    ? growthIllustration({
        startingBalance: bal,
        riskPercent: riskPct,
        expectancyR: exp,
        trades: cappedTrades,
      })
    : [];
  const end = series.length > 0 ? series[series.length - 1] : 0;
  const exampleEnd = growthIllustration({
    startingBalance: 1000,
    riskPercent: 1,
    expectancyR: -0.2,
    trades: 100,
  })[100];

  return (
    <CalcShell>
      <p>
        What does a small edge actually look like over many trades? This illustration
        compounds a fixed risk percentage at a given expectancy, trade by trade. It is
        deliberately simple — a teaching picture, not a forecast — and it is just as
        useful run in reverse: enter a negative expectancy and watch the account
        quietly shrink.
      </p>
      <p className="warn">{HYPOTHETICAL}</p>

      <div className="calc-form">
        <NumberField
          id="ag-balance"
          label="Starting balance"
          value={balance}
          onChange={setBalance}
          step="any"
          min="0"
        />
        <SelectField
          id="ag-currency"
          label="Currency"
          value={currency}
          onChange={(v) => setCurrency(v as AccountCurrency)}
          options={[
            { value: 'GBP', label: 'Pounds (£ GBP)' },
            { value: 'USD', label: 'US dollars ($ USD)' },
            { value: 'EUR', label: 'Euros (€ EUR)' },
          ]}
        />
        <NumberField
          id="ag-risk"
          label="Risk per trade (%)"
          value={riskPercent}
          onChange={setRiskPercent}
          step="0.1"
          min="0"
        />
        <NumberField
          id="ag-expectancy"
          label="Expectancy per trade (R)"
          value={expR}
          onChange={setExpR}
          step="0.01"
          help="0.31R is the expectancy of Neal's backtest figures (43.61% wins at 1:2). Try a negative number to see the other side. Work yours out with the expectancy calculator."
        />
        <NumberField
          id="ag-trades"
          label="Number of trades"
          value={trades}
          onChange={setTrades}
          step="1"
          min="1"
          help="One trade a day means roughly 20 trades a month. The illustration caps at 1,000 trades."
        />
      </div>

      {valid ? (
        <>
          <ResultBox main={money(end, currency)}>
            <p>
              {money(bal, currency)} risking {fmt(riskPct)}% per trade at {fmtR(exp)}{' '}
              expectancy becomes about <strong>{money(end, currency)}</strong> after{' '}
              {fmtInt(cappedTrades)} trades in this smooth illustration — a change of{' '}
              {signedMoney(end - bal, currency)}.
            </p>
            <p>{HYPOTHETICAL}</p>
          </ResultBox>
          <GrowthChart series={series} currency={currency} trades={cappedTrades} />
          <p className="muted small">
            Real trading never follows a smooth line like this. Wins and losses arrive
            in streaks (see the{' '}
            <Link href="/calculators/losing-streak">losing streak calculator</Link>),
            costs nibble at every trade, and no expectancy — however honestly backtested
            — is guaranteed to continue. Past performance does not guarantee future
            results.
          </p>
        </>
      ) : (
        <InvalidResult>
          Enter a starting balance, risk percentage and number of trades above zero.
          Expectancy can be positive, zero or negative.
        </InvalidResult>
      )}

      <FormulaBox>
        <p>
          Each trade multiplies the balance by (1 + risk % × expectancy)
          {valid
            ? ` = 1 + ${fmt(riskPct / 100, 4)} × ${fmt(exp)} = ${fmt(1 + (riskPct / 100) * exp, 5)}`
            : ''}
          , and that multiplication repeats for every trade. Because the risk is a
          percentage of the current balance, position sizes grow as the account grows
          and shrink as it falls — the quiet engine of compounding, in both directions.
        </p>
        <p>
          What the smooth line hides is variance: the same expectancy can arrive via
          gentle progress or via a frightening drawdown followed by recovery. That is
          why risk per trade stays small — so the rough patches are survivable while
          the average does its slow work.
        </p>
      </FormulaBox>

      <ExampleBox>
        <p>
          Run it backwards: £1,000 risking 1% per trade with a negative expectancy of
          −0.20R shrinks to about <strong>{money(exampleEnd, 'GBP')}</strong> after 100
          trades in this illustration — and that is the <em>gentle</em> version, with
          no losing streaks or costs. A negative expectancy does not need bad luck to
          lose money; it just needs time. Testing honestly on demo, before real money
          is involved, is how you find out which side of zero you are on.
        </p>
      </ExampleBox>

      <CalcFooter />
    </CalcShell>
  );
}

function GrowthChart({
  series,
  currency,
  trades,
}: {
  series: number[];
  currency: AccountCurrency;
  trades: number;
}) {
  const width = 720;
  const height = 280;
  const padLeft = 8;
  const padRight = 8;
  const padTop = 18;
  const padBottom = 30;

  const min = Math.min(...series);
  const max = Math.max(...series);
  const span = max - min || Math.max(max * 0.1, 1);
  const lo = min - span * 0.08;
  const hi = max + span * 0.08;

  const x = (i: number) =>
    padLeft + (i / Math.max(series.length - 1, 1)) * (width - padLeft - padRight);
  const y = (v: number) =>
    padTop + (1 - (v - lo) / (hi - lo)) * (height - padTop - padBottom);

  const points = series.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${padLeft},${height - padBottom} ${points} ${width - padRight},${height - padBottom}`;
  const start = series[0];
  const end = series[series.length - 1];

  return (
    <figure style={{ margin: '20px 0' }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`Hypothetical balance illustration from ${money(start, currency)} to ${money(end, currency)} over ${trades} trades`}
        style={{
          width: '100%',
          height: 'auto',
          background: '#fff',
          border: '1px solid var(--line)',
          borderRadius: 14,
        }}
      >
        <polygon points={area} fill="#c9a227" opacity="0.18" />
        <line
          x1={padLeft}
          x2={width - padRight}
          y1={y(start)}
          y2={y(start)}
          stroke="#5a6b84"
          strokeDasharray="5 5"
          strokeWidth="1"
        />
        <polyline points={points} fill="none" stroke="#0b1e3a" strokeWidth="3" />
        <circle cx={x(0)} cy={y(start)} r="5" fill="#0b1e3a" />
        <circle cx={x(series.length - 1)} cy={y(end)} r="6" fill="#c9a227" stroke="#0b1e3a" strokeWidth="2" />
        <text x={padLeft + 4} y={Math.max(y(start) - 8, 14)} fontSize="14" fill="#16233a">
          Start {money(start, currency, 0)}
        </text>
        <text
          x={width - padRight - 4}
          y={Math.max(y(end) - 10, 14)}
          fontSize="14"
          fontWeight="700"
          fill="#16233a"
          textAnchor="end"
        >
          After {fmtInt(trades)} trades: {money(end, currency, 0)}
        </text>
        <text x={padLeft + 4} y={height - 8} fontSize="12" fill="#5a6b84">
          Trade 0
        </text>
        <text x={width - padRight - 4} y={height - 8} fontSize="12" fill="#5a6b84" textAnchor="end">
          Trade {fmtInt(trades)}
        </text>
      </svg>
      <figcaption className="muted small">
        Hypothetical illustration only — a smooth compounding line, not a projection
        or promise of returns.
      </figcaption>
    </figure>
  );
}
