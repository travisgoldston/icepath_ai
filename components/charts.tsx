/**
 * Hand-rolled SVG charts. No charting library — the existing icepath.app
 * codebase uses hand-built SVG the same way (its Sparkline precedent).
 * All charts here render demonstration data only.
 *
 * Chart colors are the token values (glacier #2E7FC2, bright #398DD6,
 * brand #68B0E8) as literals: SVG presentation attributes cannot take
 * CSS var() reliably, so the literals are kept in sync with @theme here.
 */

function pointsFor(values: number[], width: number, height: number, pad = 6) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  return values
    .map((v, i) => {
      const x = pad + (i * (width - pad * 2)) / (values.length - 1);
      const y = height - pad - ((v - min) / span) * (height - pad * 2);
      return { x, y, value: v };
    });
}

export function TrendLine({
  values,
  width = 520,
  height = 160,
  color = "#2e7fc2",
  label,
}: {
  values: number[];
  width?: number;
  height?: number;
  color?: string;
  label: string;
}) {
  const pts = pointsFor(values, width, height);
  const points = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const first = pts[0];
  const last = pts[pts.length - 1];
  const area = `${first.x},${height - 6} ${points} ${last.x},${height - 6}`;
  const gridYs = [0.25, 0.5, 0.75].map((f) => 6 + f * (height - 12));
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full"
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid meet"
    >
      {gridYs.map((y) => (
        <line
          key={y}
          x1="6"
          x2={width - 6}
          y1={y}
          y2={y}
          stroke="#e3ebf3"
          strokeWidth="1"
        />
      ))}
      <polygon points={area} fill={color} opacity="0.08" />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      <circle cx={last.x} cy={last.y} r="4" fill={color} />
      <text
        x={Math.min(last.x - 4, width - 30)}
        y={Math.max(last.y - 10, 12)}
        textAnchor="end"
        fontSize="12"
        fontWeight="600"
        fill="#102b49"
      >
        {last.value}
      </text>
      <text
        x={first.x + 4}
        y={Math.max(first.y - 10, 12)}
        fontSize="12"
        fontWeight="500"
        fill="#5c6f84"
      >
        {first.value}
      </text>
    </svg>
  );
}

export function Donut({
  value,
  size = 148,
  strokeWidth = 13,
  color = "#2e7fc2",
  label,
}: {
  value: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  label: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const filled = (value / 100) * circumference;
  return (
    <div
      className="relative inline-flex items-center justify-center"
      role="img"
      aria-label={`${label}: ${value} out of 100`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e3ebf3"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={`${filled} ${circumference}`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-semibold tracking-tight text-navy">
          {value}
        </span>
        <span className="text-xs font-medium text-muted">out of 100</span>
      </div>
    </div>
  );
}

export function BarList({
  bars,
  label,
}: {
  bars: { name: string; value: number; highlight?: boolean }[];
  label: string;
}) {
  return (
    <div role="img" aria-label={label} className="space-y-3.5">
      {bars.map((bar) => (
        <div
          key={bar.name}
          className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3"
        >
          <span
            className={`shrink-0 text-sm sm:w-40 sm:truncate ${bar.highlight ? "font-semibold text-navy" : "text-body"}`}
          >
            {bar.name}
          </span>
          <div className="flex flex-1 items-center gap-3">
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-frost">
              <div
                className={`h-full rounded-full ${bar.highlight ? "bg-glacier" : "bg-mist"}`}
                style={{ width: `${bar.value}%` }}
              />
            </div>
            <span className="w-8 shrink-0 text-right text-sm font-semibold text-navy tabular-nums">
              {bar.value}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function HistoryBars({
  weeks,
  label,
}: {
  weeks: { week: string; score: number }[];
  label: string;
}) {
  return (
    <div role="img" aria-label={label}>
      <div className="flex h-32 items-end gap-1.5 border-b border-line sm:gap-2.5">
        {weeks.map((w, i) => (
          <div
            key={w.week}
            className="flex h-full flex-1 flex-col items-center justify-end"
          >
            <span className="mb-1.5 text-[11px] font-medium text-muted tabular-nums">
              {w.score}
            </span>
            <div
              className={`w-full rounded-t-md ${i === weeks.length - 1 ? "bg-glacier" : "bg-mist"}`}
              style={{ height: `${w.score}%` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-1.5 sm:gap-2.5" aria-hidden="true">
        {weeks.map((w) => (
          <span
            key={w.week}
            className="flex-1 text-center text-[11px] text-muted"
          >
            {w.week}
          </span>
        ))}
      </div>
    </div>
  );
}
