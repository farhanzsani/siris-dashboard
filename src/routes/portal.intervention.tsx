import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CameraFeed, OperatorTopBar } from "@/components/siris/operator";
import { Eyebrow, FlowChain, Panel, SimBadge } from "@/components/siris/primitives";
import { INTERVENTION_STEPS, TELEMETRY_BASE } from "@/lib/siris-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/portal/intervention")({
  component: InterventionPage,
});

const ACTUATORS = [
  { key: "arm", label: "Robotic Arm", detailIdle: "Stowed", detailActive: "Manipulator engaged" },
  { key: "gripper", label: "Gripper", detailIdle: "Jaws open", detailActive: "Gripper active — target held" },
  { key: "target", label: "Target Ghost Net", detailIdle: "Tracked at 2.3 m", detailActive: "Under transfer" },
  { key: "basket", label: "Collection Basket", detailIdle: "64% capacity", detailActive: "Receiving item" },
];

function InterventionPage() {
  const [step, setStep] = useState(0);
  const active = step >= 2;

  return (
    <div className="space-y-4">
      <OperatorTopBar status={step === 0 ? "STANDBY" : step >= 5 ? "REMOVAL VERIFIED" : "INTERVENTION IN PROGRESS"} />

      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <div className="space-y-4">
          <Panel className="p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <Eyebrow>Intervention View · Manipulator Camera</Eyebrow>
              <SimBadge label="Demo AI Inference" />
            </div>
            <CameraFeed />
          </Panel>

          <Panel className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Eyebrow>Manipulator & Debris Collection</Eyebrow>
              <SimBadge label="Simulated" />
            </div>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {ACTUATORS.map((a) => (
                <div
                  key={a.key}
                  className={cn(
                    "rounded-sm border p-4 transition-colors",
                    active ? "border-secondary/50 bg-secondary/10" : "border-border/70 bg-abyss/40",
                  )}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium">{a.label}</p>
                    <span
                      className={cn(
                        "size-1.5 rounded-full",
                        active ? "bg-secondary animate-pulse-node" : "bg-muted-foreground",
                      )}
                    />
                  </div>
                  <p className="mt-1.5 font-mono text-[0.62rem] tracking-[0.12em] text-muted-foreground">
                    {active ? a.detailActive : a.detailIdle}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5">
              <Eyebrow>Collection Basket Capacity</Eyebrow>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-[var(--gradient-holo)] transition-[width] duration-700"
                  style={{ width: `${Math.min(96, TELEMETRY_BASE.basketCapacity + step * 4)}%` }}
                />
              </div>
              <p className="mt-1.5 font-mono text-[0.6rem] tracking-[0.14em] text-muted-foreground">
                {Math.min(96, TELEMETRY_BASE.basketCapacity + step * 4)}% · simulated
              </p>
            </div>
          </Panel>
        </div>

        <div className="space-y-4">
          <Panel strong glow className="p-5">
            <Eyebrow>Mission Workflow</Eyebrow>
            <div className="mt-4">
              <FlowChain steps={INTERVENTION_STEPS} active={step} />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(INTERVENTION_STEPS.length - 1, s + 1))}
                disabled={step >= INTERVENTION_STEPS.length - 1}
                className="rounded-sm border border-primary/60 bg-primary/20 px-4 py-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-primary transition-colors hover:bg-primary/30 disabled:opacity-40"
              >
                Advance step
              </button>
              <button
                type="button"
                onClick={() => setStep(0)}
                className="rounded-sm border border-border px-4 py-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
              >
                Reset
              </button>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              Motion and manipulator commands are only issued after operator authorization. This prototype simulates the
              sequence; no hardware is actuated.
            </p>
          </Panel>

          <Panel className="p-5">
            <Eyebrow>Authorization Record</Eyebrow>
            <ul className="mt-3 space-y-2 font-mono text-[0.6rem] tracking-[0.12em] text-muted-foreground">
              <li>14:32:31 · Operator authorized intervention</li>
              <li>14:33:04 · Gripper activated</li>
              <li>14:33:26 · Transfer to collection basket</li>
              <li>14:33:42 · Removal verification requested</li>
            </ul>
            <p className="mt-4 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-warning">Simulated audit data</p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
