// ForexMasterProFX V8 — owner-supplied reference data.
// Backtesting figures are the owner's corrected manual records.
// Do NOT change them without verified source data + owner approval.

export const STRIPE_CHECKOUT_URL =
  'https://buy.stripe.com/3cI00j2BqenB3Fk8v9ffy00';
export const STRIPE_PRODUCT_ID = 'prod_Vixwq1N4JfZmMl';
export const STRIPE_PRICE_ID = 'price_1UhW0GFuPcm1238FmM5pkCLY';

export const PRICING_TIERS = [
  { name: 'Founding', price: 9.99, limit: 'First 100 paying members', note: 'Locked in while continuously subscribed.' },
  { name: 'Second tier', price: 14.99, limit: 'Next 200 members', note: '' },
  { name: 'Third tier', price: 19.99, limit: 'Next 200 members', note: '' },
  { name: 'Established', price: 29.99, limit: 'Standard membership', note: 'Eventual mainstream price.' },
] as const;
// Future elite tier £49.99–£79.99 is NOT advertised as an existing product.

export type BacktestMonth = { month: string; wins: number; losses: number; note?: string };
export const BACKTEST_MONTHS: BacktestMonth[] = [
  { month: 'January', wins: 9, losses: 8 },
  { month: 'February', wins: 5, losses: 14, note: 'Corrected 1 Dec 2026.' },
  { month: 'March', wins: 6, losses: 12 },
  { month: 'April', wins: 11, losses: 10 },
  { month: 'May', wins: 8, losses: 9 },
  { month: 'June', wins: 9, losses: 10 },
  { month: 'July', wins: 9, losses: 12 },
  { month: 'August', wins: 10, losses: 9 },
  { month: 'September', wins: 10, losses: 12 },
  { month: 'October', wins: 8, losses: 10 },
  { month: 'November', wins: 5, losses: 14 },
  { month: 'December', wins: 9, losses: 8, note: 'Incomplete — to 23rd only.' },
];

export function backtestTotals() {
  const wins = BACKTEST_MONTHS.reduce((s, m) => s + m.wins, 0);
  const losses = BACKTEST_MONTHS.reduce((s, m) => s + m.losses, 0);
  const total = wins + losses;
  // Each win = +2R, each loss = -1R, before trading costs.
  const netR = wins * 2 - losses;
  const winRate = total ? (wins / total) * 100 : 0;
  const profitFactor = losses ? (wins * 2) / losses : 0;
  const expectancy = total ? netR / total : 0;
  return { wins, losses, total, netR, winRate, profitFactor, expectancy };
}

export const LESSONS = [
  { stage: 1, title: 'Forex Foundations', lessons: [
    { n: 1, title: 'What is forex?', body: 'Currencies trade in pairs. You buy one currency and sell the other at the same time. Price moves are measured in pips.' },
    { n: 2, title: 'Pips, lots and leverage', body: 'A pip is the smallest standard price move. Position size — not the pair — decides how much a pip is worth to you.' },
    { n: 3, title: 'The major pairs', body: 'EUR/USD is our primary pair. One pair, learned properly, beats five pairs traded badly.' },
    { n: 4, title: 'Trading sessions', body: 'Sydney, Tokyo, London, New York. Each session has its own character. Our setup comes from the Sydney session.' },
    { n: 5, title: 'Brokers and spreads', body: 'Spreads are the cost of doing business. They widen when things get busy or quiet. Check your broker.' },
  ]},
  { stage: 2, title: 'Risk and Discipline', lessons: [
    { n: 6, title: 'Risk first, size second', body: 'Decide the risk first, then work out the size. Never the other way round.' },
    { n: 7, title: 'Position sizing', body: 'Risk a fixed small percentage per trade. One bad day should never wipe out a week of good ones.' },
    { n: 8, title: 'Stop losses', body: 'A stop loss is decided before you enter: when price breaks above or below the Sydney range, the stop is the most recent defined swing back inside the range — not from how much you feel like losing.' },
    { n: 9, title: 'Risk of ruin', body: 'Lose too much per trade and a normal losing streak ends the account. Small risk is what keeps you in the game.' },
    { n: 10, title: 'Journaling', body: 'A journal stops you lying to yourself. Log every trade: pair, setup, risk, what the rules said, and the result — win or lose.' },
  ]},
  { stage: 3, title: 'Master the Sydney Breakout', lessons: [
    { n: 11, title: 'Marking the Sydney range', body: 'Mark the high and low of the Sydney session. That range is the whole setup.' },
    { n: 12, title: 'The confirmed 5-minute close', body: 'Wait for a five-minute candle to close outside the range with a body break — the candle body, not just a wick, must close beyond the high or low. Once it has, take the trade. No close, no trade.' },
    { n: 13, title: 'Entry, stop and target', body: 'Enter on the breakout, stop at the most recent defined swing back inside the range, target 1:2 risk-to-reward.' },
    { n: 14, title: 'No-trade days', body: 'No break, no trade. If the range hasn\'t broken by 12:00 UK time, it\'s a no-trade day. Some of the best trading days are the ones where you do nothing.' },
    { n: 15, title: 'False breakouts', body: 'False breakouts happen. That is why the stop exists, and why one trade a day is the rule.' },
  ]},
  { stage: 4, title: 'Becoming a Consistent Trader', lessons: [
    { n: 16, title: 'Trading sessions in depth', body: 'Sydney forms the range; London and New York bring the movement. Trade your session, not all of them.' },
    { n: 17, title: 'Backtesting honestly', body: 'Backtesting shows what a strategy did in the past. It does not guarantee the future. Keep losing months visible.' },
    { n: 18, title: 'Forward testing and demo', body: 'Test on demo before risking real money. Record every eligible setup and every no-trade decision.' },
    { n: 19, title: 'Prop firms', body: 'Prop firms offer funded accounts with strict rules. Practise managing drawdown limits before paying for a challenge.' },
    { n: 20, title: 'Your trading routine', body: 'One strategy. One trade a day. Same rules, every time. Consistency over excitement.' },
  ]},
];

export const PARTNERS = [
  { name: 'FTMO', url: 'https://join.ftmo.com/GhSWqhydbtoNKWWkqgHr', kind: 'Prop firm' },
  { name: 'Blue Guardian', url: 'https://blueguardian.com/?afmc=1us0', kind: 'Prop firm' },
  { name: 'The 5%ers', url: 'https://www.the5ers.com/?afmc=16k5', kind: 'Prop firm' },
  { name: 'TradingView', url: 'https://www.tradingview.com/?aff_id=138217', kind: 'Charting' },
  { name: 'IC Markets', url: '', kind: 'Broker — affiliate link coming soon' },
  { name: 'Vantage', url: '', kind: 'Broker — affiliate link coming soon' },
];

export type Trade = {
  id: string; pair: string; direction: 'Long' | 'Short'; date: string;
  entry: number | null; stop: number | null; take_profit: number | null;
  result_r: number | null; plan_followed: boolean | null; emotion: string; notes: string;
  screenshot_path: string | null; created_at?: string;
};

export const RISK_WARNING =
  'Forex is high-risk; most retail traders lose money. Education only — no signals, no trade calls, no guaranteed returns. Past performance does not guarantee future results.';
