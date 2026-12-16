"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { prefersReducedMotion } from "@/lib/motion";

const COLORS = ["#e0492a", "#3b5bd9", "#f5c518", "#d8ff00", "#f2f2f0"];
const DURATION_MS = 950;
const CELL = 44;

export default function PageTransition() {
  const pathname = usePathname();
  const prevPath = useRef<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (prevPath.current === null) {
      prevPath.current = pathname;
      return;
    }
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;

    if (prefersReducedMotion()) return;
    queueMicrotask(() => setActive(true));
  }, [pathname]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      setActive(false);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cols = Math.max(1, Math.ceil(W / CELL));
    const rows = Math.max(1, Math.ceil(H / CELL));
    const total = cols * rows;
    const seeds = Array.from({ length: total }, () => ({
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      threshold: Math.random(),
    }));

    const start = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION_MS);
      ctx.fillStyle = "#0c0c0c";
      ctx.fillRect(0, 0, W, H);

      // First half: pixels dense in; second half: pixels dissolve out
      const density = t < 0.45 ? 0.35 + (t / 0.45) * 0.45 : 0.8 * (1 - (t - 0.45) / 0.55);

      for (let i = 0; i < total; i++) {
        const s = seeds[i];
        if (s.threshold < density) {
          const c = i % cols;
          const r = Math.floor(i / cols);
          ctx.fillStyle = s.color;
          ctx.fillRect(c * CELL, r * CELL, CELL - 2, CELL - 2);
        }
      }

      if (t < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        setActive(false);
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9998,
        pointerEvents: "none",
        background: "transparent",
      }}
    >
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%", display: "block" }} />
    </div>
  );
}
