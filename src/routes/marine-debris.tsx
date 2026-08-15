import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { X } from "lucide-react";
import { PublicPage } from "@/components/siris/PublicLayout";
import { Eyebrow, Panel, SectionHeading, SimBadge, StatCard } from "@/components/siris/primitives";
import { DEBRIS_CATEGORIES, DEBRIS_STATS, DEBRIS_TARGETS, type DebrisTarget } from "@/lib/siris-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/marine-debris")({
  head: () => ({
    meta: [
      { title: "Marine Debris & Ghost Gear — SIRIS" },
      {
        name: "description",
        content:
          "SIRIS marine debris and ghost gear monitoring: detected and removed targets by category, with per-target intervention status. Simulated prototype data.",
      },
      { property: "og:title", content: "Marine Debris & Ghost Gear — SIRIS" },
      {
        property: "og:description",
        content: "Ghost nets, fishing line, plastic and metal debris tracked from detection through verified removal.",
      },
    ],
  }),
  component: DebrisPage,
});

const statusTone: Record<DebrisTarget["status"], string> = {
  Removed: "bg-nominal shadow-[0_0_14px_var(--color-nominal)]",
  "In Progress": "bg-warning shadow-[0_0_14px_var(--color-warning)]",
  Queued: "bg-critical shadow-[0_0_14px_var(--color-critical)]",
};

function DebrisPage() {
  const [active, setActive] = useState<DebrisTarget | null>(DEBRIS_TARGETS[0] ?? null);

  return (
    <PublicPage>
      <SectionHeading
        eyebrow="Marine Debris / Ghost Gear"
        title="Debris detection, removal and verification"
        description="Ghost gear is prioritized because of entanglement risk to reef structures and marine life. All counts, depths and confidence values on this page are simulated demonstration data."
        right={<SimBadge />}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {DEBRIS_STATS.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} unit="items" />
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <Panel className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Eyebrow>Categories</Eyebrow>
            <SimBadge />
          </div>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[...DEBRIS_CATEGORIES]}>
                <CartesianGrid stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" fontSize={10} interval={0} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-popover)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 4,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="detected" fill="var(--color-secondary)" radius={[2, 2, 0, 0]} />
                <Bar dataKey="removed" fill="var(--color-primary)" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex gap-4">
            <span className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
              <span className="size-2 rounded-full bg-secondary" /> Detected
            </span>
            <span className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
              <span className="size-2 rounded-full bg-primary" /> Removed
            </span>
          </div>
        </Panel>

        <Panel className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <Eyebrow>Target Map</Eyebrow>
              <p className="mt-1 text-sm text-muted-foreground">Generalized target positions — select a marker</p>
            </div>
            <SimBadge />
          </div>
          <div className="relative mt-6 aspect-[16/11] overflow-hidden rounded-md border border-border/70 bg-abyss grid-etch">
            <svg viewBox="0 0 100 68" className="absolute inset-0 size-full" aria-hidden>
              <path
                d="M0,54 C16,46 30,52 46,42 C62,32 76,38 100,26 L100,68 L0,68 Z"
                fill="var(--color-primary)"
                fillOpacity="0.07"
                stroke="var(--color-primary)"
                strokeOpacity="0.28"
                strokeWidth="0.3"
              />
            </svg>
            {DEBRIS_TARGETS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActive(t)}
                aria-label={`Target ${t.id}`}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${t.x}%`, top: `${t.y}%` }}
              >
                <span className={cn("absolute inset-0 m-auto size-4 rounded-full opacity-40 animate-pulse-node", statusTone[t.status])} />
                <span className={cn("relative block size-2.5 rounded-full", statusTone[t.status])} />
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-sm border border-border bg-popover/90 px-2 py-0.5 font-mono text-[0.55rem] tracking-[0.14em] opacity-0 group-hover:opacity-100">
                  #{t.id}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-4">
            {(Object.keys(statusTone) as DebrisTarget["status"][]).map((k) => (
              <span key={k} className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
                <span className={cn("size-2 rounded-full", statusTone[k])} /> {k}
              </span>
            ))}
          </div>
        </Panel>
      </div>

      {active ? (
        <Panel strong glow className="mt-10 animate-rise p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Eyebrow>Target Detail</Eyebrow>
              <h2 className="mt-2 font-display text-lg font-semibold">
                {active.type.includes("Net") || active.type.includes("Line") ? "Ghost Gear" : "Debris"} #{active.id}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close target detail"
              className="grid size-8 place-items-center rounded-sm border border-border text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { k: "Type", v: active.type },
              { k: "Status", v: active.status },
              { k: "Depth", v: active.depth },
              { k: "Detection Confidence", v: `${active.confidence}%` },
              { k: "Intervention", v: active.intervention },
              { k: "Data Source", v: active.source },
            ].map((f) => (
              <div key={f.k}>
                <Eyebrow>{f.k}</Eyebrow>
                <p className="mt-2 font-mono text-sm text-primary">{f.v}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <SimBadge />
          </div>
        </Panel>
      ) : null}
    </PublicPage>
  );
}
