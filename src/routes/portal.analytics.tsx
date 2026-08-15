import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { OperatorTopBar } from "@/components/siris/operator";
import { Eyebrow, Panel, SimBadge, StatCard } from "@/components/siris/primitives";
import { AI_MODEL, CLASS_BALANCE, DATASET, DETECTION_CLASSES, INFERENCE_TREND } from "@/lib/siris-data";

export const Route = createFileRoute("/portal/analytics")({
  component: AiAnalyticsPage,
});

function AiAnalyticsPage() {
  return (
    <div className="space-y-4">
      <OperatorTopBar status="MODEL ACTIVE" />

      <Panel className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Eyebrow>Model Status</Eyebrow>
            <p className="mt-1 text-sm text-muted-foreground">
              Research dashboard for the SIRIS perception model. No real model performance is claimed.
            </p>
          </div>
          <SimBadge label="Simulated Research Data" />
        </div>
        <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {AI_MODEL.map((m) => (
            <div key={m.label} className="rounded-sm border border-border/70 bg-abyss/40 p-4">
              <Eyebrow>{m.label}</Eyebrow>
              <p className="mt-1.5 font-mono text-sm text-primary">{m.value}</p>
            </div>
          ))}
        </div>
      </Panel>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_1fr]">
        <Panel className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Eyebrow>Inference Throughput & Latency</Eyebrow>
            <SimBadge />
          </div>
          <div className="mt-5 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={INFERENCE_TREND}>
                <CartesianGrid stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="t" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-popover)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 4,
                    fontSize: 12,
                  }}
                />
                <Line type="monotone" dataKey="fps" stroke="var(--color-primary)" strokeWidth={1.8} dot={false} />
                <Line type="monotone" dataKey="latency" stroke="var(--color-secondary)" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Eyebrow>Detection Classes</Eyebrow>
            <SimBadge label="Demo Confidence" />
          </div>
          <div className="mt-4 space-y-3">
            {DETECTION_CLASSES.map((c) => (
              <div key={c.label}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground">
                    {c.label}
                  </span>
                  <span className="font-mono text-xs text-primary">{c.confidence}%</span>
                </div>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-[var(--gradient-holo)]" style={{ width: `${c.confidence}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_1.2fr]">
        <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
          {DATASET.map((d) => (
            <StatCard key={d.label} label={d.label} value={d.value} unit="frames" />
          ))}
        </div>

        <Panel className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Eyebrow>Annotation Balance by Class</Eyebrow>
            <SimBadge label="Simulated Research Data" />
          </div>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[...CLASS_BALANCE]} layout="vertical">
                <CartesianGrid stroke="var(--color-border)" horizontal={false} />
                <XAxis type="number" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis type="category" dataKey="name" stroke="var(--color-muted-foreground)" fontSize={10} width={100} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-popover)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 4,
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="value" fill="var(--color-primary)" radius={[0, 2, 2, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>
    </div>
  );
}
