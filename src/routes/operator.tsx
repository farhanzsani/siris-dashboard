import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Lock, ShieldAlert } from "lucide-react";
import { Eyebrow, Panel, Particles } from "@/components/siris/primitives";
import { DEMO_CREDENTIALS, useSirisAuth } from "@/lib/siris-auth";

export const Route = createFileRoute("/operator")({
  head: () => ({
    meta: [
      { title: "Operator Portal Sign In — SIRIS" },
      {
        name: "description",
        content: "Authorized personnel sign-in for the SIRIS Operator Portal. Prototype demo authentication only.",
      },
      { property: "og:title", content: "Operator Portal Sign In — SIRIS" },
      { property: "og:description", content: "Mission control access for the SIRIS subsea intervention prototype." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: OperatorLogin,
});

function OperatorLogin() {
  const { signIn, user, ready } = useSirisAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (ready && user) void navigate({ to: "/portal" });
  }, [ready, user, navigate]);

  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden px-5 py-16">
      <div aria-hidden className="absolute inset-0 grid-etch opacity-70" />
      <Particles count={34} />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_15%,color-mix(in_oklab,var(--color-secondary)_16%,transparent),transparent_70%)]"
      />

      <div className="relative w-full max-w-md">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="size-3.5" /> Public site
        </Link>

        <Panel strong glow className="p-7">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-sm border border-primary/40 bg-primary/10">
              <Lock className="size-4 text-primary" />
            </span>
            <div>
              <p className="font-display text-lg font-semibold tracking-[0.28em] text-glow">SIRIS</p>
              <p className="font-mono text-[0.6rem] tracking-[0.2em] text-primary">OPERATOR PORTAL</p>
            </div>
          </div>

          <form
            className="mt-7 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const result = signIn(username, password);
              if (!result.ok) {
                setError(result.error ?? "Sign in failed.");
                return;
              }
              setError(null);
              void navigate({ to: "/portal" });
            }}
          >
            <div>
              <Eyebrow>Username</Eyebrow>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                className="mt-1.5 w-full rounded-sm border border-input bg-abyss/60 px-3 py-2.5 font-mono text-sm text-foreground outline-none transition-colors focus:border-primary/70"
              />
            </div>
            <div>
              <Eyebrow>Password</Eyebrow>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                className="mt-1.5 w-full rounded-sm border border-input bg-abyss/60 px-3 py-2.5 font-mono text-sm text-foreground outline-none transition-colors focus:border-primary/70"
              />
            </div>

            {error ? (
              <p className="flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.12em] text-critical">
                <ShieldAlert className="size-3.5" /> {error}
              </p>
            ) : null}

            <button
              type="submit"
              className="w-full rounded-sm border border-primary/60 bg-primary/20 px-4 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-primary transition-colors hover:bg-primary/30"
            >
              Sign In
            </button>
          </form>

          <p className="mt-5 text-center font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted-foreground">
            Authorized personnel only
          </p>

          <div className="mt-6 rounded-sm border border-warning/35 bg-warning/8 p-3">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-warning">
              Prototype credentials — not production security
            </p>
            <div className="mt-2 space-y-1">
              {DEMO_CREDENTIALS.map((c) => (
                <button
                  key={c.username}
                  type="button"
                  onClick={() => {
                    setUsername(c.username);
                    setPassword(c.password);
                  }}
                  className="block w-full text-left font-mono text-[0.62rem] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {c.username} / {c.password}
                </button>
              ))}
            </div>
          </div>
        </Panel>
      </div>
    </div>
  );
}
