"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/motion";

interface WavesProps {
  lineColor?: string;
  backgroundColor?: string;
  waveAmpX?: number;
  waveAmpY?: number;
  xGap?: number;
  yGap?: number;
}

export default function Waves({
  lineColor = "rgba(224, 73, 42, 0.28)",
  backgroundColor = "#0c0c0c",
  waveAmpX = 18,
  waveAmpY = 12,
  xGap = 18,
  yGap = 32,
}: WavesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999 });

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

    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onLeave = () => {
      mouse.current = { x: -9999, y: -9999 };
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    const draw = (t: number) => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const reduce = prefersReducedMotion();
      const time = reduce ? 0 : t * 0.0012;

      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;

      for (let x = 0; x <= w + xGap; x += xGap) {
        ctx.beginPath();
        for (let y = 0; y <= h + yGap; y += yGap) {
          const wave = Math.sin(x * 0.012 + time) * waveAmpX + Math.cos(y * 0.015 + time * 0.8) * waveAmpY;
          const dx = x - mouse.current.x;
          const dy = y - mouse.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const push = !reduce && dist < 160 ? ((160 - dist) / 160) * 28 : 0;
          const px = x + wave + (dist > 0 ? (dx / dist) * push : 0);
          const py = y + (dist > 0 ? (dy / dist) * push * 0.5 : 0);
          if (y === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [lineColor, backgroundColor, waveAmpX, waveAmpY, xGap, yGap]);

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
