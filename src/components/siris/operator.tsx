import { useEffect, useState } from "react";
import { Activity, BatteryMedium, Compass, Gauge, Signal, Timer } from "lucide-react";
import feedImage from "@/assets/camera-feed.jpg";
import { AI_DETECTIONS, SYSTEM, TELEMETRY_BASE } from "@/lib/siris-data";
import { cn } from "@/lib/utils";
import { Eyebrow, Panel, SimBadge } from "./primitives";

/** Simulated telemetry stream. Values jitter around a fixed demo baseline. */
export function useTelemetry() {
  const [t, setT] = useState(TELEMETRY_BASE);
  useEffect(() => {
    const id = window.setInterval(() => {
      setT((prev) => ({
        ...prev,
        depth: Math.max(4, Math.min(24, +(prev.depth + (Math.random() - 0.5) * 0.22).toFixed(1))),
        battery: Math.max(41, +(prev.battery - Math.random() * 0.04).toFixed(2)),
        heading: (prev.heading + (Math.random() > 0.5 ? 1 : -1)) % 360,
        missionSeconds: prev.missionSeconds + 1,
        inferenceFps: +(11.4 + Math.random() * 1.6).toFixed(1),
      }));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);
  return t;
}

export function formatDuration(total: number) {
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

export function OperatorTopBar({ status = "ACTIVE" }: { status?: string }) {
  return (
    <Panel className="flex flex-wrap items-center gap-x-8 gap-y-3 px-5 py-3">
      <div>
        <Eyebrow>Unit</Eyebrow>
        <p className="mt-1 font-display text-sm font-semibold tracking-[0.16em]">{SYSTEM.unit}</p>
      </div>
      <div className="flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.16em] text-nominal">
        <span className="size-1.5 rounded-full bg-nominal animate-pulse-node" /> CONNECTED
      </div>
      <div>
        <Eyebrow>Mission</Eyebrow>
        <p className="mt-1 font-mono text-xs text-primary">{SYSTEM.mission}</p>
      </div>
      <div>
        <Eyebrow>Status</Eyebrow>
        <p className="mt-1 font-mono text-xs text-warning">{status}</p>
      </div>
      <div className="ml-auto">
        <SimBadge label="Simulated Telemetry" />
      </div>
    </Panel>
  );
}

const toneClass = {
  critical: "border-critical text-critical",
  warning: "border-warning text-warning",
  primary: "border-primary text-primary",
} as const;

export function CameraFeed({
  src = feedImage,
  detections = AI_DETECTIONS,
  label = "SIRIS-01 / CAM-01",
  showBoxes = true,
}: {
  src?: string;
  detections?: typeof AI_DETECTIONS;
  label?: string;
  showBoxes?: boolean;
}) {
  return (
    <div className="relative overflow-hidden rounded-md border border-border bg-abyss">
      <img
        src={src}
        alt="Simulated underwater ROV camera frame"
        width={1280}
        height={720}
        className="block w-full opacity-90"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_50%,transparent,color-mix(in_oklab,var(--color-abyss)_70%,transparent))]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-primary/10 blur-md animate-scanline" />

      {showBoxes
        ? detections.map((d) => (
            <div
              key={d.label}
              className={cn("absolute border", toneClass[d.tone])}
              style={{ left: `${d.box.x}%`, top: `${d.box.y}%`, width: `${d.box.w}%`, height: `${d.box.h}%` }}
            >
              <span className={cn("absolute -top-6 left-0 whitespace-nowrap border bg-abyss/85 px-1.5 py-0.5 font-mono text-[0.55rem] tracking-[0.12em]", toneClass[d.tone])}>
                {d.label} · {d.confidence}% · {d.distance}
              </span>
              <span className="absolute -left-px -top-px size-2 border-l border-t border-current" />
              <span className="absolute -bottom-px -right-px size-2 border-b border-r border-current" />
            </div>
          ))
        : null}

      <div className="absolute left-3 top-3 flex items-center gap-2 font-mono text-[0.55rem] tracking-[0.14em] text-primary">
        <span className="size-1.5 rounded-full bg-critical animate-pulse-node" /> LIVE · {label}
      </div>
      <div className="absolute bottom-3 left-3">
        <SimBadge label="Demo AI Inference" />
      </div>
      <div className="absolute bottom-3 right-3 font-mono text-[0.55rem] tracking-[0.14em] text-muted-foreground">
        {SYSTEM.modelVersion}
      </div>
    </div>
  );
}

export function TelemetryPanel() {
  const t = useTelemetry();
  const rows = [
    { icon: Gauge, label: "Depth", value: `${t.depth.toFixed(1)} m` },
    { icon: BatteryMedium, label: "Battery", value: `${Math.round(t.battery)}%` },
    { icon: Compass, label: "Heading", value: `${Math.round(t.heading)}°` },
    { icon: Timer, label: "Mission Time", value: formatDuration(t.missionSeconds) },
    { icon: Signal, label: "Connection", value: t.connection },
    { icon: Activity, label: "AI Inference", value: `${t.inferenceFps} FPS` },
  ];
  return (
    <Panel className="p-5">
      <div className="flex items-center justify-between gap-3">
        <Eyebrow>Robot Telemetry</Eyebrow>
        <SimBadge label="Simulated" />
      </div>
      <div className="mt-4 space-y-3">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between gap-3 border-b border-border/50 pb-2 last:border-0">
            <span className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground">
              <r.icon className="size-3.5 text-primary/70" /> {r.label}
            </span>
            <span className="font-mono text-sm tabular-nums text-primary">{r.value}</span>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <Eyebrow>Collection Basket</Eyebrow>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-[var(--gradient-holo)]" style={{ width: `${TELEMETRY_BASE.basketCapacity}%` }} />
        </div>
        <p className="mt-1.5 font-mono text-[0.6rem] tracking-[0.14em] text-muted-foreground">
          {TELEMETRY_BASE.basketCapacity}% capacity · simulated
        </p>
      </div>
    </Panel>
  );
}
