"use client";

import { useEffect, useRef } from "react";

interface OrbProps {
  hoverIntensity?: number;
  rotateOnHover?: boolean;
}

export default function Orb({ hoverIntensity = 0.6 }: OrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hoverRef = useRef(false);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let raf = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.offsetWidth * dpr);
      canvas.height = Math.round(canvas.offsetHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (t: number) => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.fillStyle = "#0c0c0c";
      ctx.fillRect(0, 0, w, h);

      const cx = w * (0.5 + (pointerRef.current.x - 0.5) * (hoverRef.current ? 0.12 : 0.03));
      const cy = h * (0.48 + (pointerRef.current.y - 0.5) * (hoverRef.current ? 0.12 : 0.03));
      const baseR = Math.min(w, h) * 0.34;
      const pulse = Math.sin(t * 0.002) * 8 + (hoverRef.current ? 18 * hoverIntensity : 0);
      const r = baseR + pulse;

      // Outer cobalt-blue & orange-red atmospheric orb
      const g1 = ctx.createRadialGradient(cx - r * 0.2, cy - r * 0.15, r * 0.08, cx, cy, r * 1.35);
      g1.addColorStop(0, "rgba(224, 73, 42, 0.55)");
      g1.addColorStop(0.45, "rgba(59, 91, 217, 0.35)");
      g1.addColorStop(0.8, "rgba(245, 197, 24, 0.12)");
      g1.addColorStop(1, "rgba(12, 12, 12, 0)");

      ctx.fillStyle = g1;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Subtle glitch scanlines when hovered
      if (hoverRef.current) {
        ctx.fillStyle = "rgba(242, 242, 240, 0.06)";
        for (let i = 0; i < 6; i++) {
          const sy = cy - r + Math.random() * r * 2;
          ctx.fillRect(cx - r, sy, r * 2, 2);
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: (e.clientX - rect.left) / Math.max(1, rect.width),
        y: (e.clientY - rect.top) / Math.max(1, rect.height),
      };
      hoverRef.current = true;
    };
    const onLeave = () => {
      hoverRef.current = false;
    };

    canvas.addEventListener("mousemove", onMove);
    canvas.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
    };
  }, [hoverIntensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
        zIndex: 0,
      }}
    />
  );
}
