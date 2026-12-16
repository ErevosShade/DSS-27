"use client";

import { useEffect, useRef } from "react";
import HeroCountdown from "@/components/hero/HeroCountdown";
import ProgressLine from "@/components/hero/ProgressLine";
import InfoRows from "@/components/hero/InfoRows";
import PixelHover from "@/components/effects/PixelHover";
import { HERO } from "@/content/site";
import { prefersReducedMotion } from "@/lib/motion";

const COLORS = ["#e0492a", "#3b5bd9", "#f5c518", "#d8ff00", "#f2f2f0"];

/* Contora-inspired Hero: giant centered DSS '27 wordmark masking an interactive pixel-particle canvas. */
export default function Hero() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: -999, y: -999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !wrap || !ctx) return;

    let raf = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(wrap.clientWidth * dpr);
      canvas.height = Math.round(wrap.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const cell = 14;
    const cols = Math.ceil(wrap.clientWidth / cell) + 2;
    const rows = Math.ceil(wrap.clientHeight / cell) + 2;
    const grid = Array.from({ length: cols * rows }, (_, i) => ({
      c: i % cols,
      r: Math.floor(i / cols),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      phase: Math.random() * Math.PI * 2,
    }));

    const draw = (t: number) => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      ctx.fillStyle = "#181816";
      ctx.fillRect(0, 0, w, h);

      const reduce = prefersReducedMotion();
      for (const p of grid) {
        const x = p.c * cell;
        const y = p.r * cell;
        const dx = x - pointer.current.x;
        const dy = y - pointer.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const boost = pointer.current.active && dist < 140 ? 1 - dist / 140 : 0;
        const wave = reduce ? 0.5 : 0.35 + 0.35 * Math.sin(t * 0.002 + p.phase);
        const alpha = Math.min(1, wave + boost * 0.75);
        const size = cell - 2 + boost * 3;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = boost > 0.35 ? "#e0492a" : p.color;
        ctx.fillRect(x, y, size, size);
      }
      ctx.globalAlpha = 1;

      // Mask the pixel field inside the giant "DSS '27" typography
      ctx.globalCompositeOperation = "destination-in";
      ctx.fillStyle = "#000";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const fontSize = Math.min(Math.max(w * 0.19, 64), 210);
      ctx.font = `600 ${fontSize}px "Pixelify Sans", sans-serif`;
      ctx.fillText("DSS '27", w / 2, h / 2);
      ctx.globalCompositeOperation = "source-over";

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="hero-pin">
      <div className="dots" aria-hidden="true" />
      <div className="nav-spacer" aria-hidden="true" />
      <section className="hero">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "56px 24px 40px",
            gap: "20px",
            textAlign: "center",
          }}
        >
          <p className="label-text hero-kicker" style={{ justifyContent: "center" }}>
            <span className="hero-kicker-sq" />
            {HERO.kicker}
          </p>

          <div
            ref={wrapRef}
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top, active: true };
            }}
            onPointerLeave={() => {
              pointer.current.active = false;
            }}
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "1100px",
              height: "clamp(140px, 24vw, 260px)",
              cursor: "crosshair",
            }}
          >
            <h1 className="sr-only">{HERO.headline}</h1>
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              style={{ width: "100%", height: "100%", display: "block" }}
            />
          </div>

          <p className="intro" style={{ maxWidth: "56ch", margin: 0 }}>
            {HERO.intro}
          </p>

          <div className="ctas" style={{ justifyContent: "center" }}>
            <PixelHover href="/events" className="cta cta-primary" fill="#f2f2f0" hoverText="#0c0c0c">
              {HERO.primary.label}
            </PixelHover>
            <PixelHover href="/events/hack-and-forge" className="cta cta-secondary" fill="#e0492a" hoverText="#fff">
              Hack &amp; Forge
            </PixelHover>
          </div>
        </div>

        <ProgressLine />

        <div className="hero-bottom" style={{ gridTemplateColumns: "1fr auto" }}>
          <div className="info-cell" style={{ borderRight: "1px solid var(--line)" }}>
            <InfoRows />
          </div>
          <div style={{ padding: "20px 28px", display: "flex", alignItems: "center" }}>
            <HeroCountdown />
          </div>
        </div>
      </section>
    </div>
  );
}
