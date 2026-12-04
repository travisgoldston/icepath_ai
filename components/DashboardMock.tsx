import { AlertTriangle, CheckCircle2, Gauge, Info } from "lucide-react";
import { Donut, TrendLine } from "./charts";
import { SampleBadge } from "./ui";
import {
  FICTIONAL_BUSINESS,
  HEALTH,
  RECOMMENDATIONS,
  SEARCH_TREND,
  TECHNICAL_ISSUES,
} from "@/lib/sample-data";

/**
 * Original product dashboard mockup, hand-built from divs and SVG.
 * All numbers are demonstration data for a fictional business.
 */
export default function DashboardMock() {
  const topIssues = TECHNICAL_ISSUES.slice(0, 3);
  const topRecs = RECOMMENDATIONS.slice(0, 3);
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-raised">
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b border-line bg-paper px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-ondark" />
          <span className="h-2.5 w-2.5 rounded-full bg-ondark-muted" />
          <span className="h-2.5 w-2.5 rounded-full bg-body" />
        </span>
        <span className="mx-auto flex items-center gap-2 rounded-md bg-white px-3 py-1 text-xs font-medium text-body ring-1 ring-line">
          <Gauge className="h-3.5 w-3.5 text-glacier" aria-hidden="true" />
          Icepath Intelligence
          <span className="text-muted" aria-hidden="true">
            /
          </span>
          {FICTIONAL_BUSINESS.name}
        </span>
        <span className="w-10" aria-hidden="true" />
      </div>

      <div className="p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-navy">
              {FICTIONAL_BUSINESS.name}
            </p>
            <p className="text-xs text-muted">
              {FICTIONAL_BUSINESS.industry} · {FICTIONAL_BUSINESS.location}
            </p>
          </div>
          <SampleBadge />
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div className="flex flex-col items-center justify-center rounded-xl border border-line bg-white p-4">
            <Donut value={HEALTH.overall} label="Overall website health score" />
            <p className="mt-2 text-sm font-medium text-navy">
              Website health
            </p>
          </div>

          <div className="rounded-xl border border-line bg-white p-4 sm:col-span-2">
            <div className="flex items-baseline justify-between">
              <p className="text-sm font-medium text-navy">
                Search performance
              </p>
              <p className="text-xs text-muted">Last 12 weeks</p>
            </div>
            <div className="mt-2">
              <TrendLine
                values={SEARCH_TREND}
                label="Illustrative search performance trend rising from 42 to 58 over twelve weeks"
              />
            </div>
            <div className="mt-1 flex justify-between text-xs text-muted">
              <span>12 weeks ago</span>
              <span>Today</span>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-line bg-white p-4">
            <p className="text-sm font-medium text-navy">Needs attention</p>
            <ul className="mt-3 space-y-2.5">
              {topIssues.map((issue) => (
                <li key={issue.title} className="flex items-start gap-2.5">
                  {issue.severity === "High" ? (
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                      aria-hidden="true"
                    />
                  ) : (
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-muted"
                      aria-hidden="true"
                    />
                  )}
                  <span className="text-sm leading-snug text-body">
                    <span className="font-medium text-navy">
                      {issue.title}
                    </span>{" "}
                    · {issue.severity} · {issue.pages}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-line bg-white p-4">
            <p className="text-sm font-medium text-navy">
              Prioritized recommendations
            </p>
            <ul className="mt-3 space-y-2.5">
              {topRecs.map((rec, i) => (
                <li key={rec.title} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-glacier"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-snug text-body">
                    <span className="font-medium text-navy">{i + 1}. </span>
                    {rec.title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
