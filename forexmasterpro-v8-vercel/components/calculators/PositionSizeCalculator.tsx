'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  CURRENCY_SYMBOLS,
  DEFAULT_RATES,
  pipsBetween,
  positionSizeLots,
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
  fmtInt,
  isValid,
  money,
  num,
} from './shared';

export default function PositionSizeCalculator() {
  const [balance, setBalance] = useState('1000');
  const [currency, setCurrency] = useState<AccountCurrency>('GBP');
  const [rate, setRate] = useState(String(DEFAULT_RATES.GBP));
  const [riskPercent, setRiskPercent] = useState('1');
  const [stopPips, setStopPips] = useState('15');
  const [entry, setEntry] = useState('');
  const [stopPrice, setStopPrice] = useState('');

  const bal = num(balance);
  const riskPct = num(riskPercent);
  const rateN = currency === 'USD' ? 1 : num(rate);

  // Optional entry/stop prices override the pips box when both are filled in.
  const derivedPips = pipsBetween(num(entry), num(stopPrice));
  const usingPrices = entry.trim() !== '' && stopPrice.trim() !== '' && derivedPips > 0;
  const pips = usingPrices ? derivedPips : num(stopPips);

  const valid =
    isValid(bal, riskPct, pips, rateN) && bal > 0 && riskPct > 0 && pips > 0 && rateN > 0;
  const r = valid
    ? positionSizeLots({ balance: bal, riskPercent: riskPct, stopPips: pips, currency, rate: rateN })
    : null;
  const symbol = CURRENCY_SYMBOLS[currency];

  return (
    <CalcShell>
      <p>
        Position sizing is simply deciding, before you enter, how much money one losing
        trade is allowed to cost — then letting that decision set your lot size. It is
        the habit that keeps a normal run of losses survivable. This calculator does
        the sum for EUR/USD, where one standard lot (100,000 units) moves $10 per pip.
      </p>

      <div className="calc-form">
        <NumberField
          id="ps-balance"
          label={`Account balance (${symbol})`}
          value={balance}
          onChange={setBalance}
          step="any"
          min="0"
        />
        <CurrencyRateFields
          idPrefix="ps"
          currency={currency}
          rate={rate}
          onChange={(c, nextRate) => {
            setCurrency(c);
            setRate(nextRate);
          }}
        />
        <NumberField
          id="ps-risk"
          label="Risk per trade (%)"
          value={riskPercent}
          onChange={setRiskPercent}
          step="0.1"
          min="0"
          help={
            r
              ? `That is ${money(r.riskAmount, currency)} of your ${money(bal, currency)} account on this one trade. Many beginners use 0.5–1% while learning.`
              : 'Many beginners use 0.5–1% of their account per trade while learning.'
          }
        />
        <NumberField
          id="ps-stop-pips"
          label="Stop-loss distance (pips)"
          value={stopPips}
          onChange={setStopPips}
          step="0.1"
          min="0"
          help="How far your stop sits from your entry. A wider stop means a smaller position — the risk in money stays the same."
        />
        <p className="muted small">
          Prefer prices? Fill in both boxes below and we will work the pip distance out
          for you instead.
        </p>
        <NumberField
          id="ps-entry"
          label="Entry price (optional)"
          value={entry}
          onChange={setEntry}
          step="0.0001"
          min="0"
        />
        <NumberField
          id="ps-stop-price"
          label="Stop-loss price (optional)"
          value={stopPrice}
          onChange={setStopPrice}
          step="0.0001"
          min="0"
          help={
            usingPrices
              ? `Using your prices: the stop is ${fmt(derivedPips, 1)} pips from the entry.`
              : undefined
          }
        />
      </div>

      {r ? (
        <ResultBox main={`${fmt(r.roundedLots)} lots`}>
          <p>
            Exact size before rounding: <strong>{fmt(r.exactLots, 4)} lots</strong>. We
            round <strong>down</strong> to the nearest 0.01 lots, so your risk stays at
            or below the amount you planned — never above it.
          </p>
          <p>
            That is <strong>{fmtInt(r.units)} units</strong> of EUR/USD. If the stop is
            hit, you lose about <strong>{money(r.actualRisk, currency)}</strong> (
            {fmt(r.actualRiskPercent)}% of your account), against a planned risk of{' '}
            {money(r.riskAmount, currency)}.
          </p>
          {r.roundedLots === 0 ? (
            <p>
              <strong>Careful:</strong> the exact size rounds down to zero at 0.01-lot
              steps. Your planned risk is too small for this stop distance on a
              standard account — the honest options are a smaller stop (only if the
              strategy truly allows it), a demo account while you learn, or no trade.
              Never round up beyond your planned risk to &ldquo;make it fit&rdquo;.
            </p>
          ) : null}
          {riskPct > 2 ? (
            <p>
              <strong>A gentle word:</strong> risking more than 2% per trade means a
              perfectly normal losing streak (see our{' '}
              <Link href="/calculators/losing-streak" style={{ color: '#e6c65a' }}>
                losing streak calculator
              </Link>
              ) can do serious damage. Small and steady survives; big and brave
              usually doesn&apos;t.
            </p>
          ) : null}
        </ResultBox>
      ) : (
        <InvalidResult />
      )}

      <FormulaBox>
        <p>The sum, step by step:</p>
        <ol>
          <li>
            <strong>Risk in money</strong> = balance × risk %{' '}
            {r
              ? `= ${money(bal, currency)} × ${fmt(riskPct)}% = ${money(r.riskAmount, currency)}${
                  currency !== 'USD' ? ` (about ${money(r.riskAmountUsd, 'USD')})` : ''
                }`
              : ''}
            .
          </li>
          <li>
            <strong>Cost of the stop per lot</strong> = stop pips × $10 per pip{' '}
            {r ? `= ${fmt(pips, 1)} × $10 = ${money(pips * 10, 'USD')} per standard lot` : ''}.
          </li>
          <li>
            <strong>Lots</strong> = risk ÷ cost of the stop{' '}
            {r
              ? `= ${money(r.riskAmountUsd, 'USD')} ÷ ${money(pips * 10, 'USD')} = ${fmt(r.exactLots, 4)} lots, rounded down to ${fmt(r.roundedLots)} lots`
              : ''}
            .
          </li>
        </ol>
        <p>
          Notice what is <em>not</em> in the sum: how confident you feel. The size comes
          from your balance, your chosen risk and the stop distance — the same
          mechanical inputs every time. That is rather the point.
        </p>
      </FormulaBox>

      <ExampleBox>
        <p>
          A $1,000 account risking 1% with a 15-pip stop: risk is $10, the stop costs
          15 × $10 = $150 per standard lot, so the exact size is $10 ÷ $150 = 0.0667
          lots — traded as <strong>0.06 lots</strong> after rounding down, risking $9
          if the stop is hit. Slightly less than planned, which is exactly how it
          should be.
        </p>
      </ExampleBox>

      <CalcFooter />
    </CalcShell>
  );
}
