import { useState } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow, Panel, SimBadge, StatusPill } from "./primitives";
import type { MapSite, SiteKind } from "@/lib/siris-data";

const KIND_LABEL: Record<SiteKind, string> = {
  reef: "Reef site",
  biorock: "Biorock site",
  debris: "Debris cluster",
  ghost: "Ghost gear zone",
};

const KIND_TONE: Record<SiteKind, string> = {
  reef: "bg-primary shadow-[0_0_14px_var(--color-primary)]",
  biorock: "bg-secondary shadow-[0_0_14px_var(--color-secondary)]",
  debris: "bg-warning shadow-[0_0_14px_var(--color-warning)]",
  ghost: "bg-critical shadow-[0_0_14px_var(--color-critical)]",
};

/** Stylized bathymetric map. Marker coordinates are generalized, not precise robot positions. */
export function SiteMap({ sites, caption }: { sites: MapSite[]; caption?: string }) {
  const [active, setActive] = useState<MapSite | null>(null);
  const [filter, setFilter] = useState<SiteKind | "all">("all");
  const shown = sites.filter((s) => filter === "all" || s.kind === filter);

  return (
    <Panel className="p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Eyebrow>Aggregated Monitoring Map</Eyebrow>
          <p className="mt-1 text-sm text-muted-foreground">
            {caption ?? "Generalized site locations. Precise robot telemetry is not published publicly."}
          </p>
        </div>
        <SimBadge />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {(["all", "reef", "biorock", "debris", "ghost"] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setFilter(k)}
            className={cn(
              "rounded-sm border px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.16em] transition-colors",
              filter === k
                ? "border-primary/50 bg-primary/15 text-primary"
                : "border-border text-muted-foreground hover:text-foreground",
            )}
          >
            {k === "all" ? "All layers" : KIND_LABEL[k]}
          </button>
        ))}
      </div>

      <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-md border border-border/70 bg-abyss grid-etch">
        <svg viewBox="0 0 100 62" className="absolute inset-0 size-full" aria-hidden>
          <defs>
            <linearGradient id="siris-depth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.14" />
              <stop offset="100%" stopColor="var(--color-secondary)" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <path
            d="M8,44 C20,30 26,40 36,30 C46,20 54,28 64,18 C74,9 86,16 96,10 L96,60 L8,60 Z"
            fill="url(#siris-depth)"
            stroke="var(--color-primary)"
            strokeOpacity="0.35"
            strokeWidth="0.3"
          />
          <path
            d="M4,52 C18,44 30,50 44,42 C58,34 70,38 84,30 C90,27 94,26 98,24"
            fill="none"
            stroke="var(--color-primary)"
            strokeOpacity="0.2"
            strokeWidth="0.25"
            strokeDasharray="1.4 1.6"
          />
          <path
            d="M2,32 C16,26 28,30 42,22 C56,14 70,18 84,8"
            fill="none"
            stroke="var(--color-secondary)"
            strokeOpacity="0.18"
            strokeWidth="0.25"
            strokeDasharray="1.4 1.6"
          />
        </svg>

        {shown.map((site) => (
          <button
            key={site.id}
            type="button"
            onClick={() => setActive(site)}
            aria-label={`${KIND_LABEL[site.kind]} ${site.name}`}
            className="group absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${site.x}%`, top: `${site.y}%` }}
          >
            <span className={cn("absolute inset-0 m-auto size-4 rounded-full opacity-40 animate-pulse-node", KIND_TONE[site.kind])} />
            <span className={cn("relative block size-2.5 rounded-full", KIND_TONE[site.kind])} />
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-sm border border-border bg-popover/90 px-2 py-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-foreground opacity-0 transition-opacity group-hover:opacity-100">
              {site.id} · {site.name}
            </span>
          </button>
        ))}

        {active ? (
          <div className="absolute bottom-3 left-3 right-3 animate-rise sm:right-auto sm:w-80">
            <Panel strong className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Eyebrow>{KIND_LABEL[active.kind]}</Eyebrow>
                  <p className="mt-1 font-display text-sm font-semibold">{active.name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActive(null)}
                  className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground hover:text-foreground"
                >
                  Close
                </button>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{active.summary}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="font-mono text-[0.6rem] tracking-[0.16em] text-primary">SITE {active.id}</span>
                <StatusPill status={active.status} />
              </div>
            </Panel>
          </div>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap gap-4">
        {(Object.keys(KIND_LABEL) as SiteKind[]).map((k) => (
          <span key={k} className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground">
            <span className={cn("size-2 rounded-full", KIND_TONE[k])} />
            {KIND_LABEL[k]}
          </span>
        ))}
      </div>
    </Panel>
  );
}
