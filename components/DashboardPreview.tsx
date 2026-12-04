"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { BarList, Donut, HistoryBars, TrendLine } from "./charts";
import { SampleBadge } from "./ui";
import {
  AI_VISIBILITY,
  COMPETITORS,
  FICTIONAL_BUSINESS,
  HEALTH,
  HISTORY_WEEKS,
  RECOMMENDATIONS,
  SEARCH_TREND,
  TECHNICAL_ISSUES,
} from "@/lib/sample-data";

const TABS = [
  "Overview",
  "Search",
  "Technical",
  "Competitors",
  "AI Visibility",
  "Recommendations",
  "History",
] as const;

type Tab = (typeof TABS)[number];

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-navy">{title}</h3>
        <SampleBadge />
      </div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export default function DashboardPreview() {
  const [tab, setTab] = useState<Tab>("Overview");
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-lg shadow-navy/5">
      <div className="border-b border-line bg-paper px-4 pt-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
          <p className="text-sm font-semibold text-navy">
            {FICTIONAL_BUSINESS.name}
            <span className="ml-2 font-normal text-slate-500">
              {FICTIONAL_BUSINESS.industry} · {FICTIONAL_BUSINESS.location}
            </span>
          </p>
          <SampleBadge />
        </div>
        <div
          role="tablist"
          aria-label="Product preview sections"
          className="flex gap-1 overflow-x-auto pb-px"
        >
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`shrink-0 rounded-t-lg px-3 py-2 text-sm font-medium transition-colors ${
                tab === t
                  ? "bg-white text-navy ring-1 ring-line"
                  : "text-slate-500 hover:text-navy"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-6" role="tabpanel">
        {tab === "Overview" ? (
          <Panel title="Your business at a glance">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="flex flex-col items-center rounded-xl border border-line p-4">
                <Donut value={HEALTH.overall} label="Overall website health score" />
                <p className="mt-2 text-sm font-medium text-navy">Overall health</p>
              </div>
              <div className="flex flex-col items-center rounded-xl border border-line p-4">
                <Donut
                  value={HEALTH.search}
                  color="#398dd6"
                  label="Search performance score"
                />
                <p className="mt-2 text-sm font-medium text-navy">Search performance</p>
              </div>
              <div className="flex flex-col items-center rounded-xl border border-line p-4">
                <Donut
                  value={HEALTH.ai}
                  color="#68b0e8"
                  label="AI visibility score"
                />
                <p className="mt-2 text-sm font-medium text-navy">AI visibility</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Three scores, one picture. Health covers the website itself,
              search covers how customers find it, and AI visibility covers
              how AI systems describe it. Each score is explained in plain
              language, with the exact issues behind it.
            </p>
          </Panel>
        ) : null}

        {tab === "Search" ? (
          <Panel title="Search performance">
            <TrendLine
              values={SEARCH_TREND}
              label="Illustrative search performance trend rising from 42 to 58 over twelve weeks"
            />
            <div className="mt-3 flex justify-between text-xs text-slate-400">
              <span>12 weeks ago</span>
              <span>Today</span>
            </div>
            <dl className="mt-5 grid grid-cols-3 gap-4 text-center">
              {[
                ["Tracked keywords", "24"],
                ["Ranking in top 10", "9"],
                ["Local pack appearances", "6"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-line p-3">
                  <dt className="text-xs text-slate-500">{label}</dt>
                  <dd className="mt-1 text-xl font-semibold text-navy tabular-nums">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </Panel>
        ) : null}

        {tab === "Technical" ? (
          <Panel title="Technical issues">
            <ul className="space-y-3">
              {TECHNICAL_ISSUES.map((issue) => (
                <li
                  key={issue.title}
                  className="flex items-start gap-3 rounded-xl border border-line p-4"
                >
                  <AlertTriangle
                    className="mt-0.5 h-5 w-5 shrink-0 text-amber-500"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="font-medium text-navy">{issue.title}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                      {issue.detail}
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-slate-500">
                      Severity: {issue.severity} · {issue.pages}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        ) : null}

        {tab === "Competitors" ? (
          <Panel title="Competitor comparison">
            <BarList
              bars={COMPETITORS.map((c) => ({
                name: c.name,
                value: c.score,
                highlight: c.you,
              }))}
              label="Illustrative overall scores: Acme 62, Riverside Plumbing 74, Summit Air and Heat 68, Bluebonnet Mechanical 55"
            />
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Competitor scores are illustrative examples. In the real
              product, competitor monitoring compares public signals only —
              never private data — and always shows what was measured and
              when.
            </p>
          </Panel>
        ) : null}

        {tab === "AI Visibility" ? (
          <Panel title="AI visibility test results">
            <dl className="grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
              {[
                ["Prompts tested", String(AI_VISIBILITY.promptsTested)],
                ["Mentioned", `${AI_VISIBILITY.mentioned} of 12`],
                ["Recommended", `${AI_VISIBILITY.recommended} of 12`],
                ["Share of voice", `${AI_VISIBILITY.shareOfVoice}%`],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-line p-3">
                  <dt className="text-xs text-slate-500">{label}</dt>
                  <dd className="mt-1 text-xl font-semibold text-navy tabular-nums">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            <ul className="mt-5 space-y-3">
              {AI_VISIBILITY.prompts.map((p) => (
                <li
                  key={p.prompt}
                  className="rounded-xl border border-line p-4"
                >
                  <p className="text-sm font-medium text-navy">
                    &ldquo;{p.prompt}&rdquo;
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{p.result}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex gap-2 rounded-xl bg-frost p-4 text-sm leading-relaxed text-deep">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-glacier"
                aria-hidden="true"
              />
              {AI_VISIBILITY.note}
            </p>
          </Panel>
        ) : null}

        {tab === "Recommendations" ? (
          <Panel title="Prioritized recommendations">
            <ol className="space-y-3">
              {RECOMMENDATIONS.map((rec, i) => (
                <li
                  key={rec.title}
                  className="flex items-start gap-3 rounded-xl border border-line p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-glacier"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="font-medium text-navy">
                      <span className="text-slate-400">{i + 1}. </span>
                      {rec.title}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                      {rec.detail}
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-slate-500">
                      Impact: {rec.impact} · Effort: {rec.effort}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Panel>
        ) : null}

        {tab === "History" ? (
          <Panel title="Historical reporting">
            <HistoryBars
              weeks={HISTORY_WEEKS}
              label="Illustrative weekly overall scores rising from 48 to 62 over twelve weeks"
            />
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Weekly snapshots show whether the work is moving the number.
              Reports compare the same checks, the same way, every week — so
              a change in the score means a change in the website, not a
              change in the test.
            </p>
          </Panel>
        ) : null}
      </div>
    </div>
  );
}
