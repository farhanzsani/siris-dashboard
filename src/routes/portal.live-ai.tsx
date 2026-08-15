import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CameraFeed, OperatorTopBar } from "@/components/siris/operator";
import { Eyebrow, Panel, SimBadge } from "@/components/siris/primitives";
import { AI_DETECTIONS, DETECTION_CLASSES } from "@/lib/siris-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/portal/live-ai")({
  component: LiveAiPage,
});

function LiveAiPage() {
  const [boxes, setBoxes] = useState(true);

  return (
    <div className="space-y-4">
      <OperatorTopBar status="PERCEPTION ONLINE" />

      <div className="grid gap-4 xl:grid-cols-[1.7fr_1fr]">
        <Panel className="p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <Eyebrow>Live AI Perception</Eyebrow>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setBoxes((v) => !v)}
                className={cn(
                  "rounded-sm border px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] transition-colors",
                  boxes ? "border-primary/50 bg-primary/15 text-primary" : "border-border text-muted-foreground",
                )}
              >
                {boxes ? "Overlay on" : "Overlay off"}
              </button>
              <SimBadge label="Demo AI Inference" />
            </div>
          </div>
          <CameraFeed showBoxes={boxes} />
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Bounding boxes, classes, confidences and distances are produced by a demonstration model on a simulated
            frame. No real inference on live field footage is performed.
          </p>
        </Panel>

        <div className="space-y-4">
          <Panel className="p-5">
            <div className="flex items-center justify-between gap-3">
              <Eyebrow>Active Detections</Eyebrow>
              <SimBadge label="Simulated" />
            </div>
            <div className="mt-4 space-y-3">
              {AI_DETECTIONS.map((d) => (
                <div key={d.label} className="rounded-sm border border-border/70 bg-abyss/40 p-3">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[0.62rem] tracking-[0.14em] text-foreground">{d.label}</p>
                    <span
                      className={cn(
                        "font-mono text-[0.62rem]",
                        d.tone === "critical" ? "text-critical" : d.tone === "warning" ? "text-warning" : "text-primary",
                      )}
                    >
                      {d.confidence}%
                    </span>
                  </div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        d.tone === "critical" ? "bg-critical" : d.tone === "warning" ? "bg-warning" : "bg-primary",
                      )}
                      style={{ width: `${d.confidence}%` }}
                    />
                  </div>
                  <p className="mt-1.5 font-mono text-[0.58rem] tracking-[0.12em] text-muted-foreground">
                    range {d.distance}
                  </p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="p-5">
            <Eyebrow>Detection Classes</Eyebrow>
            <div className="mt-4 space-y-2">
              {DETECTION_CLASSES.map((c) => (
                <div key={c.label} className="flex items-center justify-between border-b border-border/50 pb-1.5 last:border-0">
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted-foreground">
                    {c.label}
                  </span>
                  <span className="font-mono text-xs text-primary">{c.confidence}%</span>
                </div>
              ))}
            </div>
            <p className="mt-4 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-warning">Simulated data</p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
