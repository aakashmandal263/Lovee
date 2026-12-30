import type { CSSProperties } from "react";

// Deterministic values so the server and browser draw the same petals.
const petals = Array.from({ length: 18 }, (_, i) => {
  const left = (i * 53 + 7) % 100;
  const size = 12 + ((i * 7) % 14);
  const duration = 14 + ((i * 5) % 12);
  const delay = -((i * 37) % 26);
  const drift = ((i % 2 === 0 ? 1 : -1) * (6 + ((i * 3) % 10))).toString() + "vw";
  const spin = (240 + ((i * 47) % 300)).toString() + "deg";
  const opacity = 0.35 + ((i * 11) % 45) / 100;
  return { left, size, duration, delay, drift, spin, opacity };
});

export function Petals({ contained = false }: { contained?: boolean }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none inset-0 z-0 overflow-hidden ${contained ? "absolute" : "fixed"}`}>
      {petals.map((p, i) => (
        <span
          key={i}
          className="petal"
          style={
            {
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size * 1.15}px`,
              opacity: p.opacity,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              "--drift": p.drift,
              "--spin": p.spin,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
