import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Brain, Cpu, Database, Lock, Radio, ShieldCheck, UserCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PublicPage } from "@/components/siris/PublicLayout";
import { Eyebrow, Panel, SectionHeading, SimBadge } from "@/components/siris/primitives";
import { PIPELINE, SECURITY_CORE, TECH_NODES } from "@/lib/siris-data";

export const Route = createFileRoute("/technology")({
  head: () => ({
    meta: [
      { title: "Technology — SIRIS Integrated Ecosystem" },
      {
        name: "description",
        content:
          "How SIRIS works: AI perception, robotics, IoT telemetry, human-in-the-loop operation, secure data architecture and impact analytics.",
      },
      { property: "og:title", content: "Technology — SIRIS Integrated Ecosystem" },
      {
        property: "og:description",
        content: "The SIRIS mission loop from robot and sensors through edge AI, operator authorization, intervention and public impact.",
      },
    ],
  }),
  component: TechnologyPage,
});

const ICONS: Record<string, LucideIcon> = {
  ai: Brain,
  robotics: Cpu,
  iot: Radio,
  hitl: UserCheck,
  secure: Lock,
  impact: Database,
};

function TechnologyPage() {
  return (
    <PublicPage>
      <SectionHeading
        eyebrow="Technology"
        title="SIRIS is an ecosystem, not a single robot"
        description="Six subsystems operate as one mission loop. The AI layer is a perception and decision-support system: it proposes, assesses and verifies, while the operator remains responsible for every intervention decision."
        right={<SimBadge label="Concept Architecture" />}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TECH_NODES.map((n) => {
          const Icon = ICONS[n.key] ?? Cpu;
          return (
            <Panel key={n.key} className="relative overflow-hidden p-6">
              <div aria-hidden className="pointer-events-none absolute -right-8 -top-8 size-32 rounded-full bg-secondary/10 blur-3xl" />
              <div className="relative">
                <span className="grid size-10 place-items-center rounded-sm border border-primary/40 bg-primary/10">
                  <Icon className="size-5 text-primary" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold">{n.title}</h3>
                <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.14em] text-primary/80">{n.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{n.detail}</p>
              </div>
            </Panel>
          );
        })}
      </div>

      {/* ---------- pipeline ---------- */}
      <section className="mt-16">
        <SectionHeading eyebrow="Mission Loop" title="From sensing to public impact" />
        <Panel className="p-6">
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PIPELINE.map((step, i) => (
              <li key={step}>
                <div className="h-full rounded-sm border border-primary/25 bg-primary/5 px-4 py-5 text-center">
                  <p className="font-mono text-[0.55rem] tracking-[0.14em] text-primary">{`0${i + 1}`}</p>
                  <p className="mt-2 font-mono text-[0.65rem] leading-tight tracking-[0.1em] text-foreground">{step}</p>
                </div>
              </li>
            ))}
          </ol>
        </Panel>
      </section>

      {/* ---------- security core ---------- */}
      <section className="mt-16">
        <SectionHeading
          eyebrow="Data Security"
          title="Security core"
          description="This prototype does not claim any specific cryptographic implementation. It describes a secure communication architecture, role-based access and protected mission data."
        />

        <div className="grid gap-3 lg:grid-cols-[1fr_1.2fr]">
          <Panel strong glow className="grid place-items-center p-8">
            <div className="relative grid size-64 place-items-center">
              <span className="absolute inset-0 rounded-full border border-primary/30 animate-pulse-node" />
              <span className="absolute inset-6 rounded-full border border-secondary/30" />
              <span className="absolute inset-12 rounded-full border border-primary/20" />
              <span className="absolute inset-16 rounded-full bg-[var(--gradient-holo)] blur-xl" />
              <div className="relative grid place-items-center">
                <ShieldCheck className="size-10 text-primary" />
                <p className="mt-3 font-mono text-[0.6rem] tracking-[0.2em] text-primary">SECURITY CORE</p>
                <p className="mt-1 font-mono text-[0.55rem] tracking-[0.16em] text-muted-foreground">SIRIS-01</p>
              </div>
            </div>
          </Panel>

          <div className="grid gap-4 sm:grid-cols-2">
            {SECURITY_CORE.map((s) => (
              <Panel key={s.title} className="p-6">
                <Eyebrow>{s.title}</Eyebrow>
                <p className="mt-3 text-sm leading-relaxed text-foreground">{s.detail}</p>
                <p className="mt-4 flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-nominal">
                  <span className="size-1.5 rounded-full bg-nominal animate-pulse-node" /> {s.state}
                </p>
              </Panel>
            ))}
          </div>
        </div>

        <Panel className="mt-6 p-6">
          <Eyebrow>Data Flow Architecture</Eyebrow>
          <div className="mt-6 flex flex-col items-center gap-3">
            {["SIRIS ROBOT", "IoT GATEWAY", "SECURE DATA CHANNEL", "DATA PLATFORM"].map((node, i) => (
              <div key={node} className="flex flex-col items-center gap-3">
                <div className="rounded-sm border border-primary/35 bg-primary/8 px-6 py-2.5 font-mono text-[0.65rem] tracking-[0.16em] text-primary">
                  {node}
                </div>
                {i < 3 ? <ArrowDown className="size-4 text-muted-foreground" /> : null}
              </div>
            ))}
            <div className="mt-1 h-6 w-px bg-border" />
            <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
              <div className="rounded-sm border border-secondary/40 bg-secondary/10 px-5 py-4 text-center">
                <p className="font-mono text-[0.65rem] tracking-[0.16em] text-secondary">OPERATOR PORTAL</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Live camera, telemetry, AI detections, mission and manipulator controls, audit logs
                </p>
              </div>
              <div className="rounded-sm border border-primary/40 bg-primary/10 px-5 py-4 text-center">
                <p className="font-mono text-[0.65rem] tracking-[0.16em] text-primary">PUBLIC WEB</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Aggregated impact statistics, generalized locations, monitoring summaries
                </p>
              </div>
            </div>
          </div>
        </Panel>
      </section>
    </PublicPage>
  );
}
