'use client';

import { useState } from 'react';
import {
  DEFAULT_RATES,
  convertFromUsd,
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
  fmt,
  isValid,
  money,
  num,
} from './shared';

const QUICK = [
  { label: 'Standard lot', lots: '1', note: '100,000 units' },
  { label: 'Mini lot', lots: '0.1', note: '10,000 units' },
  { label: 'Micro lot', lots: '0.01', note: '1,000 units' },
];

export default function PipValueCalculator() {
  const [lots, setLots] = useState('0.1');
  const [currency, setCurrency] = useState<AccountCurrency>('GBP');
  const [rate, setRate] = useState(String(DEFAULT_RATES.GBP));

  const lotsN = num(lots);
  const rateN = currency === 'USD' ? 1 : num(rate);
  const valid = isValid(lotsN, rateN) && lotsN > 0 && rateN > 0;
  const usdPerPip = valid ? pipValuePerLot(lotsN) : 0;
  const converted = valid ? convertFromUsd(usdPerPip, currency, rateN) : 0;

  return (
    <CalcShell>
      <p>
        A pip is the small standard step price moves in — 0.0001 on EUR/USD. What that
        step is worth in money depends only on your lot size. Knowing your pip value
        before you trade is how you know what a normal move will actually do to your
        account.
      </p>

      <div className="calc-form">
        <NumberField
          id="pv-lots"
          label="Position size (lots)"
          value={lots}
          onChange={setLots}
          step="0.01"
          min="0"
          help="1.00 is a standard lot, 0.10 a mini lot, 0.01 a micro lot."
        />
        <p style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {QUICK.map((q) => (
            <button
              key={q.lots}
              type="button"
              className="btn secondary"
              onClick={() => setLots(q.lots)}
            >
              {q.label} ({q.lots})
            </button>
          ))}
        </p>
        <CurrencyRateFields
          idPrefix="pv"
          currency={currency}
          rate={rate}
          onChange={(c, nextRate) => {
            setCurrency(c);
            setRate(nextRate);
          }}
        />
      </div>

      {valid ? (
        <ResultBox main={`${money(converted, currency)} per pip`}>
          <p>
            At {fmt(lotsN)} lots, every pip EUR/USD moves for or against you is worth{' '}
            <strong>{money(usdPerPip, 'USD')}</strong>
            {currency !== 'USD' ? (
              <>
                {' '}
                — about <strong>{money(converted, currency)}</strong> in your account
                currency
              </>
            ) : null}
            . A 20-pip move is therefore worth about{' '}
            {money(converted * 20, currency)}, and a 50-pip move about{' '}
            {money(converted * 50, currency)}.
          </p>
        </ResultBox>
      ) : (
        <InvalidResult />
      )}

      <h2>Quick reference</h2>
      <table>
        <thead>
          <tr>
            <th>Lot size</th>
            <th>Units</th>
            <th>Value per pip (USD)</th>
            {currency !== 'USD' ? <th>Value per pip ({currency})</th> : null}
          </tr>
        </thead>
        <tbody>
          {QUICK.map((q) => {
            const qLots = Number(q.lots);
            const usd = pipValuePerLot(qLots);
            return (
              <tr key={q.lots}>
                <td>
                  {q.label} ({fmt(qLots)} lots)
                </td>
                <td>{q.note.replace(' units', '')}</td>
                <td>{money(usd, 'USD')}</td>
                {currency !== 'USD' ? (
                  <td>{rateN > 0 ? money(convertFromUsd(usd, currency, rateN), currency) : '—'}</td>
                ) : null}
              </tr>
            );
          })}
        </tbody>
      </table>

      <FormulaBox>
        <p>
          Pip value (USD) = lots × 100,000 units × 0.0001
          {valid
            ? ` = ${fmt(lotsN)} × 100,000 × 0.0001 = ${money(usdPerPip, 'USD')} per pip`
            : ''}
          .
        </p>
        <p>
          Because EUR/USD is quoted in US dollars, the pip value comes out in dollars
          first
          {valid && currency !== 'USD'
            ? `, then converts at your rate: ${money(usdPerPip, 'USD')} ÷ ${fmt(rateN, 4)} = ${money(converted, currency)}`
            : ''}
          . It does not change as the price moves — a pip on EUR/USD is worth the same
          at 1.05 as at 1.15. What changes your pip value is your lot size, and only
          your lot size.
        </p>
      </FormulaBox>

      <ExampleBox>
        <p>
          Trading 0.25 lots, each pip is worth 0.25 × $10 = $2.50. If price moves 20
          pips in your favour, that is 20 × $2.50 = <strong>$50</strong> before costs —
          and if it moves 20 pips against you, it is $50 the other way. Same sum, both
          directions, which is why sizing comes before hoping.
        </p>
      </ExampleBox>

      <CalcFooter />
    </CalcShell>
  );
}
