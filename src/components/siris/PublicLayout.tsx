import { Link } from "@tanstack/react-router";
import { Menu, Radar, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SYSTEM } from "@/lib/siris-data";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/impact", label: "Impact" },
  { to: "/reef-biorock", label: "Reef & Biorock" },
  { to: "/marine-debris", label: "Marine Debris" },
  { to: "/technology", label: "Technology" },
  { to: "/about", label: "About" },
] as const;

export function PublicNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-abyss/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid size-8 place-items-center rounded-sm border border-primary/40 bg-primary/10">
            <Radar className="size-4 text-primary" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-sm font-semibold tracking-[0.28em] text-foreground">SIRIS</span>
            <span className="mt-1 block font-mono text-[0.55rem] tracking-[0.18em] text-muted-foreground">
              SUBSEA SYSTEM
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "text-primary bg-primary/10 border-primary/30" }}
              className="rounded-sm border border-transparent px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/operator"
            className="ml-2 rounded-sm border border-primary/50 bg-primary/15 px-3 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-primary transition-colors hover:bg-primary/25"
          >
            Operator Portal
          </Link>
        </nav>

        <button
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setOpen((v) => !v)}
          className="grid size-9 place-items-center rounded-sm border border-border text-muted-foreground lg:hidden"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-border/70 bg-abyss/95 px-5 py-3 lg:hidden">
          <div className="flex flex-col">
            {[...NAV, { to: "/operator", label: "Operator Portal" } as const].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-primary" }}
                className="border-b border-border/50 py-3 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground last:border-0"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="mt-24 border-t border-border/70 bg-abyss/70">
      <div className="mx-auto max-w-7xl px-5 py-10">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="max-w-md">
            <p className="font-display text-sm font-semibold tracking-[0.28em]">SIRIS</p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Subsea Intelligent Remote Intervention System — a university research prototype for an AI- and
              IoT-enabled robotic ecosystem supporting coral reef monitoring, Biorock condition monitoring, marine
              debris removal and ghost gear intervention.
            </p>
          </div>
          <div className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground">
            <p>{SYSTEM.unit} • {SYSTEM.mode}</p>
            <p className="mt-2 text-warning">All figures are simulated demonstration data</p>
            <p className="mt-2">Concept demonstration — not a field-certified system</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function PublicPage({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="min-h-screen">
      <PublicNav />
      <main className={cn("mx-auto max-w-7xl px-5 py-14", className)}>{children}</main>
      <PublicFooter />
    </div>
  );
}
