import { createFileRoute } from "@tanstack/react-router";
import { KeyRound, ScrollText, ShieldCheck, Users } from "lucide-react";
import { OperatorTopBar } from "@/components/siris/operator";
import { Eyebrow, Panel, SimBadge } from "@/components/siris/primitives";
import { AUDIT_TIMELINE, SECURITY_CORE } from "@/lib/siris-data";
import { useSirisAuth } from "@/lib/siris-auth";

export const Route = createFileRoute("/portal/security")({
  component: SecurityAuditPage,
});

const STATUS_CARDS = [
  { title: "Authentication", state: "Active", icon: KeyRound },
  { title: "Role-Based Access", state: "Enabled", icon: Users },
  { title: "Secure Data Channel", state: "Protected", icon: ShieldCheck },
  { title: "Audit Log", state: "Recording", icon: ScrollText },
];

function SecurityAuditPage() {
  const { user } = useSirisAuth();

  return (
    <div className="space-y-4">
      <OperatorTopBar status="AUDIT RECORDING" />

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {STATUS_CARDS.map((c) => (
          <Panel key={c.title} className="p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="grid size-9 place-items-center rounded-sm border border-primary/40 bg-primary/10">
                <c.icon className="size-4 text-primary" />
              </span>
              <span className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-nominal">
                <span className="size-1.5 rounded-full bg-nominal animate-pulse-node" /> {c.state}
              </span>
            </div>
            <p className="mt-4 font-display text-sm font-semibold">{c.title}</p>
          </Panel>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_1fr]">
        <Panel className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Eyebrow>Mission Audit Timeline</Eyebrow>
            <SimBadge label="Simulated Audit Data" />
          </div>
          <ol className="mt-5 relative border-l border-border pl-5">
            {AUDIT_TIMELINE.map((a) => (
              <li key={a.time} className="relative pb-6 last:pb-0">
                <span className="absolute -left-[1.4rem] top-1 size-2 rounded-full bg-primary shadow-[0_0_12px_var(--color-primary)]" />
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs tabular-nums text-primary">{a.time}</span>
                  <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-foreground">{a.event}</span>
                  <span className="rounded-sm border border-border px-1.5 py-0.5 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-muted-foreground">
                    {a.actor}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground">{a.detail}</p>
              </li>
            ))}
          </ol>
        </Panel>

        <div className="space-y-4">
          <Panel className="p-5">
            <Eyebrow>Security Architecture</Eyebrow>
            <div className="mt-4 space-y-3">
              {SECURITY_CORE.map((s) => (
                <div key={s.title} className="border-b border-border/50 pb-2.5 last:border-0">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium">{s.title}</p>
                    <span className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-nominal">{s.state}</span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{s.detail}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[0.68rem] leading-relaxed text-muted-foreground">
              This prototype describes a secure communication architecture and role-based access. It does not claim any
              specific encryption algorithm implementation.
            </p>
          </Panel>

          <Panel className="p-5">
            <Eyebrow>Active Session</Eyebrow>
            <div className="mt-3 space-y-2 font-mono text-xs">
              <p className="text-foreground">user · {user?.username}</p>
              <p className="text-primary">role · {user?.role}</p>
              <p className="text-muted-foreground">scope · operational data</p>
            </div>
            <p className="mt-4 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-warning">
              Client-side demo authentication — not production security
            </p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
