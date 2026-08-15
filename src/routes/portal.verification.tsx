import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck } from "lucide-react";
import afterImage from "@/assets/camera-feed-after.jpg";
import { CameraFeed, OperatorTopBar } from "@/components/siris/operator";
import { Eyebrow, Panel, SimBadge } from "@/components/siris/primitives";

export const Route = createFileRoute("/portal/verification")({
  component: VerificationPage,
});

function VerificationPage() {
  return (
    <div className="space-y-4">
      <OperatorTopBar status="VERIFICATION COMPLETE" />

      <Panel className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Eyebrow>Post-Intervention Verification</Eyebrow>
            <p className="mt-1 text-sm text-muted-foreground">
              The AI does not only detect a target — it supports verification that the target is gone after intervention.
            </p>
          </div>
          <SimBadge label="Demo AI Inference" />
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <div>
            <div className="mb-2 flex items-center justify-between">
              <Eyebrow>Before</Eyebrow>
              <span className="font-mono text-[0.6rem] tracking-[0.14em] text-critical">GHOST GEAR · 94%</span>
            </div>
            <CameraFeed label="SIRIS-01 / FRAME T-0" />
            <p className="mt-2 text-xs text-muted-foreground">Ghost gear detected, entanglement risk near reef edge.</p>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <Eyebrow>After</Eyebrow>
              <span className="font-mono text-[0.6rem] tracking-[0.14em] text-nominal">NO TARGET DETECTED</span>
            </div>
            <CameraFeed src={afterImage} showBoxes={false} label="SIRIS-01 / FRAME T+1" />
            <p className="mt-2 text-xs text-muted-foreground">
              Target no longer detected in the same frame region. Removal verified.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 rounded-sm border border-nominal/40 bg-nominal/8 p-4">
          <span className="grid size-10 place-items-center rounded-sm border border-nominal/50 bg-nominal/12">
            <BadgeCheck className="size-5 text-nominal" />
          </span>
          <div>
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-nominal">Verified Removal ✓</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Frame comparison passed. Verification event written to the mission audit trail.
            </p>
          </div>
          <div className="ml-auto flex items-center gap-6">
            <div>
              <Eyebrow>AI Verification Score</Eyebrow>
              <p className="mt-1 font-mono text-sm text-nominal">0.96 (demo)</p>
            </div>
            <div>
              <Eyebrow>Operator</Eyebrow>
              <p className="mt-1 font-mono text-sm text-primary">Confirmed</p>
            </div>
          </div>
        </div>
      </Panel>

      <Panel className="p-5">
        <Eyebrow>Verification Checks</Eyebrow>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: "Target absence", v: "Passed" },
            { k: "Region re-scan", v: "Passed" },
            { k: "Basket delta", v: "+1 item" },
            { k: "Reef contact", v: "No damage flag" },
          ].map((c) => (
            <div key={c.k} className="rounded-sm border border-border/70 bg-abyss/40 p-3">
              <Eyebrow>{c.k}</Eyebrow>
              <p className="mt-1 font-mono text-sm text-primary">{c.v}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-warning">
          Simulated verification results
        </p>
      </Panel>
    </div>
  );
}
