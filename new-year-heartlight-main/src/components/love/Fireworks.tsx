import { useEffect, useRef } from "react";

type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; color: string };

const TOKENS = ["--gold", "--gold-soft", "--rose", "--blush", "--card"];

/** Lightweight canvas fireworks in the site's own colours. Stops when paused or when motion is reduced. */
export function Fireworks({ paused }: { paused: boolean }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const styles = getComputedStyle(document.documentElement);
    const colors = TOKENS.map((t) => styles.getPropertyValue(t).trim()).filter(Boolean);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    let sparks: Spark[] = [];
    let nextBurst = 0;
    let last = performance.now();
    let frame = 0;

    const burst = () => {
      const x = width * (0.12 + Math.random() * 0.76);
      const y = height * (0.1 + Math.random() * 0.45);
      const color = colors[Math.floor(Math.random() * colors.length)] ?? "white";
      const accent = colors[Math.floor(Math.random() * colors.length)] ?? color;
      const count = width < 640 ? 34 : 54;
      const power = 70 + Math.random() * 90;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
        const speed = power * (0.55 + Math.random() * 0.45);
        const max = 1.1 + Math.random() * 0.7;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: max,
          max,
          color: i % 3 === 0 ? accent : color,
        });
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!document.hidden) {
        if (now >= nextBurst && sparks.length < 500) {
          burst();
          nextBurst = now + 650 + Math.random() * 900;
        }
        // Fade the previous frame to leave soft trails.
        ctx.globalCompositeOperation = "destination-out";
        ctx.globalAlpha = 0.2;
        ctx.fillRect(0, 0, width, height);
        ctx.globalCompositeOperation = "lighter";
        sparks = sparks.filter((s) => s.life > 0);
        for (const s of sparks) {
          s.vx *= 0.985;
          s.vy = s.vy * 0.985 + 38 * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.life -= dt;
          ctx.globalAlpha = Math.max(s.life / s.max, 0);
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [paused]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
