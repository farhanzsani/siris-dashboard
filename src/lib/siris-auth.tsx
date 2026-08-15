/**
 * Prototype client-side demo authentication.
 * NOT production security: credentials are hardcoded and the session lives in
 * localStorage only. Replace with a real auth backend before any field use.
 */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Role = "operator" | "researcher" | "admin";

export type DemoUser = { username: string; role: Role };

const DEMO_ACCOUNTS: Record<string, { password: string; role: Role }> = {
  operator: { password: "siris2026", role: "operator" },
  researcher: { password: "siris2026", role: "researcher" },
  admin: { password: "siris2026", role: "admin" },
};

const STORAGE_KEY = "siris.demo.session";

type AuthValue = {
  user: DemoUser | null;
  ready: boolean;
  signIn: (username: string, password: string) => { ok: boolean; error?: string };
  signOut: () => void;
};

const AuthContext = createContext<AuthValue | null>(null);

export function SirisAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw) as DemoUser);
    } catch {
      /* ignore corrupted demo session */
    }
    setReady(true);
  }, []);

  const value = useMemo<AuthValue>(
    () => ({
      user,
      ready,
      signIn: (username, password) => {
        const account = DEMO_ACCOUNTS[username.trim().toLowerCase()];
        if (!account || account.password !== password) {
          return { ok: false, error: "Invalid demo credentials." };
        }
        const next: DemoUser = { username: username.trim().toLowerCase(), role: account.role };
        setUser(next);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        return { ok: true };
      },
      signOut: () => {
        setUser(null);
        window.localStorage.removeItem(STORAGE_KEY);
      },
    }),
    [user, ready],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useSirisAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useSirisAuth must be used inside SirisAuthProvider");
  return ctx;
}

export const DEMO_CREDENTIALS = [
  { username: "operator", password: "siris2026" },
  { username: "researcher", password: "siris2026" },
  { username: "admin", password: "siris2026" },
];
