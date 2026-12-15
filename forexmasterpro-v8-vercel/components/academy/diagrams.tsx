// Original educational SVG diagrams for the Academy.
// All prices and trades shown are illustrative examples, not live data.
import type { ReactNode } from 'react';

const NAVY = '#0b1e3a';
const NAVY2 = '#12294d';
const GOLD = '#c9a227';
const GOLD2 = '#e6c65a';
const GREEN = '#1d7a4d';
const RED = '#b3261e';
const MUTED = '#5a6b84';
const LINE = '#d8d2bf';
const PANEL = '#fffdf6';

function Frame({ label, children, height = 340 }: { label: string; children: ReactNode; height?: number }) {
  return (
    <svg viewBox={`0 0 640 ${height}`} role="img" aria-label={label} className="diagram-svg">
      <rect x="1" y="1" width="638" height={height - 2} rx="12" fill={PANEL} stroke={LINE} />
      {children}
    </svg>
  );
}

function T({ x, y, children, size = 14, fill = NAVY, anchor = 'middle', weight = 600 }: {
  x: number; y: number; children: ReactNode; size?: number; fill?: string;
  anchor?: 'start' | 'middle' | 'end'; weight?: number;
}) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill} textAnchor={anchor} fontWeight={weight} fontFamily="system-ui, sans-serif">
      {children}
    </text>
  );
}

function Leader({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />;
}

/* 1 — Candlestick anatomy */
export function CandlestickAnatomy() {
  return (
    <Frame label="Diagram of bullish and bearish candlesticks showing high, low, open and close">
      <T x={170} y={36} size={16}>Bullish candle — price rose</T>
      <T x={470} y={36} size={16}>Bearish candle — price fell</T>
      {/* bullish */}
      <line x1={170} y1={70} x2={170} y2={280} stroke={GREEN} strokeWidth="3" />
      <rect x={140} y={115} width={60} height={115} fill={GREEN} rx="3" />
      <Leader x1={172} y1={70} x2={235} y2={70} /><T x={242} y={75} anchor="start" size={13}>High</T>
      <Leader x1={202} y1={115} x2={235} y2={115} /><T x={242} y={120} anchor="start" size={13}>Close</T>
      <Leader x1={202} y1={230} x2={235} y2={230} /><T x={242} y={235} anchor="start" size={13}>Open</T>
      <Leader x1={172} y1={280} x2={235} y2={280} /><T x={242} y={285} anchor="start" size={13}>Low</T>
      <T x={170} y={172} fill="#fff" size={13}>body</T>
      {/* bearish */}
      <line x1={470} y1={70} x2={470} y2={280} stroke={RED} strokeWidth="3" />
      <rect x={440} y={115} width={60} height={115} fill={RED} rx="3" />
      <Leader x1={472} y1={70} x2={535} y2={70} /><T x={542} y={75} anchor="start" size={13}>High</T>
      <Leader x1={502} y1={115} x2={535} y2={115} /><T x={542} y={120} anchor="start" size={13}>Open</T>
      <Leader x1={502} y1={230} x2={535} y2={230} /><T x={542} y={235} anchor="start" size={13}>Close</T>
      <Leader x1={472} y1={280} x2={535} y2={280} /><T x={542} y={285} anchor="start" size={13}>Low</T>
      <T x={470} y={172} fill="#fff" size={13}>body</T>
      <T x={320} y={322} size={13} fill={MUTED}>The thin lines above and below the body are the wicks (shadows).</T>
    </Frame>
  );
}

/* 2 — Currency pair pricing */
export function CurrencyPairPricing() {
  return (
    <Frame label="Diagram explaining EUR/USD equals 1.0850: base currency, quote currency and price" height={300}>
      <rect x={70} y={60} width={150} height={80} rx="12" fill={NAVY} />
      <T x={145} y={108} size={34} fill="#fff">EUR</T>
      <T x={145} y={168} size={13}>Base currency</T>
      <T x={145} y={188} size={12} fill={MUTED} weight={400}>the currency you</T>
      <T x={145} y={204} size={12} fill={MUTED} weight={400}>buy or sell</T>
      <T x={245} y={112} size={30} fill={MUTED}>/</T>
      <rect x={270} y={60} width={150} height={80} rx="12" fill={GOLD} />
      <T x={345} y={108} size={34} fill="#1a1400">USD</T>
      <T x={345} y={168} size={13}>Quote currency</T>
      <T x={345} y={188} size={12} fill={MUTED} weight={400}>the price is quoted</T>
      <T x={345} y={204} size={12} fill={MUTED} weight={400}>in this currency</T>
      <T x={445} y={112} size={30} fill={MUTED}>=</T>
      <rect x={470} y={60} width={130} height={80} rx="12" fill="#fff" stroke={NAVY} strokeWidth="2" />
      <T x={535} y={108} size={30}>1.0850</T>
      <T x={535} y={168} size={13}>Price</T>
      <rect x={120} y={232} width={400} height={44} rx="10" fill="#fdf3cd" stroke={GOLD} />
      <T x={320} y={260} size={15}>1 euro costs 1.0850 US dollars</T>
    </Frame>
  );
}

/* 3 — Pip movement */
export function PipMovement() {
  const ticks = Array.from({ length: 11 }, (_, i) => 90 + i * 46);
  return (
    <Frame label="Diagram showing a move from 1.0850 to 1.0860 is ten pips" height={280}>
      <T x={90} y={80} size={26}>1.085<tspan fill={RED}>0</tspan></T>
      <T x={550} y={80} size={26}>1.086<tspan fill={RED}>0</tspan></T>
      <T x={320} y={112} size={14} fill={MUTED}>the fourth decimal place is the pip</T>
      <line x1={90} y1={170} x2={550} y2={170} stroke={NAVY} strokeWidth="3" />
      {ticks.map((x, i) => (
        <g key={i}>
          <line x1={x} y1={158} x2={x} y2={182} stroke={NAVY} strokeWidth="2" />
          {i > 0 && <T x={x - 23} y={150} size={11} fill={GREEN}>+1</T>}
        </g>
      ))}
      <path d="M90 215 L550 215" stroke={GREEN} strokeWidth="3" markerEnd="url(#pipArrow)" />
      <defs>
        <marker id="pipArrow" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto">
          <path d="M0 0 L8 3 L0 6 Z" fill={GREEN} />
        </marker>
      </defs>
      <T x={320} y={248} size={17} fill={GREEN}>10 pips</T>
    </Frame>
  );
}

/* 4 — Lot sizes */
export function LotSizes() {
  const rows = [
    { name: 'Standard lot', units: '100,000 units', pip: '$10 per pip', w: 400, fill: NAVY, tc: '#fff' },
    { name: 'Mini lot', units: '10,000 units', pip: '$1 per pip', w: 250, fill: NAVY2, tc: '#fff' },
    { name: 'Micro lot', units: '1,000 units', pip: '$0.10 per pip', w: 140, fill: GOLD, tc: '#1a1400' },
  ];
  return (
    <Frame label="Diagram comparing standard, mini and micro lot sizes and their pip values on EUR/USD" height={300}>
      <T x={320} y={38} size={15}>Lot sizes on EUR/USD (pip values in US dollars)</T>
      {rows.map((r, i) => {
        const y = 66 + i * 66;
        return (
          <g key={r.name}>
            <T x={36} y={y + 30} anchor="start" size={14}>{r.name}</T>
            <rect x={180} y={y} width={r.w} height={44} rx="8" fill={r.fill} />
            <T x={192} y={y + 28} anchor="start" size={14} fill={r.tc}>{r.units} · {r.pip}</T>
          </g>
        );
      })}
      <T x={320} y={282} size={12} fill={MUTED} weight={400}>Bar lengths are illustrative, not to scale. You can also trade fractions, such as 0.20 lots.</T>
    </Frame>
  );
}

/* 5 — Bid / ask / spread */
export function BidAskSpread() {
  return (
    <Frame label="Diagram showing bid price 1.0849, ask price 1.0851 and a two pip spread" height={300}>
      <rect x={80} y={70} width={190} height={96} rx="12" fill={RED} />
      <T x={175} y={108} size={15} fill="#fff">BID — you sell at</T>
      <T x={175} y={146} size={30} fill="#fff">1.0849</T>
      <rect x={370} y={70} width={190} height={96} rx="12" fill={GREEN} />
      <T x={465} y={108} size={15} fill="#fff">ASK — you buy at</T>
      <T x={465} y={146} size={30} fill="#fff">1.0851</T>
      <path d="M278 118 L362 118" stroke={GOLD} strokeWidth="4" />
      <T x={320} y={100} size={14} fill="#6b5200">spread</T>
      <T x={320} y={146} size={14} fill="#6b5200">2 pips</T>
      <rect x={110} y={200} width={420} height={56} rx="10" fill="#fdf3cd" stroke={GOLD} />
      <T x={320} y={224} size={14}>The spread is your trading cost.</T>
      <T x={320} y={246} size={14}>Price must move 2 pips in your favour just to break even.</T>
    </Frame>
  );
}

/* 6 — Leverage and margin */
export function LeverageAndMargin() {
  return (
    <Frame label="Diagram showing 1000 pounds at 1 to 30 leverage controls a 30000 pound position" height={320}>
      <rect x={50} y={70} width={170} height={90} rx="12" fill={NAVY} />
      <T x={135} y={108} size={26} fill="#fff">£1,000</T>
      <T x={135} y={136} size={13} fill={GOLD2}>your deposit (margin)</T>
      <path d="M232 115 L330 115" stroke={GOLD} strokeWidth="4" markerEnd="url(#levArrow)" />
      <defs>
        <marker id="levArrow" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto">
          <path d="M0 0 L8 3 L0 6 Z" fill={GOLD} />
        </marker>
      </defs>
      <T x={281} y={96} size={14}>1:30 leverage</T>
      <rect x={342} y={70} width={240} height={90} rx="12" fill="#fff" stroke={NAVY} strokeWidth="2" />
      <T x={462} y={108} size={26}>£30,000</T>
      <T x={462} y={136} size={13} fill={MUTED}>position you control</T>
      <rect x={50} y={196} width={258} height={84} rx="10" fill="#e7f4ec" stroke={GREEN} />
      <T x={179} y={228} size={14} fill={GREEN}>Price moves 1% for you</T>
      <T x={179} y={256} size={16} fill={GREEN}>+£300 (+30% of account)</T>
      <rect x={324} y={196} width={258} height={84} rx="10" fill="#fbeae9" stroke={RED} />
      <T x={453} y={228} size={14} fill={RED}>Price moves 1% against you</T>
      <T x={453} y={256} size={16} fill={RED}>−£300 (−30% of account)</T>
    </Frame>
  );
}

/* 7 — Session overlaps */
export function SessionOverlaps() {
  const x0 = 130, x1 = 600, span = x1 - x0;
  const hx = (h: number) => x0 + (h / 24) * span;
  const rows = [
    { name: 'Sydney', segs: [[21, 24], [0, 6]], fill: '#7a6a2f' },
    { name: 'Tokyo', segs: [[0, 9]], fill: '#3e5c8a' },
    { name: 'London', segs: [[8, 17]], fill: NAVY },
    { name: 'New York', segs: [[13, 22]], fill: '#8a3e3e' },
  ];
  return (
    <Frame label="Diagram of approximate forex trading session times in GMT showing overlaps" height={320}>
      <T x={320} y={34} size={15}>Approximate session windows (GMT)</T>
      <rect x={hx(13)} y={52} width={hx(17) - hx(13)} height={196} fill="#fdf3cd" opacity="0.8" />
      {rows.map((r, i) => {
        const y = 64 + i * 48;
        return (
          <g key={r.name}>
            <T x={118} y={y + 22} anchor="end" size={14}>{r.name}</T>
            {r.segs.map(([a, b], j) => (
              <rect key={j} x={hx(a)} y={y} width={hx(b) - hx(a)} height={32} rx="6" fill={r.fill} />
            ))}
          </g>
        );
      })}
      {[0, 4, 8, 12, 16, 20, 24].map((h) => (
        <g key={h}>
          <line x1={hx(h)} y1={252} x2={hx(h)} y2={262} stroke={MUTED} />
          <T x={hx(h)} y={280} size={12} fill={MUTED}>{String(h).padStart(2, '0')}:00</T>
        </g>
      ))}
      <T x={(hx(13) + hx(17)) / 2} y={302} size={12} fill="#6b5200">London–New York overlap: usually the busiest period</T>
    </Frame>
  );
}

/* 8 — Market structure */
export function MarketStructure() {
  return (
    <Frame label="Diagram showing higher highs and higher lows in an uptrend, lower highs and lower lows in a downtrend">
      <T x={165} y={36} size={15} fill={GREEN}>Uptrend: higher highs, higher lows</T>
      <polyline points="40,280 90,190 130,235 185,140 225,185 285,95" fill="none" stroke={GREEN} strokeWidth="3" />
      <T x={90} y={178} size={12}>HH</T><T x={130} y={256} size={12}>HL</T>
      <T x={185} y={128} size={12}>HH</T><T x={225} y={206} size={12}>HL</T>
      <T x={285} y={83} size={12}>HH</T>
      <line x1={320} y1={50} x2={320} y2={300} stroke={LINE} strokeWidth="2" />
      <T x={475} y={36} size={15} fill={RED}>Downtrend: lower highs, lower lows</T>
      <polyline points="355,95 405,185 445,140 500,235 540,190 600,280" fill="none" stroke={RED} strokeWidth="3" />
      <T x={405} y={206} size={12}>LL</T><T x={445} y={128} size={12}>LH</T>
      <T x={500} y={256} size={12}>LL</T><T x={540} y={178} size={12}>LH</T>
      <T x={600} y={302} size={12}>LL</T>
      <T x={320} y={328} size={12} fill={MUTED} weight={400}>HH = higher high · HL = higher low · LH = lower high · LL = lower low</T>
    </Frame>
  );
}

/* 9 — Support and resistance */
export function SupportResistance() {
  return (
    <Frame label="Diagram showing price bouncing between a resistance level above and a support level below">
      <rect x={50} y={66} width={540} height={26} fill="#fbeae9" />
      <line x1={50} y1={79} x2={590} y2={79} stroke={RED} strokeWidth="2" strokeDasharray="8 5" />
      <T x={320} y={58} size={14} fill={RED}>Resistance — price has turned down here before</T>
      <rect x={50} y={248} width={540} height={26} fill="#e7f4ec" />
      <line x1={50} y1={261} x2={590} y2={261} stroke={GREEN} strokeWidth="2" strokeDasharray="8 5" />
      <T x={320} y={298} size={14} fill={GREEN}>Support — price has turned up here before</T>
      <polyline points="70,200 140,84 210,210 280,88 350,196 420,82 490,214 560,150" fill="none" stroke={NAVY} strokeWidth="3" />
      {[[140, 84], [280, 88], [420, 82], [210, 210], [350, 196], [490, 214]].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="6" fill="none" stroke={GOLD} strokeWidth="3" />
      ))}
      <T x={320} y={328} size={12} fill={MUTED} weight={400}>Treat levels as zones, not exact lines — and they can break.</T>
    </Frame>
  );
}

/* 10 — Breakout vs false breakout */
export function BreakoutVsFalse() {
  return (
    <Frame label="Two diagrams: a genuine breakout closing above resistance, and a false breakout where only the wick pokes above">
      <T x={165} y={36} size={15} fill={GREEN}>Breakout</T>
      <line x1={40} y1={130} x2={300} y2={130} stroke={RED} strokeWidth="2" strokeDasharray="8 5" />
      <T x={300} y={120} anchor="end" size={12} fill={RED}>resistance</T>
      <polyline points="50,220 95,170 130,215 170,175" fill="none" stroke={NAVY} strokeWidth="3" />
      <line x1={205} y1={95} x2={205} y2={185} stroke={GREEN} strokeWidth="3" />
      <rect x={190} y={100} width={30} height={70} fill={GREEN} rx="3" />
      <polyline points="225,120 260,85 295,60" fill="none" stroke={GREEN} strokeWidth="3" />
      <T x={165} y={262} size={13}>Candle body closes above</T>
      <T x={165} y={282} size={13}>the level, price follows through</T>
      <line x1={320} y1={50} x2={320} y2={300} stroke={LINE} strokeWidth="2" />
      <T x={480} y={36} size={15} fill={RED}>False breakout</T>
      <line x1={345} y1={130} x2={605} y2={130} stroke={RED} strokeWidth="2" strokeDasharray="8 5" />
      <T x={605} y={120} anchor="end" size={12} fill={RED}>resistance</T>
      <polyline points="355,220 400,170 435,215 470,175" fill="none" stroke={NAVY} strokeWidth="3" />
      <line x1={510} y1={88} x2={510} y2={200} stroke={RED} strokeWidth="3" />
      <rect x={495} y={150} width={30} height={45} fill={RED} rx="3" />
      <polyline points="530,185 565,225 600,255" fill="none" stroke={RED} strokeWidth="3" />
      <T x={480} y={262} size={13}>Only the wick pokes above,</T>
      <T x={480} y={282} size={13}>price falls back inside</T>
    </Frame>
  );
}

/* 11 — Risk to reward */
export function RiskToReward() {
  return (
    <Frame label="Diagram showing a 1 to 2 risk to reward trade: risk 50 pounds to target 100 pounds" height={320}>
      <line x1={90} y1={90} x2={430} y2={90} stroke={GREEN} strokeWidth="2" strokeDasharray="8 5" />
      <T x={440} y={95} anchor="start" size={14} fill={GREEN}>Target: +2R (+£100)</T>
      <line x1={90} y1={190} x2={430} y2={190} stroke={NAVY} strokeWidth="3" />
      <T x={440} y={195} anchor="start" size={14}>Entry</T>
      <line x1={90} y1={240} x2={430} y2={240} stroke={RED} strokeWidth="2" strokeDasharray="8 5" />
      <T x={440} y={245} anchor="start" size={14} fill={RED}>Stop: −1R (−£50)</T>
      <rect x={150} y={90} width={56} height={100} fill={GREEN} opacity="0.85" rx="4" />
      <T x={178} y={146} fill="#fff" size={14}>2R</T>
      <rect x={150} y={190} width={56} height={50} fill={RED} opacity="0.85" rx="4" />
      <T x={178} y={220} fill="#fff" size={14}>1R</T>
      <T x={320} y={292} size={13} fill={MUTED} weight={400}>At 1:2 you can lose more often than you win and still come out ahead — before costs.</T>
    </Frame>
  );
}

/* 12 — Position sizing */
export function PositionSizing() {
  const boxes = [
    { t1: 'Account', t2: '£5,000', fill: NAVY, tc: '#fff' },
    { t1: 'Risk 1%', t2: '£50', fill: NAVY2, tc: '#fff' },
    { t1: 'Stop distance', t2: '25 pips', fill: '#3e5c8a', tc: '#fff' },
    { t1: 'Position size', t2: '0.20 lots', fill: GOLD, tc: '#1a1400' },
  ];
  return (
    <Frame label="Diagram showing position sizing steps: account 5000 pounds, risk 1 percent equals 50 pounds, 25 pip stop gives 0.20 lots" height={280}>
      <T x={320} y={40} size={15}>Sizing a trade from the risk outwards</T>
      {boxes.map((b, i) => {
        const x = 36 + i * 152;
        return (
          <g key={b.t1}>
            <rect x={x} y={90} width={132} height={92} rx="12" fill={b.fill} />
            <T x={x + 66} y={126} size={13} fill={b.tc}>{b.t1}</T>
            <T x={x + 66} y={158} size={20} fill={b.tc}>{b.t2}</T>
            {i < 3 && <T x={x + 142} y={144} size={22} fill={MUTED}>→</T>}
          </g>
        );
      })}
      <T x={320} y={228} size={13} fill={MUTED} weight={400}>Size = amount risked ÷ stop distance. Simplified example; exchange rates also play a part.</T>
      <T x={320} y={252} size={13} fill={MUTED} weight={400}>A wider stop means a smaller position for the same £50 risk.</T>
    </Frame>
  );
}

/* 13 — Stop and target placement */
export function StopAndTarget() {
  return (
    <Frame label="Diagram showing entry on a breakout, stop at the swing inside the range, target at twice the risk">
      <rect x={60} y={130} width={250} height={130} fill="#eef2f8" stroke={LINE} />
      <T x={185} y={152} size={13} fill={MUTED}>range</T>
      <line x1={60} y1={130} x2={590} y2={130} stroke={NAVY} strokeWidth="2" strokeDasharray="8 5" />
      <polyline points="80,220 130,165 180,225 230,170 280,215" fill="none" stroke={NAVY} strokeWidth="3" />
      <circle cx={280} cy={215} r="7" fill="none" stroke={RED} strokeWidth="3" />
      <line x1={330} y1={105} x2={330} y2={190} stroke={GREEN} strokeWidth="3" />
      <rect x={315} y={110} width={30} height={65} fill={GREEN} rx="3" />
      <polyline points="350,125 420,95 500,70" fill="none" stroke={GREEN} strokeWidth="3" />
      <line x1={60} y1={52} x2={590} y2={52} stroke={GREEN} strokeWidth="2" strokeDasharray="8 5" />
      <T x={590} y={44} anchor="end" size={13} fill={GREEN}>Target (2R)</T>
      <T x={590} y={122} anchor="end" size={13}>Entry — body close above range</T>
      <line x1={60} y1={215} x2={590} y2={215} stroke={RED} strokeWidth="2" strokeDasharray="8 5" />
      <T x={590} y={238} anchor="end" size={13} fill={RED}>Stop — most recent swing inside the range (1R)</T>
      <T x={320} y={312} size={12} fill={MUTED} weight={400}>Target distance is twice the stop distance: a 1:2 trade.</T>
    </Frame>
  );
}

/* 14 — Equity curve and drawdown */
export function EquityDrawdown() {
  return (
    <Frame label="Diagram of an equity curve rising overall with a drawdown shaded from peak to trough">
      <line x1={70} y1={40} x2={70} y2={290} stroke={MUTED} strokeWidth="2" />
      <line x1={70} y1={290} x2={600} y2={290} stroke={MUTED} strokeWidth="2" />
      <T x={70} y={30} size={13} fill={MUTED}>Account value (R)</T>
      <T x={600} y={316} anchor="end" size={13} fill={MUTED}>Trades over time →</T>
      <path d="M70 262 L140 228 L200 244 L260 196 L320 150 L370 196 L420 232 L480 168 L540 116 L595 84"
        fill="none" stroke={NAVY} strokeWidth="3" />
      <path d="M320 150 L370 196 L420 232 L420 150 Z" fill={RED} opacity="0.16" />
      <line x1={320} y1={150} x2={420} y2={150} stroke={RED} strokeWidth="2" strokeDasharray="6 4" />
      <circle cx={320} cy={150} r="5" fill={NAVY} />
      <circle cx={420} cy={232} r="5" fill={RED} />
      <T x={370} y={138} size={13} fill={RED}>peak</T>
      <T x={448} y={238} anchor="start" size={13} fill={RED}>trough</T>
      <T x={370} y={268} size={14} fill={RED}>drawdown</T>
      <T x={170} y={110} size={13} fill={MUTED} weight={400}>A rising account still has</T>
      <T x={170} y={130} size={13} fill={MUTED} weight={400}>losing stretches inside it.</T>
    </Frame>
  );
}

/* 15 — Losing streaks */
export function LosingStreaks() {
  const data = [
    { n: 3, p: 17.6 }, { n: 4, p: 9.8 }, { n: 5, p: 5.5 },
    { n: 6, p: 3.1 }, { n: 7, p: 1.7 }, { n: 8, p: 1.0 },
  ];
  const base = 272, maxH = 190;
  return (
    <Frame label="Bar chart of the probability of losing streaks at a 56 percent loss rate">
      <T x={320} y={36} size={15}>Chance of N losses in a row from any given trade</T>
      <T x={320} y={58} size={13} fill={MUTED} weight={400}>Illustrative maths at a 56% loss rate (44% win rate)</T>
      {data.map((d, i) => {
        const x = 92 + i * 84;
        const h = (d.p / 20) * maxH;
        return (
          <g key={d.n}>
            <rect x={x} y={base - h} width={54} height={h} rx="5" fill={i < 2 ? NAVY2 : i < 4 ? '#8a3e3e' : RED} />
            <T x={x + 27} y={base - h - 10} size={13}>{d.p.toFixed(1)}%</T>
            <T x={x + 27} y={base + 22} size={13} fill={MUTED}>{d.n} losses</T>
          </g>
        );
      })}
      <line x1={70} y1={base} x2={600} y2={base} stroke={MUTED} strokeWidth="2" />
      <T x={320} y={326} size={12} fill={MUTED} weight={400}>Over hundreds of trades, a run of five losses is not bad luck — it is expected.</T>
    </Frame>
  );
}

/* 16 — Sydney breakout example */
export function SydneyBreakoutExample() {
  return (
    <Frame label="Diagram of the Sydney Breakout: range marked, five minute candle body closing above, entry, stop at swing inside, target at 1 to 2">
      <rect x={60} y={140} width={280} height={120} fill="#eef2f8" stroke={LINE} />
      <T x={200} y={162} size={13} fill={MUTED}>Sydney session range</T>
      <line x1={60} y1={140} x2={600} y2={140} stroke={NAVY} strokeWidth="2" strokeDasharray="8 5" />
      <T x={64} y={132} anchor="start" size={12}>range high</T>
      <line x1={60} y1={260} x2={340} y2={260} stroke={NAVY} strokeWidth="2" strokeDasharray="8 5" />
      <T x={64} y={280} anchor="start" size={12}>range low</T>
      {/* candles inside range */}
      {[[105, 175, 215, GREEN], [150, 195, 240, RED], [195, 170, 205, GREEN], [240, 200, 245, RED], [285, 185, 228, GREEN]].map(([x, top, bot, c], i) => (
        <g key={i}>
          <line x1={Number(x) + 11} y1={Number(top) - 14} x2={Number(x) + 11} y2={Number(bot) + 14} stroke={String(c)} strokeWidth="2" />
          <rect x={Number(x)} y={Number(top)} width={22} height={Number(bot) - Number(top)} fill={String(c)} rx="2" />
        </g>
      ))}
      <circle cx={251} cy={245} r="8" fill="none" stroke={RED} strokeWidth="3" />
      {/* breakout candle */}
      <line x1={376} y1={92} x2={376} y2={185} stroke={GREEN} strokeWidth="3" />
      <rect x={361} y={98} width={30} height={72} fill={GREEN} rx="3" />
      <T x={376} y={80} size={12} fill={GREEN}>5-min body close</T>
      <T x={376} y={64} size={12} fill={GREEN}>above the range</T>
      <polyline points="400,118 470,92 545,66" fill="none" stroke={GREEN} strokeWidth="3" />
      <line x1={340} y1={52} x2={600} y2={52} stroke={GREEN} strokeWidth="2" strokeDasharray="8 5" />
      <T x={600} y={44} anchor="end" size={13} fill={GREEN}>Target (2R)</T>
      <line x1={340} y1={245} x2={600} y2={245} stroke={RED} strokeWidth="2" strokeDasharray="8 5" />
      <T x={600} y={238} anchor="end" size={13} fill={RED}>Stop — swing inside range (1R)</T>
      <T x={600} y={132} anchor="end" size={13}>Entry</T>
      <T x={320} y={322} size={12} fill={MUTED} weight={400}>One trade a day. No break by 12:00 UK time means no trade that day.</T>
    </Frame>
  );
}

export const DIAGRAMS: Record<string, { component: () => ReactNode; caption: string }> = {
  'candlestick-anatomy': { component: CandlestickAnatomy, caption: 'Candlestick anatomy: open, high, low and close.' },
  'currency-pair-pricing': { component: CurrencyPairPricing, caption: 'Reading a currency pair price.' },
  'pip-movement': { component: PipMovement, caption: 'A pip is the fourth decimal place on EUR/USD.' },
  'lot-sizes': { component: LotSizes, caption: 'Lot sizes and what a pip is worth at each size.' },
  'bid-ask-spread': { component: BidAskSpread, caption: 'Bid, ask and the spread between them.' },
  'leverage-and-margin': { component: LeverageAndMargin, caption: 'Leverage magnifies gains and losses equally.' },
  'session-overlaps': { component: SessionOverlaps, caption: 'Approximate trading session windows in GMT; times shift with daylight saving.' },
  'market-structure': { component: MarketStructure, caption: 'Market structure in uptrends and downtrends.' },
  'support-and-resistance': { component: SupportResistance, caption: 'Support and resistance as zones where price reacted before.' },
  'breakout-vs-false-breakout': { component: BreakoutVsFalse, caption: 'A body close beyond a level versus a wick that falls back.' },
  'risk-to-reward': { component: RiskToReward, caption: 'A 1:2 risk-to-reward trade in R multiples.' },
  'position-sizing': { component: PositionSizing, caption: 'Working out position size from the amount you are willing to risk.' },
  'stop-and-target-placement': { component: StopAndTarget, caption: 'Stop at the swing inside the range, target at twice the risk.' },
  'equity-curve-and-drawdown': { component: EquityDrawdown, caption: 'Drawdown is the fall from a peak to the following trough.' },
  'losing-streaks': { component: LosingStreaks, caption: 'Losing streaks are a normal part of any strategy with a win rate below 50%.' },
  'sydney-breakout-example': { component: SydneyBreakoutExample, caption: 'The Sydney Breakout setup: range, confirmed body close, stop and target.' },
};
