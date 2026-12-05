import LogoMark from "./LogoMark";
import { TrendLine } from "./charts";
import { SampleBadge } from "./ui";
import {
  FICTIONAL_BUSINESS,
  HEALTH,
  RECOMMENDATIONS,
  SEARCH_TREND,
  TECHNICAL_ISSUES,
} from "@/lib/sample-data";

const VIEWS = [
  "Overview",
  "Search",
  "Website",
  "Competitors",
  "AI visibility",
  "Next steps",
] as const;

function Meter({
  label,
  value,
  barClass,
}: {
  label: string;
  value: number;
  barClass: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-xs font-medium text-muted">{label}</p>
        <p className="text-xl font-semibold tracking-tight text-navy tabular-nums">
          {value}
          <span className="ml-0.5 text-xs font-medium text-muted">/100</span>
        </p>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-frost" aria-hidden="true">
        <div className={`h-full rounded-full ${barClass}`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

/**
 * Product dashboard mockup. All numbers are demonstration data for a
 * fictional business. The side list is a picture of the product's
 * views — it is not a second set of controls. The interactive preview
 * further down the homepage is the one a visitor can actually use.
 */
export default function DashboardMock() {
  const topIssues = TECHNICAL_ISSUES.slice(0, 3);
  const topRecs = RECOMMENDATIONS.slice(0, 3);
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white text-left shadow-raised">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-paper px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <LogoMark className="h-6 w-6 shrink-0" />
          <p className="truncate text-sm font-semibold text-navy">
            Intelligence
            <span className="mx-1.5 font-normal text-muted" aria-hidden="true">
              /
            </span>
            <span className="font-medium">{FICTIONAL_BUSINESS.name}</span>
          </p>
        </div>
        <SampleBadge />
      </div>

      <div className="grid md:grid-cols-[9.75rem_minmax(0,1fr)]">
        <div className="hidden border-line bg-paper/70 p-3 md:block md:border-r">
          <p className="sr-only">
            Illustration of the product navigation. These labels are not links.
          </p>
          <p className="px-2 pb-2 text-[11px] font-semibold tracking-[0.14em] text-muted uppercase">
            Views
          </p>
          <ul>
            {VIEWS.map((view) => (
              <li key={view}>
                <span
                  className={
                    view === "Overview"
                      ? "block rounded-md bg-white px-2 py-1.5 text-sm font-semibold text-navy"
                      : "block px-2 py-1.5 text-sm text-body"
                  }
                >
                  {view}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 p-4 sm:p-5">
          <p className="text-xs text-muted">
            {FICTIONAL_BUSINESS.url} · {FICTIONAL_BUSINESS.industry} ·{" "}
            {FICTIONAL_BUSINESS.location}
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <Meter label="Website health" value={HEALTH.overall} barClass="bg-glacier" />
            <Meter label="Search" value={HEALTH.search} barClass="bg-bright" />
            <Meter label="AI visibility" value={HEALTH.ai} barClass="bg-brand" />
          </div>

          <div className="mt-5">
            <div className="flex items-baseline justify-between gap-3">
              <p className="text-sm font-medium text-navy">Search, last 12 weeks</p>
              <p className="text-xs text-muted">Sample trend</p>
            </div>
            <div className="mt-2">
              <TrendLine
                values={SEARCH_TREND}
                height={128}
                label="Illustrative search performance trend rising from 42 to 58 over twelve weeks"
              />
            </div>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-navy">Needs attention</p>
              <ul className="mt-2.5 space-y-2">
                {topIssues.map((issue) => (
                  <li key={issue.title} className="text-sm leading-snug text-body">
                    <span className="font-medium text-navy">{issue.title}</span>
                    <span className="text-muted">
                      {" "}
                      · {issue.severity} · {issue.pages}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-medium text-navy">Do these first</p>
              <ol className="mt-2.5 space-y-2">
                {topRecs.map((rec, i) => (
                  <li key={rec.title} className="text-sm leading-snug text-body">
                    <span className="font-medium text-navy">
                      {i + 1}. {rec.title}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
