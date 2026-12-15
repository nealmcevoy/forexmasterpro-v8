import Link from 'next/link';

const NAVY = '#0b1e3a';
const NAVY2 = '#12294d';
const GOLD = '#c9a227';
const GOLD2 = '#e6c65a';
const MUTED = '#5a6b84';
const LINE = '#d8d2bf';
const PANEL = '#fffdf6';

function Box({
  x,
  y,
  w,
  h,
  fill,
  stroke,
  title,
  titleFill,
  lines,
  lineFill,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  stroke: string;
  title: string;
  titleFill: string;
  lines: string[];
  lineFill: string;
}) {
  const cx = x + w / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="14" fill={fill} stroke={stroke} strokeWidth="2" />
      <text
        x={cx}
        y={y + 38}
        fontSize="19"
        fontWeight="800"
        fill={titleFill}
        textAnchor="middle"
        fontFamily="system-ui, sans-serif"
      >
        {title}
      </text>
      {lines.map((line, i) => (
        <text
          key={line}
          x={cx}
          y={y + 64 + i * 20}
          fontSize="13.5"
          fill={lineFill}
          textAnchor="middle"
          fontFamily="system-ui, sans-serif"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2, label }: { x1: number; y1: number; x2: number; y2: number; label: string }) {
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2 - 10} y2={y2} stroke={GOLD} strokeWidth="3" />
      <path d={`M ${x2 - 12} ${y2 - 7} L ${x2} ${y2} L ${x2 - 12} ${y2 + 7} Z`} fill={GOLD} />
      <text
        x={(x1 + x2) / 2}
        y={y1 - 12}
        fontSize="12.5"
        fontWeight="600"
        fill={NAVY}
        textAnchor="middle"
        fontFamily="system-ui, sans-serif"
      >
        {label}
      </text>
    </g>
  );
}

/**
 * Visual guide to how the recommended tools fit together, with a plain-English
 * explanation and an honest cost summary. Server component; linkable via
 * id="workspace" (e.g. /tools#workspace).
 */
export default function WorkspaceGuide() {
  return (
    <section id="workspace" aria-labelledby="workspace-heading">
      <h2 id="workspace-heading" style={{ marginTop: 32 }}>
        How your trading workspace fits together
      </h2>
      <p>
        This is the setup Neal actually uses, and it is simpler than it might look.
        Two tools are for looking at charts, one is where trades are placed, and
        ForexMasterProFX sits alongside all of it for learning and journaling.
        Nothing here needs to be expensive, and most of it is free.
      </p>

      <figure className="workspace-diagram">
        <svg
          viewBox="0 0 920 470"
          role="img"
          aria-label="Diagram of the trading workspace. TradingView is used for chart analysis and historical practice, with the LuxAlgo Sessions indicator running inside it to draw the Sydney range. Separately, a broker or prop firm account is accessed through MT5 or another supported platform for demo practice and execution where supported. ForexMasterProFX sits alongside both, providing education, the strategy, the journal and trader development."
        >
          <rect x="1" y="1" width="918" height="468" rx="14" fill={PANEL} stroke={LINE} />

          {/* Row 1: analysis */}
          <text x="30" y="34" fontSize="13" fontWeight="800" letterSpacing="1.5" fill={MUTED} fontFamily="system-ui, sans-serif">
            ANALYSE
          </text>
          <Box
            x={30}
            y={48}
            w={274}
            h={118}
            fill={NAVY}
            stroke={NAVY}
            title="TradingView"
            titleFill="#ffffff"
            lines={['Chart analysis', 'Historical practice (Bar Replay)']}
            lineFill="#cdd8e8"
          />
          <Arrow x1={304} y1={107} x2={392} y2={107} label="indicator runs inside" />
          <Box
            x={392}
            y={48}
            w={274}
            h={118}
            fill="#ffffff"
            stroke={GOLD}
            title="LuxAlgo Sessions"
            titleFill={NAVY}
            lines={['Draws the Sydney range', 'A visual aid, not a signal']}
            lineFill={MUTED}
          />

          {/* Connector between the two rows */}
          <line x1={161} y1={166} x2={161} y2={252} stroke={MUTED} strokeWidth="2" strokeDasharray="5 5" />
          <text x={175} y={204} fontSize="13" fontWeight="600" fill={NAVY} fontFamily="system-ui, sans-serif">
            You do the analysis here…
          </text>
          <text x={175} y={226} fontSize="13" fontWeight="600" fill={NAVY} fontFamily="system-ui, sans-serif">
            …and place trades there. They sit side by side.
          </text>

          {/* Row 2: execution */}
          <text x="30" y="276" fontSize="13" fontWeight="800" letterSpacing="1.5" fill={MUTED} fontFamily="system-ui, sans-serif">
            PRACTISE &amp; EXECUTE
          </text>
          <Box
            x={30}
            y={290}
            w={274}
            h={118}
            fill="#ffffff"
            stroke={NAVY2}
            title="Broker or Prop Firm"
            titleFill={NAVY}
            lines={['Your account, or a prop', 'firm evaluation account']}
            lineFill={MUTED}
          />
          <Arrow x1={304} y1={349} x2={392} y2={349} label="account accessed via" />
          <Box
            x={392}
            y={290}
            w={274}
            h={118}
            fill="#ffffff"
            stroke={NAVY2}
            title="MT5 or Supported Platform"
            titleFill={NAVY}
            lines={['Demo practice, and execution', 'where your provider supports it']}
            lineFill={MUTED}
          />

          {/* Alongside: ForexMasterProFX */}
          <Box
            x={692}
            y={48}
            w={198}
            h={360}
            fill={NAVY}
            stroke={GOLD}
            title="ForexMasterProFX"
            titleFill={GOLD2}
            lines={[
              'Alongside everything',
              '',
              'Education — the Academy',
              'The Sydney breakout',
              'strategy, step by step',
              'Your trading journal',
              'Trader development',
              'and community',
            ]}
            lineFill="#cdd8e8"
          />
          <line x1={666} y1={107} x2={692} y2={107} stroke={MUTED} strokeWidth="2" strokeDasharray="5 5" />
          <line x1={666} y1={349} x2={692} y2={349} stroke={MUTED} strokeWidth="2" strokeDasharray="5 5" />

          <text x={342} y={442} fontSize="13" fill={MUTED} textAnchor="middle" fontFamily="system-ui, sans-serif">
            One pair (EUR/USD), one trade a day, same rules every time.
          </text>
        </svg>
        <figcaption className="small muted">
          Your workspace at a glance: TradingView and LuxAlgo Sessions for analysis, your
          broker or prop firm account (via MT5 or a supported platform) for practice and
          execution, and ForexMasterProFX alongside for education, strategy, journaling
          and development.
        </figcaption>
      </figure>

      <h3>What connects to what, in plain English</h3>
      <ul>
        <li>
          <strong>TradingView and LuxAlgo Sessions sit alongside your broker or prop
          firm account — they are not connected to it.</strong> LuxAlgo Sessions is an
          indicator that runs inside TradingView and draws the Sydney session range on
          your chart so you can see the high and low clearly. It does not place trades
          and it does not tell you which way price will go.
        </li>
        <li>
          <strong>Analysis happens on TradingView.</strong> That is where you mark the
          range, watch for a 5-minute candle to close outside it with a body break, and
          practise on historical charts with Bar Replay.
        </li>
        <li>
          <strong>Execution happens on MT5 (MetaTrader 5) or whichever platform your
          broker or prop firm supports.</strong> If you decide to trade, you place the
          order there yourself, using the levels you identified on your chart. Always
          check which platforms your provider actually supports — do not assume a
          connection exists between your charting tool and your account.
        </li>
        <li>
          <strong>ForexMasterProFX is where you learn and keep yourself honest:</strong>{' '}
          the free Academy, the strategy rules, your personal journal, and — if you
          choose it — the Premium community for accountability. It does not connect to
          your trading account either, and it never sends signals.
        </li>
      </ul>

      <h3>What it all costs</h3>
      <p>
        Let&apos;s be straight about money, because this is where beginners often get
        talked into spending far too much, far too soon.
      </p>
      <table>
        <thead>
          <tr>
            <th>Part of the workspace</th>
            <th>Cost</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>ForexMasterProFX Academy</td>
            <td>Free</td>
            <td>All lessons, free forever.</td>
          </tr>
          <tr>
            <td>ForexMasterProFX journal</td>
            <td>Free</td>
            <td>Your personal cloud trading journal.</td>
          </tr>
          <tr>
            <td>Start Here roadmap</td>
            <td>Free</td>
            <td>A step-by-step path from learning to practice.</td>
          </tr>
          <tr>
            <td>TradingView</td>
            <td>Free plan, optional paid plans</td>
            <td>
              The free plan is enough to get started. Paid plans exist if you later
              want more — check TradingView for current plans and prices.
            </td>
          </tr>
          <tr>
            <td>LuxAlgo Sessions</td>
            <td>Check current availability</td>
            <td>
              Availability and pricing are set by LuxAlgo — check their site for the
              current position. You can also draw the range manually for free.
            </td>
          </tr>
          <tr>
            <td>Demo accounts</td>
            <td>Free</td>
            <td>Practise with pretend money while you learn the rules.</td>
          </tr>
          <tr>
            <td>Prop firm evaluation fees</td>
            <td>Optional — and can be lost</td>
            <td>
              Only if you choose that route, and only once you are consistent on demo.
              Fees are at risk and funding is never guaranteed.
            </td>
          </tr>
          <tr>
            <td>Premium community</td>
            <td>Optional — £9.99/month</td>
            <td>
              Founding membership for accountability and support. The education stands
              on its own whether you join or not.
            </td>
          </tr>
          <tr>
            <td>Your personal trading capital</td>
            <td>At risk</td>
            <td>
              If you trade with real money, it can be lost. Leveraged forex is
              high-risk and most retail traders lose money.
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        <strong>You do not need expensive subscriptions to become a competent trader.</strong>{' '}
        A free chart, a free demo account, the free Academy and an honest journal will
        take you a very long way. Spend money later, if at all, only when you know
        exactly what problem it solves. If you are just starting out, the{' '}
        <Link href="/start-here">Start Here roadmap</Link> walks you through it in
        order.
      </p>
    </section>
  );
}
