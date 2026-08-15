import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ChevronRight, Waves, X } from "lucide-react";
import { HeroScene } from "@/components/siris/HeroScene";
import { PublicFooter, PublicNav } from "@/components/siris/PublicLayout";
import { Eyebrow, Panel, SectionHeading, SimBadge, StatCard } from "@/components/siris/primitives";
import { HOTSPOTS, IMPACT_STATS, NARRATIVE, SYSTEM, TECH_NODES, type Hotspot } from "@/lib/siris-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SIRIS — Subsea Intelligent Remote Intervention System" },
      {
        name: "description",
        content:
          "AI- and IoT-enabled robotic ecosystem for coral reef monitoring, Biorock condition monitoring and marine debris removal. Research prototype with simulated data.",
      },
      { property: "og:title", content: "SIRIS — Subsea Intelligent Remote Intervention System" },
      {
        property: "og:description",
        content:
          "Explore the SIRIS underwater robotic ecosystem: AI perception, IoT telemetry, human-in-the-loop intervention and verified impact.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const [panel, setPanel] = useState<Hotspot | null>(null);

  return (
    <div className="min-h-screen">
      <PublicNav />

      {/* ---------- hero ---------- */}
      <section className="relative isolate min-h-[calc(100svh-4rem)] overflow-hidden border-b border-border/60">
        <div className="absolute inset-0">
          <HeroScene onSelect={setPanel} />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,color-mix(in_oklab,var(--color-abyss)_75%,transparent),transparent_35%,color-mix(in_oklab,var(--color-abyss)_88%,transparent))]"
        />

        <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-end px-5 pb-14 pt-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-sm border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.2em] text-primary">
              <span className="size-1.5 rounded-full bg-primary animate-pulse-node" />
              {SYSTEM.unit} • SUBSEA SYSTEM • {SYSTEM.mode}
            </span>

            <h1 className="mt-6 font-display text-6xl font-semibold tracking-[0.16em] text-glow sm:text-8xl">SIRIS</h1>
            <p className="mt-3 font-display text-lg text-foreground/90 sm:text-2xl">
              Subsea Intelligent Remote Intervention System
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              AI- and IoT-Enabled Robotic Ecosystem for Coral Reef Monitoring and Marine Debris Removal
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/impact"
                className="inline-flex items-center gap-2 rounded-sm border border-primary/60 bg-primary/20 px-5 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-primary transition-colors hover:bg-primary/30"
              >
                Explore Impact <ArrowRight className="size-3.5" />
              </Link>
              <Link
                to="/technology"
                className="inline-flex items-center gap-2 rounded-sm border border-border bg-card/50 px-5 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-foreground transition-colors hover:border-secondary/50 hover:text-secondary"
              >
                Explore Technology <ChevronRight className="size-3.5" />
              </Link>
            </div>

            <p className="mt-6 max-w-md font-mono text-[0.6rem] leading-relaxed tracking-[0.12em] text-muted-foreground">
              Hover the glowing nodes in the scene to inspect subsystems. Research prototype — all values shown are
              simulated.
            </p>
          </div>
        </div>

        {/* hotspot info panel — 3D stays visible behind */}
        {panel ? (
          <div className="absolute inset-x-0 bottom-0 z-30 p-4 sm:inset-auto sm:right-8 sm:top-24 sm:w-[22rem] sm:p-0">
            <Panel strong glow className="animate-rise p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Eyebrow>Hotspot · {panel.label}</Eyebrow>
                  <h2 className="mt-1 font-display text-lg font-semibold">{panel.title}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setPanel(null)}
                  aria-label="Close panel"
                  className="grid size-7 place-items-center rounded-sm border border-border text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{panel.blurb}</p>
              {panel.metrics ? (
                <div className="mt-4 space-y-2">
                  {panel.metrics.map((m) => (
                    <div key={m.label} className="flex items-center justify-between gap-3 border-b border-border/50 pb-1.5 last:border-0">
                      <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground">
                        {m.label}
                      </span>
                      <span className="font-mono text-xs text-primary">{m.value}</span>
                    </div>
                  ))}
                </div>
              ) : null}
              <div className="mt-4">
                <SimBadge />
              </div>
            </Panel>
          </div>
        ) : null}
      </section>

      <main className="mx-auto max-w-7xl px-5 py-20">
        {/* ---------- narrative ---------- */}
        <section>
          <SectionHeading
            eyebrow="UX Narrative"
            title="See, understand, decide, intervene, verify, measure."
            description="SIRIS is not a single robot. It is an integrated ecosystem: an underwater ROV, AI perception, IoT telemetry, human-in-the-loop operation, intervention tooling, a secure data platform and a public impact layer."
          />
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {NARRATIVE.map((step, i) => (
              <Panel key={step} className="p-4">
                <p className="font-mono text-[0.6rem] tracking-[0.2em] text-primary">0{i + 1}</p>
                <p className="mt-2 font-display text-sm font-semibold tracking-[0.08em]">{step}</p>
              </Panel>
            ))}
          </div>
        </section>

        {/* ---------- hotspot index ---------- */}
        <section className="mt-24">
          <SectionHeading
            eyebrow="Ecosystem"
            title="Seven subsystems, one mission loop"
            right={<SimBadge label="Concept Demonstration" />}
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {HOTSPOTS.map((h) => (
              <button key={h.key} type="button" onClick={() => setPanel(h)} className="text-left">
                <Panel className="h-full p-5 transition-colors hover:border-primary/40">
                  <Eyebrow>{h.label}</Eyebrow>
                  <p className="mt-2 font-display text-sm font-semibold">{h.title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{h.blurb}</p>
                </Panel>
              </button>
            ))}
          </div>
        </section>

        {/* ---------- impact preview ---------- */}
        <section className="mt-24">
          <SectionHeading
            eyebrow="Public Impact"
            title="Aggregated environmental impact"
            description="Public figures are aggregated and generalized. Live camera, precise robot location, telemetry and mission controls remain inside the Operator Portal."
            right={<SimBadge />}
          />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {IMPACT_STATS.map((s) => (
              <StatCard key={s.label} label={s.label} value={s.value} unit={s.unit} />
            ))}
          </div>
          <div className="mt-6">
            <Link
              to="/impact"
              className="inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.18em] text-primary hover:text-primary-glow"
            >
              Open impact dashboard <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </section>

        {/* ---------- technology preview ---------- */}
        <section className="mt-24">
          <SectionHeading eyebrow="Technology" title="An integrated technology ecosystem" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TECH_NODES.map((n) => (
              <Panel key={n.key} className="p-5">
                <div className="flex items-center gap-2">
                  <Waves className="size-3.5 text-primary" />
                  <Eyebrow>{n.tagline}</Eyebrow>
                </div>
                <p className="mt-3 font-display text-base font-semibold">{n.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{n.detail}</p>
              </Panel>
            ))}
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
