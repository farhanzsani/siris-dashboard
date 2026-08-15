import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Status } from "@/lib/siris-data";

export function Panel({
  className,
  children,
  strong,
  glow,
}: {
  className?: string;
  children: ReactNode;
  strong?: boolean;
  glow?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg",
        strong ? "glass-strong" : "glass",
        glow && "shadow-[var(--shadow-glow)]",
        className,
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
      />
      {children}
    </div>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("label-mono", className)}>{children}</p>;
}

export function SimBadge({ label = "Simulated Data", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border border-warning/40 bg-warning/10 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-warning",
        className,
      )}
    >
      <span className="size-1 rounded-full bg-warning" />
      {label}
    </span>
  );
}

const statusTone: Record<Status, string> = {
  NORMAL: "border-nominal/40 bg-nominal/10 text-nominal",
  WARNING: "border-warning/40 bg-warning/10 text-warning",
  CRITICAL: "border-critical/50 bg-critical/12 text-critical",
};

export function StatusPill({ status, className }: { status: Status; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[0.6rem] tracking-[0.16em]",
        statusTone[status],
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current animate-pulse-node" />
      {status}
    </span>
  );
}

export function useCountUp(target: number, duration = 1400) {
  const [value, setValue] = useState(0);
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);
  return value;
}

export function StatCard({
  label,
  value,
  unit,
  hint,
  className,
}: {
  label: string;
  value: number;
  unit?: string;
  hint?: string;
  className?: string;
}) {
  const shown = useCountUp(value);
  return (
    <Panel className={cn("p-5", className)}>
      <div aria-hidden className="pointer-events-none absolute -right-10 -top-14 size-32 rounded-full bg-primary/10 blur-2xl" />
      <Eyebrow>{label}</Eyebrow>
      <p className="mt-3 font-display text-4xl font-semibold tabular-nums text-foreground text-glow">
        {shown.toLocaleString()}
      </p>
      {unit ? <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-primary/80">{unit}</p> : null}
      {hint ? <p className="mt-3 text-xs text-muted-foreground">{hint}</p> : null}
    </Panel>
  );
}

export function MetricRow({
  label,
  value,
  status,
  note,
}: {
  label: string;
  value: string;
  status?: Status;
  note?: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 py-3 last:border-0">
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        {note ? <p className="mt-0.5 text-xs text-muted-foreground">{note}</p> : null}
      </div>
      <div className="flex items-center gap-3">
        <span className="font-mono text-sm text-primary">{value}</span>
        {status ? <StatusPill status={status} /> : null}
      </div>
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  right,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  right?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">{title}</h2>
        {description ? <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p> : null}
      </div>
      {right}
    </div>
  );
}

export function Particles({ count = 26, className }: { count?: number; className?: string }) {
  const dots = Array.from({ length: count }, (_, i) => ({
    left: (i * 37) % 100,
    top: (i * 53) % 100,
    size: (i % 3) + 1,
    delay: (i % 9) * 1.7,
    duration: 14 + (i % 7) * 3,
  }));
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {dots.map((d, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-primary/50 animate-drift"
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: d.size,
            height: d.size,
            animationDelay: `-${d.delay}s`,
            animationDuration: `${d.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

export function FlowChain({ steps, active }: { steps: readonly string[]; active?: number }) {
  return (
    <ol className="flex flex-col gap-2">
      {steps.map((step, i) => {
        const state = active === undefined ? "idle" : i < active ? "done" : i === active ? "current" : "idle";
        return (
          <li key={step} className="flex items-center gap-3">
            <span
              className={cn(
                "grid size-6 shrink-0 place-items-center rounded-sm border font-mono text-[0.6rem]",
                state === "done" && "border-nominal/50 bg-nominal/15 text-nominal",
                state === "current" && "border-primary bg-primary/20 text-primary animate-pulse-node",
                state === "idle" && "border-border text-muted-foreground",
              )}
            >
              {i + 1}
            </span>
            <span
              className={cn(
                "font-mono text-[0.68rem] tracking-[0.14em]",
                state === "idle" ? "text-muted-foreground" : "text-foreground",
              )}
            >
              {step}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
