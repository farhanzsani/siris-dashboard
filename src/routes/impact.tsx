import { createFileRoute } from "@tanstack/react-router";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PublicPage } from "@/components/siris/PublicLayout";
import { SiteMap } from "@/components/siris/SiteMap";
import { Eyebrow, Panel, SectionHeading, SimBadge, StatCard } from "@/components/siris/primitives";
import { IMPACT_STATS, MAP_SITES, REMOVAL_TREND } from "@/lib/siris-data";

export const Route = createFileRoute("/impact")({
  head: () => ({
    meta: [
      { title: "Impact — SIRIS Environmental Monitoring" },
      {
        name: "description",
        content:
          "Aggregated SIRIS impact dashboard: marine debris removed, ghost gear recovered, reef sites monitored and verified interventions. Simulated prototype data.",
      },
      { property: "og:title", content: "Impact — SIRIS Environmental Monitoring" },
      {
        property: "og:description",
        content: "Aggregated environmental impact statistics and a generalized monitoring map for the SIRIS prototype.",
      },
    ],
  }),
  component: ImpactPage,
});

const chartTheme = {
  stroke: "var(--color-primary)",
  stroke2: "var(--color-secondary)",
};

function ImpactPage() {
  return (
    <PublicPage>
      <SectionHeading
        eyebrow="Public Impact Dashboard"
        title="Environmental impact of the SIRIS ecosystem"
        description="Public transparency layer. All statistics below are simulated demonstration data generated for a research prototype and do not represent real field measurements."
        right={<SimBadge />}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
        {IMPACT_STATS.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} unit={s.unit} />
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <Panel className="p-6 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <Eyebrow>Detection vs Removal Trend</Eyebrow>
              <p className="mt-1 text-sm text-muted-foreground">Monthly aggregate across all demo missions</p>
            </div>
            <SimBadge />
          </div>
          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REMOVAL_TREND}>
                <defs>
                  <linearGradient id="grad-removed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={chartTheme.stroke} stopOpacity={0.5} />
                    <stop offset="100%" stopColor={chartTheme.stroke} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="grad-detected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={chartTheme.stroke2} stopOpacity={0.35} />
                    <stop offset="100%" stopColor={chartTheme.stroke2} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" fontSize={11} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-popover)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 4,
                    fontSize: 12,
                  }}
                />
                <Area type="monotone" dataKey="detected" stroke={chartTheme.stroke2} fill="url(#grad-detected)" strokeWidth={1.5} />
                <Area type="monotone" dataKey="removed" stroke={chartTheme.stroke} fill="url(#grad-removed)" strokeWidth={1.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel className="p-6">
          <Eyebrow>Public vs Operational Data</Eyebrow>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            SIRIS separates what the public sees from what operators use. The public platform exposes aggregated impact
            statistics, generalized monitoring locations and reef summaries.
          </p>
          <ul className="mt-5 space-y-2">
            {[
              "Aggregated impact statistics",
              "Generalized monitoring locations",
              "Reef monitoring summaries",
              "Debris removal statistics",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-primary">
                <span className="size-1.5 rounded-full bg-primary" /> {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
            Live camera feeds, precise robot position, telemetry, AI detections, mission and manipulator controls and
            detailed audit logs are restricted to the Operator Portal.
          </p>
        </Panel>
      </div>

      <div className="mt-10">
        <SiteMap sites={MAP_SITES} />
      </div>
    </PublicPage>
  );
}
