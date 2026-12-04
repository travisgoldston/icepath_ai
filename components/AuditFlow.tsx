"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Info,
  RotateCcw,
  Search,
} from "lucide-react";
import { BarList, Donut, TrendLine } from "./charts";
import { Button, Card, SampleBadge } from "./ui";
import { ANALYZER_URL } from "@/lib/site";
import {
  AI_VISIBILITY,
  COMPETITORS,
  FICTIONAL_BUSINESS,
  HEALTH,
  RECOMMENDATIONS,
  SEARCH_TREND,
  TECHNICAL_ISSUES,
} from "@/lib/sample-data";

type Stage = "form" | "loading" | "results";

const LOADING_STAGES = [
  "Connecting to your website…",
  "Checking the basics…",
  "Reviewing search signals…",
  "Sampling AI discovery…",
  "Prioritizing recommendations…",
] as const;

function parseHostname(raw: string): string | null {
  const cleaned = raw.trim().toLowerCase();
  if (!cleaned || /\s/.test(cleaned)) return null;
  const withScheme = /^https?:\/\//.test(cleaned)
    ? cleaned
    : `https://${cleaned}`;
  try {
    const url = new URL(withScheme);
    if (!url.hostname.includes(".")) return null;
    return url.hostname;
  } catch {
    return null;
  }
}

export default function AuditFlow() {
  const [stage, setStage] = useState<Stage>("form");
  const [input, setInput] = useState("");
  const [hostname, setHostname] = useState("");
  const [error, setError] = useState("");
  const [loadingStep, setLoadingStep] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => {
      timers.current.forEach(clearTimeout);
    };
  }, []);

  function startAudit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = parseHostname(input);
    if (!parsed) {
      setError(
        "Enter a valid website address, for example yourbusiness.com.",
      );
      return;
    }
    setError("");
    setHostname(parsed);
    setLoadingStep(0);
    setStage("loading");
    LOADING_STAGES.forEach((_, i) => {
      timers.current.push(
        setTimeout(() => setLoadingStep(i), i * 850),
      );
    });
    timers.current.push(
      setTimeout(() => setStage("results"), LOADING_STAGES.length * 850),
    );
  }

  function reset() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setStage("form");
    setInput("");
    setError("");
    setLoadingStep(0);
  }

  if (stage === "form") {
    return (
      <form onSubmit={startAudit} noValidate className="mx-auto max-w-xl">
        <label
          htmlFor="audit-url"
          className="text-sm font-medium text-navy"
        >
          Your website address
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <input
            id="audit-url"
            name="url"
            type="text"
            inputMode="url"
            autoComplete="url"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "audit-error" : "audit-hint"}
            placeholder="yourbusiness.com"
            className="flex-1 rounded-lg border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-slate-400 focus:border-glacier"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy px-6 py-3 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-deep"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            Analyze My Website
          </button>
        </div>
        {error ? (
          <p id="audit-error" role="alert" className="mt-2 text-sm text-red-600">
            {error}
          </p>
        ) : (
          <p id="audit-hint" className="mt-2 text-sm text-slate-500">
            This prototype demonstrates the audit experience with sample
            data. Nothing is fetched from your website.
          </p>
        )}
      </form>
    );
  }

  if (stage === "loading") {
    const progress = Math.min(
      100,
      Math.round(((loadingStep + 1) / LOADING_STAGES.length) * 100),
    );
    return (
      <div className="mx-auto max-w-xl" aria-live="polite">
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
          <div
            className="h-2 overflow-hidden rounded-full bg-frost"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Demonstration analysis progress"
          >
            <div
              className="h-full rounded-full bg-glacier transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-5 text-center font-medium text-navy">
            {LOADING_STAGES[loadingStep]}
          </p>
          <p className="mt-2 text-center text-sm text-slate-500">
            Demonstration for {hostname}. No live analysis is running.
          </p>
          <div className="mt-6 space-y-2.5" aria-hidden="true">
            {LOADING_STAGES.map((s, i) => (
              <p
                key={s}
                className={`flex items-center gap-2 text-sm ${i <= loadingStep ? "text-navy" : "text-slate-400"}`}
              >
                {i < loadingStep || loadingStep === LOADING_STAGES.length ? (
                  <CheckCircle2 className="h-4 w-4 text-glacier" />
                ) : (
                  <span className="h-4 w-4 rounded-full border-2 border-line" />
                )}
                {s.replace(/…$/, "")}
              </p>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5">
        <p className="flex items-start gap-2.5 text-sm leading-relaxed text-amber-900">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          <span>
            <span className="font-semibold">
              Demonstration results — not a measurement of {hostname}.
            </span>{" "}
            The numbers below are sample data for a fictional business (
            {FICTIONAL_BUSINESS.name}, {FICTIONAL_BUSINESS.location}) shown
            to demonstrate the audit experience. Nothing was fetched from
            the address you entered. For a real analysis of your website,
            use the live analyzer linked below.
          </span>
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-navy">
            Results for {hostname}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Sample data for {FICTIONAL_BUSINESS.name} ·{" "}
            {FICTIONAL_BUSINESS.industry} · {FICTIONAL_BUSINESS.location}
          </p>
        </div>
        <div className="flex gap-2">
          <SampleBadge />
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-sm font-semibold text-navy ring-1 ring-line transition-colors hover:bg-paper"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Start over
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Card className="flex flex-col items-center p-5">
          <Donut value={HEALTH.overall} label="Sample overall website health score" />
          <p className="mt-2 text-sm font-medium text-navy">Website health</p>
          <SampleBadge className="mt-2" />
        </Card>
        <Card className="flex flex-col items-center p-5">
          <Donut
            value={HEALTH.search}
            color="#398dd6"
            label="Sample search performance score"
          />
          <p className="mt-2 text-sm font-medium text-navy">
            Search performance
          </p>
          <SampleBadge className="mt-2" />
        </Card>
        <Card className="flex flex-col items-center p-5">
          <Donut
            value={HEALTH.ai}
            color="#68b0e8"
            label="Sample AI visibility score"
          />
          <p className="mt-2 text-sm font-medium text-navy">AI visibility</p>
          <SampleBadge className="mt-2" />
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-semibold text-navy">Search trend</h3>
            <SampleBadge />
          </div>
          <div className="mt-4">
            <TrendLine
              values={SEARCH_TREND}
              label="Illustrative search performance trend rising from 42 to 58 over twelve weeks"
            />
          </div>
          <div className="mt-1 flex justify-between text-xs text-slate-400">
            <span>12 weeks ago</span>
            <span>Today</span>
          </div>
        </Card>

        <Card className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-semibold text-navy">Competitor comparison</h3>
            <SampleBadge />
          </div>
          <div className="mt-4">
            <BarList
              bars={COMPETITORS.map((c) => ({
                name: c.name,
                value: c.score,
                highlight: c.you,
              }))}
              label="Illustrative overall scores: Acme 62, Riverside Plumbing 74, Summit Air and Heat 68, Bluebonnet Mechanical 55"
            />
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-semibold text-navy">Technical issues</h3>
            <SampleBadge />
          </div>
          <ul className="mt-4 space-y-3">
            {TECHNICAL_ISSUES.map((issue) => (
              <li key={issue.title} className="flex items-start gap-2.5">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
                  aria-hidden="true"
                />
                <span className="text-sm leading-snug text-slate-600">
                  <span className="font-medium text-navy">{issue.title}</span>{" "}
                  · {issue.severity} · {issue.pages}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-semibold text-navy">AI visibility</h3>
            <SampleBadge />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Mentioned in {AI_VISIBILITY.mentioned} of{" "}
            {AI_VISIBILITY.promptsTested} sample prompts · Recommended in{" "}
            {AI_VISIBILITY.recommended} · Share of voice{" "}
            {AI_VISIBILITY.shareOfVoice}%.
          </p>
          <p className="mt-3 rounded-xl bg-frost p-4 text-sm leading-relaxed text-deep">
            {AI_VISIBILITY.note}
          </p>
        </Card>
      </div>

      <Card className="mt-4 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-semibold text-navy">
            Prioritized recommendations
          </h3>
          <SampleBadge />
        </div>
        <ol className="mt-4 space-y-3">
          {RECOMMENDATIONS.map((rec, i) => (
            <li key={rec.title} className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-glacier"
                aria-hidden="true"
              />
              <div>
                <p className="font-medium text-navy">
                  <span className="text-slate-400">{i + 1}. </span>
                  {rec.title}
                </p>
                <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                  {rec.detail}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  Impact: {rec.impact} · Effort: {rec.effort}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Card>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-navy p-6 sm:p-7">
          <h3 className="text-lg font-semibold text-white">
            See what ongoing monitoring looks like
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Icepath Intelligence tracks these same checks over time, so you
            can see whether the work is moving the number.
          </p>
          <div className="mt-5">
            <Button href="/intelligence" variant="light">
              Explore Icepath Intelligence
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
        <div className="rounded-2xl border border-line bg-white p-6 sm:p-7">
          <h3 className="text-lg font-semibold text-navy">
            Want a real audit of {hostname}?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            The live Icepath analyzer measures your actual website with a
            deterministic rulebook — no sample data, no guesses.
          </p>
          <div className="mt-5">
            <Button href={ANALYZER_URL} external variant="secondary">
              Run a real audit
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
