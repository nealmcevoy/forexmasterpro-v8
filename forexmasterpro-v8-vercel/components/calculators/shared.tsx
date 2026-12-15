'use client';

import { useRef, type ReactNode } from 'react';
import { markCalculatorUsed } from '@/lib/learning-store';
import { trackEvent } from '@/lib/analytics';
import { RISK_WARNING } from '@/lib/data';
import {
  CURRENCY_SYMBOLS,
  DEFAULT_RATES,
  type AccountCurrency,
} from '@/lib/calculators';

/* ---------- Number parsing & formatting ---------- */

/** Parse a text input into a finite number, or NaN if it isn't one yet. */
export function num(value: string): number {
  if (value.trim() === '') return NaN;
  const n = Number(value);
  return Number.isFinite(n) ? n : NaN;
}

export function isValid(...values: number[]): boolean {
  return values.every((v) => Number.isFinite(v));
}

const nf = (dp: number) =>
  new Intl.NumberFormat('en-GB', { minimumFractionDigits: dp, maximumFractionDigits: dp });

export function fmt(n: number, dp = 2): string {
  return Number.isFinite(n) ? nf(dp).format(n) : '—';
}

export function fmtInt(n: number): string {
  return Number.isFinite(n) ? nf(0).format(n) : '—';
}

/** Signed R value, e.g. +0.31R / −0.20R. */
export function fmtR(n: number, dp = 2): string {
  if (!Number.isFinite(n)) return '—';
  const sign = n > 0 ? '+' : n < 0 ? '−' : '';
  return `${sign}${fmt(Math.abs(n), dp)}R`;
}

export function money(amount: number, currency: AccountCurrency, dp = 2): string {
  if (!Number.isFinite(amount)) return '—';
  const sign = amount < 0 ? '−' : '';
  return `${sign}${CURRENCY_SYMBOLS[currency]}${fmt(Math.abs(amount), dp)}`;
}

export function signedMoney(amount: number, currency: AccountCurrency, dp = 2): string {
  if (!Number.isFinite(amount)) return '—';
  if (amount === 0) return money(0, currency, dp);
  return `${amount > 0 ? '+' : '−'}${CURRENCY_SYMBOLS[currency]}${fmt(Math.abs(amount), dp)}`;
}

/** Probability fraction (0–1) as a percentage string. */
export function pct(fraction: number, dp = 1): string {
  return Number.isFinite(fraction) ? `${fmt(fraction * 100, dp)}%` : '—';
}

/* ---------- Shell & building blocks ---------- */

/**
 * Wraps every calculator. The first interaction (typing, choosing,
 * ticking, clicking) marks a calculator as used for achievements.
 */
export function CalcShell({ children }: { children: ReactNode }) {
  const marked = useRef(false);
  const mark = () => {
    if (!marked.current) {
      marked.current = true;
      markCalculatorUsed();
    }
  };
  // Analytics (consent-gated in lib/analytics): first real input change
  // counts as using the calculator, once per calculator per session.
  // CalcShell gets no slug prop, so it is read from the page path
  // (/calculators/<slug>).
  const trackUse = () => {
    try {
      const calculator =
        window.location.pathname.match(/\/calculators\/([^/]+)/)?.[1] ?? 'unknown';
      const key = `fmp-calc-tracked-${calculator}`;
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
      trackEvent('calculator_use', { calculator });
    } catch {
      // Storage blocked or no window: skip rather than break the tool.
    }
  };
  return (
    <div
      onChange={() => {
        mark();
        trackUse();
      }}
      onClick={mark}
    >
      {children}
    </div>
  );
}

export function NumberField({
  id,
  label,
  value,
  onChange,
  step,
  min,
  help,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  step?: string;
  min?: string;
  help?: string;
}) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        step={step ?? 'any'}
        min={min}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {help ? (
        <p className="muted small" style={{ marginTop: -8, marginBottom: 12 }}>
          {help}
        </p>
      ) : null}
    </div>
  );
}

export function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  help,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  help?: string;
}) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {help ? (
        <p className="muted small" style={{ marginTop: -8, marginBottom: 12 }}>
          {help}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Account-currency picker plus the exchange-rate field used to convert
 * USD pip values. The rate is "US dollars per 1 unit of account currency"
 * (GBP/USD 1.27 means £1 = $1.27). Hidden when the account is in USD.
 * Changing currency resets the rate to a sensible starting value.
 */
export function CurrencyRateFields({
  idPrefix,
  currency,
  rate,
  onChange,
}: {
  idPrefix: string;
  currency: AccountCurrency;
  rate: string;
  onChange: (currency: AccountCurrency, rate: string) => void;
}) {
  const pair = currency === 'GBP' ? 'GBP/USD' : 'EUR/USD';
  const unit = currency === 'GBP' ? '£1' : '€1';
  return (
    <>
      <SelectField
        id={`${idPrefix}-currency`}
        label="Account currency"
        value={currency}
        onChange={(v) => {
          const next = v as AccountCurrency;
          onChange(next, String(DEFAULT_RATES[next]));
        }}
        options={[
          { value: 'GBP', label: 'Pounds (£ GBP)' },
          { value: 'USD', label: 'US dollars ($ USD)' },
          { value: 'EUR', label: 'Euros (€ EUR)' },
        ]}
      />
      {currency !== 'USD' ? (
        <NumberField
          id={`${idPrefix}-rate`}
          label={`Exchange rate — ${pair} (how many US dollars ${unit} buys)`}
          value={rate}
          onChange={(v) => onChange(currency, v)}
          step="0.0001"
          min="0"
          help="EUR/USD pip values are in US dollars, so we convert using this rate. It starts at a round example figure — update it to roughly today's rate for a closer answer."
        />
      ) : null}
    </>
  );
}

/** Navy result panel. Pass `main` for the headline figure. */
export function ResultBox({ main, children }: { main: ReactNode; children?: ReactNode }) {
  return (
    <section className="calc-result" aria-live="polite">
      <div className="calc-result-main">{main}</div>
      {children}
    </section>
  );
}

export function InvalidResult({ children }: { children?: ReactNode }) {
  return (
    <ResultBox main="—">
      <p>{children ?? 'Enter numbers above zero in each box and your result will appear here.'}</p>
    </ResultBox>
  );
}

/** Worked explanation with the visitor's own numbers substituted in. */
export function FormulaBox({ children }: { children: ReactNode }) {
  return (
    <section className="calc-formula">
      <h2>How it works</h2>
      {children}
    </section>
  );
}

/** One clearly labelled illustrative example. */
export function ExampleBox({ children }: { children: ReactNode }) {
  return (
    <section className="card" style={{ margin: '20px 0' }}>
      <span className="step-chip">Illustrative example</span>
      <div style={{ marginTop: 10 }}>{children}</div>
    </section>
  );
}

/** Risk warning + contract-specification line that closes every tool. */
export function CalcFooter() {
  return (
    <>
      <p className="warn">{RISK_WARNING}</p>
      <p className="calc-warning">
        Illustrative only — check your broker&apos;s contract specifications before trading.
        Figures exclude spread, commission and overnight swap unless stated, and real
        execution can differ from these tidy sums.
      </p>
    </>
  );
}
