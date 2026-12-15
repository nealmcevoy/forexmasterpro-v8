import type { ChartSpec } from '@/lib/replay-exercises';

// Illustrative candlestick chart for the guided replay exercises.
// Every chart is synthetic teaching material and is labelled as such in
// the caption. Lines carry text labels (never colour alone) so the
// chart reads correctly for colour-blind visitors and in print.

const NAVY = '#0b1e3a';
const GOLD = '#c9a227';
const GREEN = '#1d7a4d';
const RED = '#b3261e';
const MUTED = '#5a6b84';
const LINE = '#d8d2bf';
const PANEL = '#fffdf6';

const W = 640;
const H = 360;
const PLOT_LEFT = 18;
const PLOT_RIGHT = 452;
const PLOT_TOP = 34;
const PLOT_BOTTOM = 318;
const LABEL_X = 462;

const fmt = (p: number) => p.toFixed(4);

type PriceLine = {
  price: number;
  label: string;
  colour: string;
  dash: string;
  width: number;
};

export default function ExerciseChart({ chart }: { chart: ChartSpec }) {
  const lines: PriceLine[] = [];
  if (chart.rangeHigh !== undefined)
    lines.push({ price: chart.rangeHigh, label: `Range high ${fmt(chart.rangeHigh)}`, colour: GOLD, dash: '7 4', width: 2 });
  if (chart.rangeLow !== undefined)
    lines.push({ price: chart.rangeLow, label: `Range low ${fmt(chart.rangeLow)}`, colour: GOLD, dash: '7 4', width: 2 });
  if (chart.entry !== undefined)
    lines.push({ price: chart.entry, label: `Entry ${fmt(chart.entry)}`, colour: NAVY, dash: '', width: 2 });
  if (chart.stop !== undefined)
    lines.push({ price: chart.stop, label: `Stop ${fmt(chart.stop)}`, colour: RED, dash: '3 3', width: 2 });
  if (chart.target !== undefined)
    lines.push({ price: chart.target, label: `Target ${fmt(chart.target)}`, colour: GREEN, dash: '10 4', width: 2 });

  const prices = [
    ...chart.candles.flatMap((c) => [c.h, c.l]),
    ...lines.map((l) => l.price),
  ];
  const rawMin = Math.min(...prices);
  const rawMax = Math.max(...prices);
  const pad = Math.max((rawMax - rawMin) * 0.12, 0.0006);
  const min = rawMin - pad;
  const max = rawMax + pad;
  const y = (p: number) => PLOT_TOP + ((max - p) / (max - min)) * (PLOT_BOTTOM - PLOT_TOP);

  const n = chart.candles.length;
  const slot = (PLOT_RIGHT - PLOT_LEFT) / n;
  const bodyW = Math.min(slot * 0.58, 44);
  const cx = (i: number) => PLOT_LEFT + slot * i + slot / 2;

  // Keep line labels from overlapping: nudge apart if closer than 15px.
  const sorted = [...lines].sort((a, b) => y(a.price) - y(b.price));
  const labelY = new Map<PriceLine, number>();
  let last = -Infinity;
  for (const l of sorted) {
    const yy = Math.max(y(l.price) + 4, last + 15);
    labelY.set(l, yy);
    last = yy;
  }

  return (
    <figure className="replay-chart">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Illustrative example chart, not real market data. ${chart.caption}`}
      >
        <rect x="1" y="1" width={W - 2} height={H - 2} rx="12" fill={PANEL} stroke={LINE} />
        <text x={PLOT_LEFT} y={22} fontSize={12} fill={MUTED} fontWeight={600} fontFamily="system-ui, sans-serif">
          EUR/USD · 5-minute candles · illustrative
        </text>

        {/* range shading */}
        {chart.rangeHigh !== undefined && chart.rangeLow !== undefined ? (
          <rect
            x={PLOT_LEFT}
            y={y(chart.rangeHigh)}
            width={PLOT_RIGHT - PLOT_LEFT}
            height={Math.max(y(chart.rangeLow) - y(chart.rangeHigh), 0)}
            fill="#fdf3cd"
            opacity={0.55}
          />
        ) : null}

        {/* price lines with text labels */}
        {lines.map((l) => (
          <g key={l.label}>
            <line
              x1={PLOT_LEFT}
              y1={y(l.price)}
              x2={PLOT_RIGHT}
              y2={y(l.price)}
              stroke={l.colour}
              strokeWidth={l.width}
              strokeDasharray={l.dash || undefined}
            />
            <text
              x={LABEL_X}
              y={labelY.get(l)}
              fontSize={12.5}
              fill={l.colour}
              fontWeight={700}
              fontFamily="system-ui, sans-serif"
            >
              {l.label}
            </text>
          </g>
        ))}

        {/* candles */}
        {chart.candles.map((c, i) => {
          const up = c.c >= c.o;
          const colour = up ? GREEN : RED;
          const top = y(Math.max(c.o, c.c));
          const bottom = y(Math.min(c.o, c.c));
          return (
            <g key={i}>
              <line x1={cx(i)} y1={y(c.h)} x2={cx(i)} y2={y(c.l)} stroke={colour} strokeWidth={2} />
              <rect
                x={cx(i) - bodyW / 2}
                y={top}
                width={bodyW}
                height={Math.max(bottom - top, 2)}
                fill={colour}
                rx={2}
              />
            </g>
          );
        })}

        {/* annotations */}
        {(chart.annotations ?? []).map((a, i) => {
          const candle = chart.candles[a.candleIndex];
          if (!candle) return null;
          const above = a.position === 'above';
          const anchorY = above ? y(candle.h) : y(candle.l);
          const textY = above ? anchorY - 12 : anchorY + 20;
          const clampedY = Math.min(Math.max(textY, 40), H - 14);
          const textX = Math.min(Math.max(cx(a.candleIndex), 90), PLOT_RIGHT - 70);
          return (
            <g key={i}>
              <line
                x1={cx(a.candleIndex)}
                y1={anchorY}
                x2={textX}
                y2={above ? clampedY + 4 : clampedY - 12}
                stroke={MUTED}
                strokeWidth={1}
                strokeDasharray="3 3"
              />
              <text
                x={textX}
                y={clampedY}
                fontSize={12.5}
                fill={NAVY}
                fontWeight={700}
                textAnchor="middle"
                fontFamily="system-ui, sans-serif"
              >
                {a.label}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption>
        <strong>Illustrative example — not real market data.</strong> {chart.caption}
      </figcaption>
    </figure>
  );
}
