import { Suspense, lazy, useEffect, useState } from "react";
import type { Hotspot } from "@/lib/siris-data";
import { Particles } from "./primitives";

const SubseaScene = lazy(() => import("./SubseaScene"));

/**
 * Client-only wrapper for the WebGL subsea diorama.
 * Heavy 3D is skipped on small screens and when the user prefers reduced motion.
 */
export function HeroScene({ onSelect }: { onSelect: (h: Hotspot) => void }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    setEnabled(!reduced && !small);
  }, []);

  if (!enabled) {
    return (
      <div className="absolute inset-0 grid-etch">
        <Particles count={30} />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_20%,color-mix(in_oklab,var(--color-primary)_18%,transparent),transparent_70%)]" />
      </div>
    );
  }

  return (
    <Suspense fallback={<div className="absolute inset-0 grid-etch" />}>
      <SubseaScene onSelect={onSelect} />
    </Suspense>
  );
}
