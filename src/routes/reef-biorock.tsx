import { createFileRoute } from "@tanstack/react-router";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { PublicPage } from "@/components/siris/PublicLayout";
import { Eyebrow, MetricRow, Panel, SectionHeading, SimBadge, StatusPill } from "@/components/siris/primitives";
import { BIOROCK_HISTORY, BIOROCK_METRICS, MAP_SITES, REEF_METRICS, REEF_TREND } from "@/lib/siris-data";
import { SiteMap } from "@/components/siris/SiteMap";

export const Route = createFileRoute("/reef-biorock")({
  head: () => ({
    meta: [
      { title: "Reef & Biorock Monitoring — SIRIS" },
      {
        name: "description",
        content:
          "Coral reef condition and Biorock structure monitoring in the SIRIS prototype: coverage, cable condition, debris contact and biofouling indications. Simulated data.",
      },
      { property: "og:title", content: "Reef & Biorock Monitoring — SIRIS" },
      {
        property: "og:description",
        content: "Reef condition indices and Biorock structure/cable monitoring summaries from the SIRIS research prototype.",
      },
    ],
  }),
  component: ReefBiorockPage,
});

function BiorockVisual() {
  return (
    <Panel className="p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Eyebrow>Biorock Array Visualization</Eyebrow>
          <p className="mt-1 text-sm text-muted-foreground">Stylized structure with mineral-accretion cable runs</p>
        </div>
        <SimBadge />
      </div>
      <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-md border border-border/70 bg-abyss grid-etch">
        <svg viewBox="0 0 320 180" className="absolute inset-0 size-full">
          <defs>
            <filter id="biorock-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* dome frame */}
          {[0, 1, 2, 3, 4].map((i) => (
            <ellipse
              key={i}
              cx="160"
              cy={150 - i * 16}
              rx={92 - i * 16}
              ry={20 - i * 3}
              fill="none"
              stroke="var(--color-muted-foreground)"
              strokeOpacity="0.6"
              strokeWidth="1.2"
            />
          ))}
          {[-1, -0.5, 0, 0.5, 1].map((k, i) => (
            <path
              key={i}
              d={`M${160 + k * 92},150 Q${160 + k * 55},70 160,72`}
              fill="none"
              stroke="var(--color-muted-foreground)"
              strokeOpacity="0.5"
              strokeWidth="1.2"
            />
          ))}

          {/* glowing electrical cable */}
          <path
            d="M40,168 C80,150 100,120 140,132 C176,142 196,104 240,116 C266,124 286,150 300,166"
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="2"
            filter="url(#biorock-glow)"
          >
            <animate attributeName="stroke-opacity" values="0.55;1;0.55" dur="3s" repeatCount="indefinite" />
          </path>
          <circle r="3" fill="var(--color-primary-glow)" filter="url(#biorock-glow)">
            <animateMotion
              dur="6s"
              repeatCount="indefinite"
              path="M40,168 C80,150 100,120 140,132 C176,142 196,104 240,116 C266,124 286,150 300,166"
            />
          </circle>

          {/* damage flag */}
          <g>
            <circle cx="240" cy="116" r="9" fill="none" stroke="var(--color-critical)" strokeWidth="1.4">
              <animate attributeName="r" values="7;13;7" dur="2.4s" repeatCount="indefinite" />
              <animate attributeName="stroke-opacity" values="1;0.2;1" dur="2.4s" repeatCount="indefinite" />
            </circle>
            <circle cx="240" cy="116" r="3" fill="var(--color-critical)" />
            <text x="252" y="112" fill="var(--color-critical)" fontSize="7" fontFamily="var(--font-mono)">
              CABLE DAMAGE B-03
            </text>
          </g>

          {/* debris contact flag */}
          <g>
            <circle cx="118" cy="126" r="8" fill="none" stroke="var(--color-warning)" strokeWidth="1.2">
              <animate attributeName="r" values="6;12;6" dur="3s" repeatCount="indefinite" />
            </circle>
            <text x="60" y="112" fill="var(--color-warning)" fontSize="7" fontFamily="var(--font-mono)">
              DEBRIS CONTACT
            </text>
          </g>

          {/* coral growth nodes */}
          {[
            [110, 96],
            [160, 74],
            [206, 92],
            [138, 110],
            [186, 112],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3.4" fill="var(--color-nominal)" opacity="0.75" />
          ))}
        </svg>
      </div>
    </Panel>
  );
}

function ReefBiorockPage() {
  return (
    <PublicPage>
      <SectionHeading
        eyebrow="Reef & Biorock"
        title="Coral reef and Biorock condition monitoring"
        description="SIRIS surveys reef sectors and Biorock arrays on a repeating cadence. Indicators below are visual assessments produced by a demonstration model — they are simulated and are not validated scientific measurements."
        right={<SimBadge />}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel className="p-6">
          <div className="flex items-center justify-between gap-3">
            <Eyebrow>Coral Reef Monitoring</Eyebrow>
            <StatusPill status="NORMAL" />
          </div>
          <div className="mt-5">
            {REEF_METRICS.map((m) => (
              <MetricRow key={m.label} label={m.label} value={m.value} status={m.status} note={m.note} />
            ))}
          </div>
          <div className="mt-6 h-64">
            <Eyebrow>Historical Trend</Eyebrow>
            <ResponsiveContainer width="100%" height="88%">
              <LineChart data={REEF_TREND}>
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
                <Line type="monotone" dataKey="coverage" stroke="var(--color-primary)" strokeWidth={1.8} dot={false} />
                <Line type="monotone" dataKey="debris" stroke="var(--color-warning)" strokeWidth={1.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel className="p-6">
          <div className="flex items-center justify-between gap-3">
            <Eyebrow>Biorock Monitoring</Eyebrow>
            <StatusPill status="CRITICAL" />
          </div>
          <div className="mt-5">
            {BIOROCK_METRICS.map((m) => (
              <MetricRow key={m.label} label={m.label} value={m.value} status={m.status} note={m.note} />
            ))}
          </div>
          <div className="mt-6">
            <Eyebrow>Monitoring History</Eyebrow>
            <ul className="mt-4 space-y-3">
              {BIOROCK_HISTORY.map((h) => (
                <li key={h.date} className="flex items-start gap-3">
                  <span className="mt-0.5 font-mono text-[0.6rem] tracking-[0.12em] text-muted-foreground">{h.date}</span>
                  <span className="flex-1 text-sm text-foreground/90">{h.event}</span>
                  <StatusPill status={h.status} />
                </li>
              ))}
            </ul>
          </div>
        </Panel>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        <BiorockVisual />
        <SiteMap
          sites={MAP_SITES.filter((s) => s.kind === "reef" || s.kind === "biorock")}
          caption="Reef and Biorock monitoring sites, generalized locations only."
        />
      </div>
    </PublicPage>
  );
}
