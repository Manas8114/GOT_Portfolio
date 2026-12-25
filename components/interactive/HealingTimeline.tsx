"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Activity, Play, RotateCcw, Square } from "lucide-react";
import { playLabSound } from "@/lib/lab-sound";

// Documented figures from lib/content/projects.ts (ASTRA project entry).
const ASTRA_SECONDS = 11.4;
const MANUAL_MIN_SECONDS = 2 * 24 * 60 * 60; // 2 days
const MANUAL_MAX_SECONDS = 3 * 24 * 60 * 60; // 3 days

const STAGES = [
  {
    id: "detect",
    label: "DETECT",
    description: "O-RAN xApp telemetry anomaly is flagged.",
  },
  {
    id: "classify",
    label: "CLASSIFY",
    description: "Fault class is isolated using the EWC-protected model.",
  },
  {
    id: "simulate",
    label: "SIMULATE",
    description: "The digital twin verifies the recovery action.",
  },
  {
    id: "heal",
    label: "HEAL",
    description: "The E2 interface dispatches the autonomous fix.",
  },
] as const;

const LOG_MAX = Math.log10(MANUAL_MAX_SECONDS);

function logWidth(seconds: number): number {
  return Math.min(100, (Math.log10(seconds) / LOG_MAX) * 100);
}

const formatInteger = (value: number) =>
  new Intl.NumberFormat("en-IE", { maximumFractionDigits: 0 }).format(value);

const speedupLow = formatInteger(Math.round(MANUAL_MIN_SECONDS / ASTRA_SECONDS));
const speedupHigh = formatInteger(Math.round(MANUAL_MAX_SECONDS / ASTRA_SECONDS));

const BARS = [
  {
    id: "astra",
    label: "ASTRA detect-to-heal",
    value: ASTRA_SECONDS,
    display: "≈ 11.4 s",
    width: logWidth(ASTRA_SECONDS),
    accent: true,
  },
  {
    id: "manual-min",
    label: "Manual NOC baseline (lower bound)",
    value: MANUAL_MIN_SECONDS,
    display: "2 days (172,800 s)",
    width: logWidth(MANUAL_MIN_SECONDS),
    accent: false,
  },
  {
    id: "manual-max",
    label: "Manual NOC baseline (upper bound)",
    value: MANUAL_MAX_SECONDS,
    display: "3 days (259,200 s)",
    width: logWidth(MANUAL_MAX_SECONDS),
    accent: false,
  },
] as const;

const buttonClass =
  "inline-flex min-h-11 items-center gap-2 border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none";

export function HealingTimeline({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const activeStepRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    timerRef.current = window.setInterval(() => {
      const prev = activeStepRef.current;
      if (prev === null) {
        activeStepRef.current = 0;
        setActiveStep(0);
        playLabSound("click");
        return;
      }
      if (prev >= STAGES.length - 1) {
        setRunning(false);
        playLabSound("chime");
        return;
      }
      activeStepRef.current = prev + 1;
      setActiveStep(prev + 1);
      playLabSound("click");
    }, 1100);
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, [running]);

  function toggleRunning() {
    if (running) {
      setRunning(false);
      return;
    }
    playLabSound("click");
    if (activeStepRef.current === null || activeStepRef.current >= STAGES.length - 1) {
      activeStepRef.current = 0;
      setActiveStep(0);
    }
    setRunning(true);
  }

  function reset() {
    setRunning(false);
    activeStepRef.current = null;
    setActiveStep(null);
    playLabSound("click");
  }

  const completed = activeStep === STAGES.length - 1;

  return (
    <div
      className={`border border-border border-t-2 border-t-primary bg-background p-5 sm:p-6 ${className ?? ""}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
          <Activity aria-hidden="true" className="h-4 w-4" />
          Documented self-healing sequence
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={toggleRunning}
            aria-pressed={running}
            aria-label={running ? "Pause the self-healing sequence" : "Play the self-healing sequence"}
            className={`${buttonClass} ${
              running
                ? "border-primary bg-primary text-background hover:brightness-110"
                : "border-primary text-primary hover:bg-primary hover:text-background"
            }`}
          >
            {running ? (
              <Square aria-hidden="true" className="h-3.5 w-3.5" />
            ) : (
              <Play aria-hidden="true" className="h-3.5 w-3.5" />
            )}
            {running ? "Pause" : "Play sequence"}
          </button>
          <button
            type="button"
            onClick={reset}
            disabled={activeStep === null}
            className={`${buttonClass} border-border text-muted hover:border-primary hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50`}
          >
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      <ol
        className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-4"
        aria-label="ASTRA self-healing stages in documented order"
      >
        {STAGES.map((stage, index) => {
          const state =
            activeStep === null
              ? "idle"
              : index < activeStep
                ? "done"
                : index === activeStep
                  ? "active"
                  : "idle";
          return (
            <li
              key={stage.id}
              aria-current={state === "active" ? "step" : undefined}
              className={`flex min-h-[9rem] flex-col gap-2 p-4 transition-colors motion-reduce:transition-none ${
                state === "active"
                  ? "bg-primary text-background"
                  : state === "done"
                    ? "bg-surface-raised text-foreground"
                    : "bg-background text-muted"
              }`}
            >
              <span
                className={`font-mono text-[11px] font-semibold tracking-wider ${
                  state === "active" ? "text-background" : "text-primary"
                }`}
              >
                {String(index + 1).padStart(2, "0")} · {stage.label}
              </span>
              <span className="text-sm leading-6">{stage.description}</span>
            </li>
          );
        })}
      </ol>

      <p role="status" aria-live="polite" className="mt-4 min-h-[3rem] text-sm leading-6 text-muted">
        {activeStep === null
          ? "Press Play to step through the four documented stages in order. Intermediate stage durations are not documented, so none are shown."
          : completed
            ? "Sequence complete: the documented end-to-end detect-to-heal time is approximately 11.4 seconds, against a documented manual NOC baseline of 2–3 days."
            : `Stage ${activeStep + 1} of ${STAGES.length}: ${STAGES[activeStep].label}. ${
                STAGES[activeStep].description
              }`}
      </p>

      <h3
        id={`${id}-compare-heading`}
        className="mt-8 text-lg font-medium tracking-tight text-foreground"
      >
        Time comparison (log scale)
      </h3>
      <p id={`${id}-compare-note`} className="mt-2 max-w-2xl text-sm leading-6 text-muted">
        Bars are drawn on a logarithmic time axis so a few seconds and a few days can share one
        frame. The speed-up range is simple arithmetic on the documented figures, not a separately
        measured benchmark.
      </p>
      <ul
        aria-describedby={`${id}-compare-note`}
        className="mt-5 space-y-4"
      >
        {BARS.map((bar) => (
          <li key={bar.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-sm text-foreground">{bar.label}</span>
              <span
                className={`font-mono text-sm font-semibold ${
                  bar.accent ? "text-primary" : "text-muted"
                }`}
              >
                {bar.display}
              </span>
            </div>
            <div
              aria-hidden="true"
              className="relative mt-2 h-3 w-full border border-border bg-surface"
            >
              <div
                className={`h-full ${bar.accent ? "bg-primary" : "bg-muted/60"}`}
                style={{ width: `${bar.width}%` }}
              />
            </div>
          </li>
        ))}
      </ul>

      <dl className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-3">
        <div className="bg-surface p-4">
          <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
            Documented end-to-end
          </dt>
          <dd className="mt-1 font-mono text-2xl font-semibold text-primary">≈ 11.4 s</dd>
        </div>
        <div className="bg-surface p-4">
          <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
            Manual NOC baseline
          </dt>
          <dd className="mt-1 font-mono text-2xl font-semibold text-foreground">2–3 days</dd>
        </div>
        <div className="bg-surface p-4">
          <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
            Ratio (derived)
          </dt>
          <dd className="mt-1 font-mono text-2xl font-semibold text-foreground">
            ≈ {speedupLow}×–{speedupHigh}×
          </dd>
        </div>
      </dl>
    </div>
  );
}

export default HealingTimeline;