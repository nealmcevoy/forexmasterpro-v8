'use client';

import { useState } from 'react';
import {
  DEFAULT_RATES,
  convertFromUsd,
  pipValuePerLot,
  profitLoss,
  type AccountCurrency,
} from '@/lib/calculators';
import {
  CalcFooter,
  CalcShell,
  CurrencyRateFields,
  ExampleBox,
  FormulaBox,
  InvalidResult,
  NumberField,
  ResultBox,
  SelectField,
  fmt,
  isValid,
  money,
  num,
  signedMoney,
} from './shared';

export default function ProfitLossCalculator() {
  const [direction, setDirection] = useState<'long' | 'short'>('long');
  const [lots, setLots] = useState('0.1');
  const [entry, setEntry] = useState('1.0850');
  const [exit, setExit] = useState('1.0880');
  const [currency, setCurrency] = useState<AccountCurrency>('GBP');
  const [rate, setRate] = useState(String(DEFAULT_RATES.GBP));

  const lotsN = num(lots);
  const entryN = num(entry);
  const exitN = num(exit);
  const rateN = currency === 'USD' ? 1 : num(rate);
  const valid =
    isValid(lotsN, entryN, exitN, rateN) && lotsN > 0 && entryN > 0 && exitN > 0 && rateN > 0;
  const r = valid ? profitLoss({ direction, lots: lotsN, entry: entryN, exit: exitN }) : null;
  const converted = r ? convertFromUsd(r.amountUsd, currency, rateN) : 0;

  return (
    <CalcShell>
      <p>
        The bread-and-butter sum: given a direction, a lot size and two prices, what
        did the trade make or lose? Handy for checking a closed trade against your
        journal, or for seeing what a planned target and stop are worth in money
        before you enter.
      </p>

      <div className="calc-form">
        <SelectField
          id="pl-direction"
          label="Direction"
          value={direction}
          onChange={(v) => setDirection(v as 'long' | 'short')}
          options={[
            { value: 'long', label: 'Long (buy — profit if price rises)' },
            { value: 'short', label: 'Short (sell — profit if price falls)' },
          ]}
        />
        <NumberField
          id="pl-lots"
          label="Position size (lots)"
          value={lots}
          onChange={setLots}
          step="0.01"
          min="0"
        />
        <NumberField
          id="pl-entry"
          label="Entry price"
          value={entry}
          onChange={setEntry}
          step="0.0001"
          min="0"
        />
        <NumberField
          id="pl-exit"
          label="Exit price"
          value={exit}
          onChange={setExit}
          step="0.0001"
          min="0"
        />
        <CurrencyRateFields
          idPrefix="pl"
          currency={currency}
          rate={rate}
          onChange={(c, nextRate) => {
            setCurrency(c);
            setRate(nextRate);
          }}
        />
      </div>

      {r ? (
        <ResultBox main={signedMoney(converted, currency)}>
          <p>
            {direction === 'long' ? 'Long' : 'Short'} {fmt(lotsN)} lots from{' '}
            {fmt(entryN, 4)} to {fmt(exitN, 4)} is{' '}
            <strong>
              {r.pips > 0 ? '+' : r.pips < 0 ? '−' : ''}
              {fmt(Math.abs(r.pips), 1)} pips
            </strong>
            , worth <strong>{signedMoney(r.amountUsd, 'USD')}</strong>
            {currency !== 'USD' ? (
              <>
                {' '}
                — about <strong>{signedMoney(converted, currency)}</strong> in your
                account currency
              </>
            ) : null}
            , before spread, commission and swap.
          </p>
        </ResultBox>
      ) : (
        <InvalidResult />
      )}

      <FormulaBox>
        <p>
          Pips = price move ÷ 0.0001
          {r
            ? ` = ${fmt(Math.abs(exitN - entryN), 4)} ÷ 0.0001 = ${fmt(Math.abs(r.pips), 1)} pips ${
                r.pips >= 0 ? 'in your favour' : 'against you'
              }`
            : ''}
          . For a long trade the move is exit − entry; for a short it is entry − exit,
          so a falling price pays a short seller.
        </p>
        <p>
          Profit or loss = pips × pip value
          {r
            ? ` = ${fmt(r.pips, 1)} × ${money(pipValuePerLot(lotsN), 'USD')} = ${signedMoney(r.amountUsd, 'USD')}`
            : ''}
          . In real life the spread means you start every trade slightly underwater,
          and holding overnight can add or subtract a swap charge — small amounts that
          add up over hundreds of trades, which is one more reason to keep a journal.
        </p>
      </FormulaBox>

      <ExampleBox>
        <p>
          Short 0.20 lots from 1.0900, closed at 1.0870: price fell 0.0030, which is 30
          pips in the short seller&apos;s favour. At 0.20 lots each pip is worth $2, so
          the trade makes 30 × $2 = <strong>+$60</strong> before costs. Had price risen
          to 1.0930 instead, the same sum gives −$60 — the calculator is pleasingly
          even-handed.
        </p>
      </ExampleBox>

      <CalcFooter />
    </CalcShell>
  );
}
