import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  BadgeCheck,
  BrainCircuit,
  Cpu,
  History,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  Wrench,
  X,
} from "lucide-react";
import { Panel } from "@/components/siris/primitives";
import { useSirisAuth } from "@/lib/siris-auth";
import { SYSTEM } from "@/lib/siris-data";

export const Route = createFileRoute("/portal")({
  head: () => ({
    meta: [
      { title: "Operator Portal — SIRIS Mission Control" },
      {
        name: "description",
        content:
          "SIRIS Operator Portal: mission dashboard, live AI perception, robot status, intervention control, verification, history, analytics and audit.",
      },
      { property: "og:title", content: "Operator Portal — SIRIS Mission Control" },
      { property: "og:description", content: "Operational mission control surface for the SIRIS subsea prototype." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: PortalLayout,
});

const NAV = [
  { to: "/portal", label: "Mission Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/portal/live-ai", label: "Live AI", icon: BrainCircuit },
  { to: "/portal/robot", label: "Robot Status", icon: Cpu },
  { to: "/portal/intervention", label: "Intervention", icon: Wrench },
  { to: "/portal/verification", label: "Verification", icon: BadgeCheck },
  { to: "/portal/history", label: "Mission History", icon: History },
  { to: "/portal/analytics", label: "AI Analytics", icon: BrainCircuit },
  { to: "/portal/security", label: "Security & Audit", icon: ShieldCheck },
] as const;

function PortalLayout() {
  const { user, ready, signOut } = useSirisAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (ready && !user) void navigate({ to: "/operator" });
  }, [ready, user, navigate]);

  if (!ready || !user) {
    return (
      <div className="grid min-h-screen place-items-center">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
          Verifying operator session…
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[16rem_1fr]">
      <aside className="hidden border-r border-border/70 bg-sidebar/70 p-5 lg:block">
        <Link to="/" className="block">
          <p className="font-display text-sm font-semibold tracking-[0.28em]">SIRIS</p>
          <p className="mt-1 font-mono text-[0.55rem] tracking-[0.18em] text-primary">OPERATOR PORTAL</p>
        </Link>

        <nav className="mt-8 flex flex-col gap-1">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: "exact" in item ? item.exact : false }}
              activeProps={{ className: "border-primary/40 bg-primary/12 text-primary" }}
              className="flex items-center gap-2.5 rounded-sm border border-transparent px-3 py-2 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-foreground"
            >
              <item.icon className="size-3.5" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-8 rounded-sm border border-border/70 bg-abyss/50 p-3">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted-foreground">Session</p>
          <p className="mt-1.5 font-mono text-xs text-foreground">{user.username}</p>
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-primary">role · {user.role}</p>
          <button
            type="button"
            onClick={() => {
              signOut();
              void navigate({ to: "/operator" });
            }}
            className="mt-3 flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground hover:text-critical"
          >
            <LogOut className="size-3" /> Sign out
          </button>
        </div>

        <p className="mt-6 font-mono text-[0.55rem] leading-relaxed tracking-[0.12em] text-warning">
          {SYSTEM.mode} · all operational values simulated
        </p>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-border/70 bg-abyss/85 px-5 py-3 backdrop-blur-xl lg:hidden">
          <Link to="/portal" className="font-display text-sm font-semibold tracking-[0.24em]">
            SIRIS
          </Link>
          <button
            type="button"
            aria-label="Toggle portal navigation"
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 place-items-center rounded-sm border border-border text-muted-foreground"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </header>

        {open ? (
          <Panel className="mx-5 mt-3 p-3 lg:hidden">
            <nav className="flex flex-col">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: "exact" in item ? item.exact : false }}
                  activeProps={{ className: "text-primary" }}
                  className="border-b border-border/50 py-2.5 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-muted-foreground last:border-0"
                >
                  {item.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  signOut();
                  void navigate({ to: "/operator" });
                }}
                className="mt-2 text-left font-mono text-[0.62rem] uppercase tracking-[0.14em] text-critical"
              >
                Sign out
              </button>
            </nav>
          </Panel>
        ) : null}

        <main className="min-w-0 px-5 py-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
