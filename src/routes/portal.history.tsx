import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { OperatorTopBar } from "@/components/siris/operator";
import { Eyebrow, Panel, SimBadge } from "@/components/siris/primitives";
import { MISSIONS } from "@/lib/siris-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/portal/history")({
  component: MissionHistoryPage,
});

function MissionHistoryPage() {
  const [query, setQuery] = useState("");
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MISSIONS;
    return MISSIONS.filter((m) =>
      [m.id, m.location, m.verification, m.status].some((v) => v.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <div className="space-y-4">
      <OperatorTopBar status="ARCHIVE" />

      <Panel className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Eyebrow>Mission History</Eyebrow>
            <p className="mt-1 text-sm text-muted-foreground">{rows.length} of {MISSIONS.length} demo mission records</p>
          </div>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 rounded-sm border border-input bg-abyss/60 px-3 py-2">
              <Search className="size-3.5 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search mission, location, status"
                className="w-56 bg-transparent font-mono text-xs text-foreground outline-none placeholder:text-muted-foreground"
              />
            </label>
            <SimBadge label="Demo Records" />
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[54rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-border">
                {[
                  "Mission ID",
                  "Location",
                  "Duration",
                  "Debris Detected",
                  "Debris Removed",
                  "Ghost Gear",
                  "Verification",
                  "Status",
                ].map((h) => (
                  <th key={h} className="pb-3 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted-foreground">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((m) => (
                <tr key={m.id} className="border-b border-border/50 transition-colors hover:bg-primary/5">
                  <td className="py-3 font-mono text-xs text-primary">{m.id}</td>
                  <td className="py-3 text-xs">{m.location}</td>
                  <td className="py-3 font-mono text-xs tabular-nums text-muted-foreground">{m.duration}</td>
                  <td className="py-3 font-mono text-xs tabular-nums">{m.detected}</td>
                  <td className="py-3 font-mono text-xs tabular-nums">{m.removed}</td>
                  <td className="py-3 font-mono text-xs tabular-nums">{m.ghost}</td>
                  <td className="py-3">
                    <span
                      className={cn(
                        "font-mono text-[0.6rem] uppercase tracking-[0.14em]",
                        m.verification === "Verified"
                          ? "text-nominal"
                          : m.verification === "Partial"
                            ? "text-warning"
                            : "text-critical",
                      )}
                    >
                      {m.verification}
                    </span>
                  </td>
                  <td className="py-3">
                    <span
                      className={cn(
                        "rounded-sm border px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.14em]",
                        m.status === "Completed"
                          ? "border-nominal/40 bg-nominal/10 text-nominal"
                          : "border-critical/40 bg-critical/10 text-critical",
                      )}
                    >
                      {m.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-warning">
          All mission records are simulated demonstration data
        </p>
      </Panel>
    </div>
  );
}
