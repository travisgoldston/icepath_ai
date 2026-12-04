/**
 * Hand-rolled SVG charts. No charting library — the existing icepath.app
 * codebase uses hand-built SVG the same way (its Sparkline precedent).
 * All charts here render demonstration data only.
 */

function pointsFor(values: number[], width: number, height: number, pad = 6) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  return values
    .map((v, i) => {
      const x = pad + (i * (width - pad * 2)) / (values.length - 1);
      const y = height - pad - ((v - min) / span) * (height - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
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
  const points = pointsFor(values, width, height);
  const first = points.split(" ")[0].split(",");
  const last = points.split(" ").at(-1)?.split(",") ?? first;
  const area = `${first[0]},${height - 6} ${points} ${last[0]},${height - 6}`;
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-auto w-full"
      role="img"
      aria-label={label}
      preserveAspectRatio="none"
    >
      <polygon points={area} fill={color} opacity="0.08" />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx={last[0]} cy={last[1]} r="4" fill={color} />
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
        <span className="text-xs font-medium text-slate-500">out of 100</span>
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
    <div role="img" aria-label={label} className="space-y-3">
      {bars.map((bar) => (
        <div key={bar.name} className="flex items-center gap-3">
          <span
            className={`w-40 shrink-0 truncate text-sm ${bar.highlight ? "font-semibold text-navy" : "text-slate-600"}`}
          >
            {bar.name}
          </span>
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
      <div className="flex h-32 items-end gap-1.5 sm:gap-2.5">
        {weeks.map((w, i) => (
          <div key={w.week} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
            <span className="text-[11px] font-medium text-slate-500 tabular-nums">
              {w.score}
            </span>
            <div
              className={`w-full rounded-t-md ${i === weeks.length - 1 ? "bg-glacier" : "bg-mist"}`}
              style={{ height: `${w.score}%` }}
            />
            <span className="text-[11px] text-slate-400">{w.week}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
