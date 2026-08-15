import { createFileRoute } from "@tanstack/react-router";
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { OperatorTopBar, TelemetryPanel, useTelemetry, formatDuration } from "@/components/siris/operator";
import { Eyebrow, Panel, SimBadge, StatusPill } from "@/components/siris/primitives";
import { INFERENCE_TREND } from "@/lib/siris-data";

export const Route = createFileRoute("/portal/robot")({
  component: RobotStatusPage,
});

const SUBSYSTEMS = [
  { name: "Thruster Array (6)", status: "NORMAL" as const, note: "Vectored, all channels responsive" },
  { name: "Electronics Housing", status: "NORMAL" as const, note: "No leak indication" },
  { name: "Camera / LED Array", status: "NORMAL" as const, note: "Both LED banks active" },
  { name: "Depth Sensor", status: "NORMAL" as const, note: "Reading consistent with pressure model" },
  { name: "IMU Module", status: "WARNING" as const, note: "Heading drift compensation active" },
  { name: "Manipulator Arm", status: "NORMAL" as const, note: "Idle, awaiting authorization" },
  { name: "Gripper", status: "NORMAL" as const, note: "Jaw actuator nominal" },
  { name: "Collection Basket", status: "WARNING" as const, note: "64% capacity, plan retrieval" },
  { name: "Tether / Uplink", status: "NORMAL" as const, note: "Power and data stable" },
];

function RobotStatusPage() {
  const t = useTelemetry();

  return (
    <div className="space-y-4">
      <OperatorTopBar status="ROBOT NOMINAL" />

      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <div className="space-y-4">
          <Panel className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Eyebrow>Subsystem Status</Eyebrow>
              <SimBadge label="Simulated Diagnostics" />
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {SUBSYSTEMS.map((s) => (
                <div key={s.name} className="rounded-sm border border-border/70 bg-abyss/40 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-medium">{s.name}</p>
                    <StatusPill status={s.status} />
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">{s.note}</p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Eyebrow>Edge Inference Load</Eyebrow>
              <SimBadge />
            </div>
            <div className="mt-5 h-56">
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
        </div>

        <div className="space-y-4">
          <TelemetryPanel />
          <Panel className="p-5">
            <Eyebrow>Live Readout</Eyebrow>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { k: "Depth", v: `${t.depth.toFixed(1)} m` },
                { k: "Heading", v: `${Math.round(t.heading)}°` },
                { k: "Battery", v: `${Math.round(t.battery)}%` },
                { k: "Mission", v: formatDuration(t.missionSeconds) },
              ].map((r) => (
                <div key={r.k} className="rounded-sm border border-border/70 bg-abyss/40 p-3">
                  <Eyebrow>{r.k}</Eyebrow>
                  <p className="mt-1 font-mono text-lg tabular-nums text-primary">{r.v}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-warning">
              Simulated telemetry stream
            </p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
