// Pure maths for the ForexMasterProFX calculators hub.
//
// Everything here is EUR/USD-flavoured and deliberately simple:
//   1 standard lot = 100,000 units, 1 pip = 0.0001,
//   so 1 pip on 1 standard lot is worth $10 (USD is the quote currency).
//
// No React, no browser APIs — every function guards against invalid input
// (NaN, Infinity, zero or negative values where they make no sense) and
// returns a safe zero/empty result instead, so the UI never shows NaN.
//
// Conventions:
//   - Percentages are passed as plain numbers: 1 means 1%, 43.61 means 43.61%.
//   - Exchange rates are "US dollars per 1 unit of account currency",
//     e.g. GBP/USD 1.27 means £1 = $1.27. USD itself uses a rate of 1.
//   - Probabilities are fractions between 0 and 1.

export const CONTRACT_SIZE = 100_000; // units in 1 standard lot
export const PIP_SIZE = 0.0001; // EUR/USD pip
export const PIP_VALUE_USD_PER_LOT = CONTRACT_SIZE * PIP_SIZE; // $10

export type AccountCurrency = 'GBP' | 'USD' | 'EUR';

export const CURRENCY_SYMBOLS: Record<AccountCurrency, string> = {
  GBP: '£',
  USD: '$',
  EUR: '€',
};

/** Sensible starting exchange rates (USD per 1 unit) — always editable in the UI. */
export const DEFAULT_RATES: Record<AccountCurrency, number> = {
  GBP: 1.27, // GBP/USD
  USD: 1,
  EUR: 1.085, // EUR/USD
};

function safe(n: number): number {
  return typeof n === 'number' && Number.isFinite(n) ? n : 0;
}

function positive(n: number): number {
  const v = safe(n);
  return v > 0 ? v : 0;
}

/** Convert a USD amount into the account currency. Rate = USD per 1 unit. */
export function convertFromUsd(amountUsd: number, currency: AccountCurrency, rate: number): number {
  if (currency === 'USD') return safe(amountUsd);
  const r = positive(rate);
  if (r === 0) return 0;
  return safe(amountUsd) / r;
}

/** Convert an account-currency amount into USD. Rate = USD per 1 unit. */
export function convertToUsd(amount: number, currency: AccountCurrency, rate: number): number {
  if (currency === 'USD') return safe(amount);
  return safe(amount) * positive(rate);
}

/**
 * Value of a 1-pip move in USD for the given lot size.
 * pipValuePerLot() === 10, pipValuePerLot(0.1) === 1, pipValuePerLot(0.01) === 0.1.
 */
export function pipValuePerLot(lots = 1): number {
  return positive(lots) * PIP_VALUE_USD_PER_LOT;
}

/** Distance between two prices in pips (always positive). */
export function pipsBetween(priceA: number, priceB: number): number {
  const a = positive(priceA);
  const b = positive(priceB);
  if (a === 0 || b === 0) return 0;
  return Math.abs(a - b) / PIP_SIZE;
}

/** Round a lot size DOWN to the nearest step (default 0.01 lots). */
export function roundDownLots(lots: number, step = 0.01): number {
  const l = positive(lots);
  const s = positive(step);
  if (l === 0 || s === 0) return 0;
  // Small epsilon so 0.29 stored as 28.999… still rounds to 0.29, not 0.28.
  return Math.floor(l / s + 1e-9) * s;
}

export type PositionSizeResult = {
  /** Planned risk in account currency (balance × risk %). */
  riskAmount: number;
  /** Planned risk converted to USD. */
  riskAmountUsd: number;
  /** USD value of 1 pip on 1 standard lot (always 10 for EUR/USD). */
  pipValueUsdPerLot: number;
  /** Exact lot size before rounding. */
  exactLots: number;
  /** Lot size rounded DOWN to the nearest 0.01, so risk stays at or below plan. */
  roundedLots: number;
  /** Units traded at the rounded size (roundedLots × 100,000). */
  units: number;
  /** Actual risk in account currency if the stop is hit at the rounded size. */
  actualRisk: number;
  /** Actual risk as a percentage of the balance. */
  actualRiskPercent: number;
};

/**
 * Position size from account balance, risk % and stop distance in pips.
 * lots = risk (USD) ÷ (stop pips × $10 per pip per lot)
 */
export function positionSizeLots(input: {
  balance: number;
  riskPercent: number;
  stopPips: number;
  currency?: AccountCurrency;
  rate?: number;
}): PositionSizeResult {
  const currency = input.currency ?? 'USD';
  const rate = input.rate ?? DEFAULT_RATES[currency];
  const balance = positive(input.balance);
  const riskPercent = positive(input.riskPercent);
  const stopPips = positive(input.stopPips);

  const riskAmount = (balance * riskPercent) / 100;
  const riskAmountUsd = convertToUsd(riskAmount, currency, rate);
  const exactLots =
    stopPips > 0 ? riskAmountUsd / (stopPips * PIP_VALUE_USD_PER_LOT) : 0;
  const roundedLots = roundDownLots(exactLots, 0.01);
  const actualRiskUsd = roundedLots * stopPips * PIP_VALUE_USD_PER_LOT;
  const actualRisk = convertFromUsd(actualRiskUsd, currency, rate);

  return {
    riskAmount,
    riskAmountUsd,
    pipValueUsdPerLot: PIP_VALUE_USD_PER_LOT,
    exactLots: safe(exactLots),
    roundedLots,
    units: roundedLots * CONTRACT_SIZE,
    actualRisk,
    actualRiskPercent: balance > 0 ? (actualRisk / balance) * 100 : 0,
  };
}

/** Break-even win rate (fraction 0–1) for a reward:risk ratio, before costs. */
export function breakEvenWinRate(rewardRiskRatio: number): number {
  const r = positive(rewardRiskRatio);
  if (r === 0) return 0;
  return 1 / (1 + r);
}

export type RiskRewardResult = {
  /** Reward ÷ risk, e.g. 2 for a 1:2 trade. */
  ratio: number;
  /** Win rate needed to break even before costs, as a fraction 0–1. */
  breakEvenWinRate: number;
};

export function riskReward(riskPips: number, rewardPips: number): RiskRewardResult {
  const risk = positive(riskPips);
  const reward = positive(rewardPips);
  const ratio = risk > 0 ? reward / risk : 0;
  return { ratio: safe(ratio), breakEvenWinRate: breakEvenWinRate(ratio) };
}

export type MarginResult = {
  /** Full position value in USD (lots × 100,000 × price). */
  notionalUsd: number;
  /** Margin set aside in USD (notional ÷ leverage). */
  marginUsd: number;
};

/** Margin required for a EUR/USD position. Leverage is e.g. 30 for 1:30. */
export function marginRequired(input: {
  lots: number;
  price: number;
  leverage: number;
}): MarginResult {
  const lots = positive(input.lots);
  const price = positive(input.price);
  const leverage = positive(input.leverage);
  const notionalUsd = lots * CONTRACT_SIZE * price;
  return {
    notionalUsd: safe(notionalUsd),
    marginUsd: leverage > 0 ? safe(notionalUsd / leverage) : 0,
  };
}

export type ProfitLossResult = {
  /** Signed pips gained (positive) or lost (negative). */
  pips: number;
  /** Signed profit/loss in USD, before spread, commission and swap. */
  amountUsd: number;
};

export function profitLoss(input: {
  direction: 'long' | 'short';
  lots: number;
  entry: number;
  exit: number;
}): ProfitLossResult {
  const lots = positive(input.lots);
  const entry = positive(input.entry);
  const exit = positive(input.exit);
  if (lots === 0 || entry === 0 || exit === 0) return { pips: 0, amountUsd: 0 };
  const move = input.direction === 'long' ? exit - entry : entry - exit;
  const pips = move / PIP_SIZE;
  return { pips: safe(pips), amountUsd: safe(pips * pipValuePerLot(lots)) };
}

/**
 * Percentage gain needed to recover from a percentage loss.
 * drawdownRecovery(10) ≈ 11.11, (20) = 25, (50) = 100.
 * Returns 0 for invalid input or a loss of 100%+ (nothing left to recover with).
 */
export function drawdownRecovery(lossPercent: number): number {
  const loss = safe(lossPercent);
  if (loss <= 0 || loss >= 100) return 0;
  return (loss / (100 - loss)) * 100;
}

/**
 * Exact probability of at least one run of k consecutive losses in n trades,
 * where each trade loses with probability q (assumed independent, same q).
 *
 * Computed exactly by dynamic programming over the current run length:
 * state i (0 ≤ i < k) = probability we are mid-run of i losses and have not
 * yet seen a run of k. Each trade either extends the run (prob q) or resets
 * it to 0 (prob 1 − q); extending a run of k − 1 absorbs into the answer.
 */
export function losingStreakProbability(n: number, k: number, q: number): number {
  const trades = Math.floor(safe(n));
  const streak = Math.floor(safe(k));
  const lossProb = Math.min(1, Math.max(0, safe(q)));
  if (trades <= 0 || streak <= 0 || streak > trades || lossProb === 0) return 0;
  if (lossProb === 1) return 1;

  let states = new Array<number>(streak).fill(0);
  states[0] = 1;
  let absorbed = 0;

  for (let t = 0; t < trades; t++) {
    const next = new Array<number>(streak).fill(0);
    let total = 0;
    for (const p of states) total += p;
    next[0] = total * (1 - lossProb); // a win resets the run
    for (let i = 0; i < streak - 1; i++) {
      next[i + 1] += states[i] * lossProb;
    }
    absorbed += states[streak - 1] * lossProb; // run reaches k
    states = next;
  }
  return Math.min(1, Math.max(0, absorbed));
}

/**
 * Expectancy in R per trade.
 * expectancy(43.61, 2, 1) ≈ +0.308R.
 */
export function expectancy(winRatePercent: number, avgWinR: number, avgLossR: number): number {
  if (!Number.isFinite(winRatePercent)) return 0;
  const winRate = Math.min(100, Math.max(0, winRatePercent)) / 100;
  const win = positive(avgWinR);
  const loss = positive(avgLossR);
  return safe(winRate * win - (1 - winRate) * loss);
}

/**
 * Simplified hypothetical balance series: each trade multiplies the balance
 * by (1 + risk% × expectancy). Returns trades + 1 points, starting with the
 * opening balance. This ignores variance, costs and losing streaks — it is
 * an illustration of compounding, not a projection.
 */
export function growthIllustration(input: {
  startingBalance: number;
  riskPercent: number;
  expectancyR: number;
  trades: number;
}): number[] {
  const start = positive(input.startingBalance);
  const risk = positive(input.riskPercent) / 100;
  const exp = safe(input.expectancyR);
  const trades = Math.min(10_000, Math.max(0, Math.floor(safe(input.trades))));
  const factor = 1 + risk * exp;

  const series: number[] = [start];
  let balance = start;
  for (let i = 0; i < trades; i++) {
    balance = factor <= 0 ? 0 : balance * factor;
    if (!Number.isFinite(balance)) balance = 0;
    series.push(balance);
  }
  return series;
}

/* ---------- Calculator metadata (hub + routes) ---------- */

export type CalculatorMeta = {
  slug: string;
  title: string;
  blurb: string;
  /** Slugs of related calculators, shown at the foot of each tool page. */
  related: string[];
  /** Closing "next step" block for the tool page. */
  nextStep: { title: string; text: string; href: string; cta: string };
};

export const CALCULATORS: CalculatorMeta[] = [
  {
    slug: 'position-size',
    title: 'Position Size Calculator',
    blurb:
      'Work out exactly how many lots to trade so one losing trade costs the amount you planned — no more, no less.',
    related: ['pip-value', 'risk-to-reward', 'margin'],
    nextStep: {
      title: 'Learn the thinking behind the numbers',
      text: 'Our free Academy lesson on position sizing and risk management explains why deciding your risk before you enter is the single most important money skill in trading.',
      href: '/academy/position-sizing-and-risk-management',
      cta: 'Read the position sizing lesson',
    },
  },
  {
    slug: 'pip-value',
    title: 'Pip Value Calculator',
    blurb:
      'See what a one-pip move is worth in pounds, dollars or euros at any lot size — standard, mini or micro.',
    related: ['position-size', 'profit-loss', 'margin'],
    nextStep: {
      title: 'New to pips and lot sizes?',
      text: 'The free Academy lesson on pips and pip values walks through the same sums slowly, with plenty of worked examples.',
      href: '/academy/pips-and-pip-values',
      cta: 'Read the pips lesson',
    },
  },
  {
    slug: 'risk-to-reward',
    title: 'Risk-to-Reward Calculator',
    blurb:
      'Turn your stop and target distances into a simple 1:X ratio — and the win rate you need just to break even.',
    related: ['expectancy', 'position-size', 'losing-streak'],
    nextStep: {
      title: 'Why 1:2 changes everything',
      text: 'Our free lesson on risk-to-reward ratios shows how a 1:2 target lets you be wrong more often than you are right and still come out ahead — before costs.',
      href: '/academy/risk-to-reward-ratios',
      cta: 'Read the risk-to-reward lesson',
    },
  },
  {
    slug: 'margin',
    title: 'Margin Calculator',
    blurb:
      'See how much of your account a EUR/USD position ties up at different leverage — and why leverage never changes your risk per pip.',
    related: ['position-size', 'pip-value', 'profit-loss'],
    nextStep: {
      title: 'Leverage, explained plainly',
      text: 'The free Academy lesson on leverage and margin covers what leverage really does, why UK retail leverage is capped, and how to treat it sensibly.',
      href: '/academy/leverage-and-margin',
      cta: 'Read the leverage lesson',
    },
  },
  {
    slug: 'profit-loss',
    title: 'Profit & Loss Calculator',
    blurb:
      'Enter a long or short trade, your entry and exit, and see the pips and the money gained or lost.',
    related: ['pip-value', 'position-size', 'risk-to-reward'],
    nextStep: {
      title: 'Keep an honest record of every trade',
      text: 'Working out one result is useful; logging every result is what actually teaches you. Our journal is free and takes a minute a day.',
      href: '/journal',
      cta: 'Open the free journal',
    },
  },
  {
    slug: 'drawdown-recovery',
    title: 'Drawdown Recovery Calculator',
    blurb:
      'Lose 20% and you need 25% just to get back to where you started. See why protecting capital matters so much.',
    related: ['losing-streak', 'position-size', 'expectancy'],
    nextStep: {
      title: 'Drawdowns are part of the job',
      text: 'Our free lesson on drawdown and losing streaks explains why every honest strategy has rough patches — and how small, planned risk gets you through them.',
      href: '/academy/drawdown-and-losing-streaks',
      cta: 'Read the drawdown lesson',
    },
  },
  {
    slug: 'losing-streak',
    title: 'Losing Streak Calculator',
    blurb:
      'Long losing runs feel like something is broken. The maths says they are normal — check the exact probability for yourself.',
    related: ['drawdown-recovery', 'expectancy', 'account-growth'],
    nextStep: {
      title: 'Probability, without the headache',
      text: 'The free Academy lesson on probability and sample sizes explains why short runs of results tell you almost nothing — and what a fair sample looks like.',
      href: '/academy/probability-and-sample-sizes',
      cta: 'Read the probability lesson',
    },
  },
  {
    slug: 'expectancy',
    title: 'Expectancy Calculator',
    blurb:
      'Combine your win rate with your average win and loss to see what each trade is worth on average, in R.',
    related: ['risk-to-reward', 'losing-streak', 'account-growth'],
    nextStep: {
      title: 'Expectancy is your edge, in one number',
      text: 'Our free lesson on trading expectancy shows how win rate and reward-to-risk combine — and why neither number means much on its own.',
      href: '/academy/trading-expectancy',
      cta: 'Read the expectancy lesson',
    },
  },
  {
    slug: 'account-growth',
    title: 'Account Growth Illustration',
    blurb:
      'A simple, honest picture of how small risk and a positive expectancy compound over many trades — and how a negative one quietly shrinks an account.',
    related: ['expectancy', 'losing-streak', 'drawdown-recovery'],
    nextStep: {
      title: 'See the real diary, not a smooth line',
      text: 'Real trading is bumpier than any illustration. Neal publishes his actual once-a-day trade diary, wins and losses alike, so you can see the bumps for yourself.',
      href: '/results',
      cta: 'See the trade diary',
    },
  },
  {
    slug: 'prop-firm-readiness',
    title: 'Prop Firm Readiness Checklist',
    blurb:
      'An honest self-check before you pay a prop firm challenge fee: demo record, journal habit, drawdown rules and more.',
    related: ['position-size', 'drawdown-recovery', 'losing-streak'],
    nextStep: {
      title: 'Understand prop firms before paying a fee',
      text: 'Our free lesson on prop firms and their risks explains how challenges work, where the catch usually sits, and why fees can simply be lost.',
      href: '/academy/prop-firms-and-their-risks',
      cta: 'Read the prop firms lesson',
    },
  },
];

export function getCalculator(slug: string): CalculatorMeta | undefined {
  return CALCULATORS.find((c) => c.slug === slug);
}
