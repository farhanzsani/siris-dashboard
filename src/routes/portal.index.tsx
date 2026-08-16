import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CameraFeed, OperatorTopBar, TelemetryPanel } from "@/components/siris/operator";
import { Eyebrow, FlowChain, Panel, SimBadge } from "@/components/siris/primitives";
import { AI_DETECTIONS, HITL_FLOW, INTERVENTION_STEPS } from "@/lib/siris-data";

export const Route = createFileRoute("/portal/")({
  component: MissionDashboard,
});

function MissionDashboard() {
  const [authorized, setAuthorized] = useState(false);
  const [rejected, setRejected] = useState(false);
  const [step, setStep] = useState(0);

  const advance = () => setStep((s) => Math.min(INTERVENTION_STEPS.length - 1, s + 1));

  return (
    <div className="space-y-4">
      <OperatorTopBar status={authorized ? "INTERVENTION AUTHORIZED" : "ACTIVE"} />

      <div className="grid gap-4 xl:grid-cols-[1.7fr_1fr]">
        <div className="space-y-4">
          <Panel className="p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <Eyebrow>Live Underwater Camera · AI Overlay</Eyebrow>
              <SimBadge label="Demo AI Inference" />
            </div>
            <CameraFeed />
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {AI_DETECTIONS.map((d) => (
                <div key={d.label} className="rounded-sm border border-border/70 bg-abyss/40 px-3 py-2">
                  <p className="font-mono text-[0.58rem] tracking-[0.14em] text-primary">{d.label}</p>
                  <p className="mt-1 font-mono text-[0.6rem] text-muted-foreground">
                    {d.confidence}% confidence · {d.distance}
                  </p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel strong glow className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <Eyebrow>AI Recommendation</Eyebrow>
                <p className="mt-2 font-display text-lg font-semibold">Ghost Gear detected</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Entanglement risk detected in monitored area. AI proposes removal; operator authorization required.
                </p>
              </div>
              <div className="flex gap-6">
                <div>
                  <Eyebrow>Confidence</Eyebrow>
                  <p className="mt-1 font-mono text-sm text-primary">94%</p>
                </div>
                <div>
                  <Eyebrow>Risk</Eyebrow>
                  <p className="mt-1 font-mono text-sm text-critical">HIGH</p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                to="/portal/live-ai"
                className="rounded-sm border border-border px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                Review
              </Link>
              <button
                type="button"
                disabled={authorized}
                onClick={() => {
                  setAuthorized(true);
                  setRejected(false);
                  setStep(1);
                }}
                className="rounded-sm border border-primary/60 bg-primary/20 px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-primary transition-colors hover:bg-primary/30 disabled:opacity-40"
              >
                Confirm Intervention
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthorized(false);
                  setRejected(true);
                  setStep(0);
                }}
                className="rounded-sm border border-critical/50 bg-critical/10 px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-critical transition-colors hover:bg-critical/20"
              >
                Reject
              </button>
            </div>

            {authorized ? (
              <div className="mt-5 rounded-sm border border-nominal/40 bg-nominal/8 p-4">
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-nominal">
                  Intervention Authorized
                </p>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Operator authorization recorded in the audit trail. Advance the sequence to simulate the intervention.
                </p>
                <div className="mt-4">
                  <FlowChain steps={INTERVENTION_STEPS} active={step} />
                </div>
                <button
                  type="button"
                  onClick={advance}
                  disabled={step >= INTERVENTION_STEPS.length - 1}
                  className="mt-4 rounded-sm border border-secondary/50 bg-secondary/15 px-4 py-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-secondary transition-colors hover:bg-secondary/25 disabled:opacity-40"
                >
                  {step >= INTERVENTION_STEPS.length - 1 ? "Sequence complete" : "Advance sequence"}
                </button>
              </div>
            ) : null}

            {rejected ? (
              <p className="mt-5 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-critical">
                Recommendation rejected — no motion command issued
              </p>
            ) : null}
          </Panel>
        </div>

        <div className="space-y-4">
          <TelemetryPanel />
          <Panel className="p-5">
            <Eyebrow>Human-in-the-Loop Workflow</Eyebrow>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              The AI never actuates the robot on its own. Every intervention passes through operator confirmation.
            </p>
            <div className="mt-4">
              <FlowChain steps={HITL_FLOW} active={authorized ? 5 : 3} />
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}
