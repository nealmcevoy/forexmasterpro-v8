'use client';

import { useState } from 'react';
import {
  DEFAULT_RATES,
  convertFromUsd,
  marginRequired,
  pipValuePerLot,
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
} from './shared';

export default function MarginCalculator() {
  const [lots, setLots] = useState('0.1');
  const [price, setPrice] = useState('1.0850');
  const [leverage, setLeverage] = useState('30');
  const [currency, setCurrency] = useState<AccountCurrency>('GBP');
  const [rate, setRate] = useState(String(DEFAULT_RATES.GBP));

  const lotsN = num(lots);
  const priceN = num(price);
  const leverageN = num(leverage);
  const rateN = currency === 'USD' ? 1 : num(rate);
  const valid =
    isValid(lotsN, priceN, leverageN, rateN) &&
    lotsN > 0 &&
    priceN > 0 &&
    leverageN > 0 &&
    rateN > 0;
  const r = valid ? marginRequired({ lots: lotsN, price: priceN, leverage: leverageN }) : null;
  const marginConverted = r ? convertFromUsd(r.marginUsd, currency, rateN) : 0;
  const notionalConverted = r ? convertFromUsd(r.notionalUsd, currency, rateN) : 0;

  return (
    <CalcShell>
      <p>
        Margin is the deposit your broker sets aside while a position is open. It is
        not a fee and it is not your maximum loss — it is simply the good-faith amount
        required to hold the position at your chosen leverage.
      </p>

      <div className="calc-form">
        <NumberField
          id="mg-lots"
          label="Position size (lots)"
          value={lots}
          onChange={setLots}
          step="0.01"
          min="0"
        />
        <NumberField
          id="mg-price"
          label="EUR/USD price"
          value={price}
          onChange={setPrice}
          step="0.0001"
          min="0"
          help="Roughly where EUR/USD is trading now. The exact figure only nudges the result."
        />
        <SelectField
          id="mg-leverage"
          label="Leverage"
          value={leverage}
          onChange={setLeverage}
          options={[
            { value: '30', label: '1:30 (UK retail maximum for major pairs)' },
            { value: '50', label: '1:50' },
            { value: '100', label: '1:100' },
            { value: '200', label: '1:200' },
            { value: '500', label: '1:500' },
          ]}
        />
        <CurrencyRateFields
          idPrefix="mg"
          currency={currency}
          rate={rate}
          onChange={(c, nextRate) => {
            setCurrency(c);
            setRate(nextRate);
          }}
        />
      </div>

      {r ? (
        <ResultBox main={`${money(marginConverted, currency)} margin`}>
          <p>
            {fmt(lotsN)} lots at {fmt(priceN, 4)} is a position worth{' '}
            <strong>{money(r.notionalUsd, 'USD')}</strong> (the notional value
            {currency !== 'USD' ? `, about ${money(notionalConverted, currency)}` : ''}).
            At 1:{fmtIntLeverage(leverageN)} leverage, the margin set aside is{' '}
            <strong>{money(r.marginUsd, 'USD')}</strong>
            {currency !== 'USD' ? (
              <>
                {' '}
                — about <strong>{money(marginConverted, currency)}</strong>
              </>
            ) : null}
            .
          </p>
          <p>
            Whatever the leverage, each pip on this position is worth{' '}
            {money(pipValuePerLot(lotsN), 'USD')}. Leverage changes the deposit, not
            the risk.
          </p>
        </ResultBox>
      ) : (
        <InvalidResult />
      )}

      <FormulaBox>
        <p>
          Notional value = lots × 100,000 × price
          {r
            ? ` = ${fmt(lotsN)} × 100,000 × ${fmt(priceN, 4)} = ${money(r.notionalUsd, 'USD')}`
            : ''}
          .
        </p>
        <p>
          Margin = notional value ÷ leverage
          {r
            ? ` = ${money(r.notionalUsd, 'USD')} ÷ ${fmtIntLeverage(leverageN)} = ${money(r.marginUsd, 'USD')}`
            : ''}
          .
        </p>
        <p>
          Here is the part worth remembering: <strong>leverage does not change your
          risk per pip.</strong> One standard lot is $10 per pip at 1:30 and $10 per
          pip at 1:500. Higher leverage only lets you open a bigger position with a
          smaller deposit — which is precisely how small accounts get wiped out.
          Position size, decided by your planned risk, is what protects you; leverage
          is just the plumbing.
        </p>
      </FormulaBox>

      <ExampleBox>
        <p>
          One standard lot of EUR/USD at 1.0850 is worth 1 × 100,000 × 1.0850 =
          $108,500. At 1:30 leverage the margin is $108,500 ÷ 30 ={' '}
          <strong>$3,616.67</strong>. At 1:500 it would be only $217 — but the position
          would still move $10 per pip, so a routine 36-pip move against you would
          cost more than the entire margin set aside. Small deposit, same risk.
        </p>
      </ExampleBox>

      <CalcFooter />
    </CalcShell>
  );
}

function fmtIntLeverage(n: number): string {
  return Number.isFinite(n) ? String(Math.round(n)) : '—';
}
