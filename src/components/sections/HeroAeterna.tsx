"use client";

import { useEffect, useRef } from "react";
import ProgressLine from "@/components/hero/ProgressLine";
import PixelHover from "@/components/effects/PixelHover";
import { HERO } from "@/content/site";
import { prefersReducedMotion } from "@/lib/motion";

/* Aeterna-inspired Hero: headline + CTAs above a reaching-hands generative particle stage. */
export default function HeroAeterna() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hoverRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let raf = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles = Array.from({ length: 140 }, (_, i) => ({
      baseX: 0.12 + (i % 20) * 0.015 + Math.random() * 0.02,
      baseY: 0.25 + Math.floor(i / 20) * 0.07 + Math.random() * 0.03,
      phase: Math.random() * Math.PI * 2,
      size: Math.random() > 0.4 ? 3 : 5,
      color: i % 5 === 0 ? "#e0492a" : i % 7 === 0 ? "#3b5bd9" : "#f2f2f0",
    }));

    const draw = (t: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const reduce = prefersReducedMotion();
      const spread = hoverRef.current ? 18 : 6;

      // Left: generative disintegrating hand-silhouette particles
      for (const p of particles) {
        const ox = reduce ? 0 : Math.sin(t * 0.002 + p.phase) * spread;
        const oy = reduce ? 0 : Math.cos(t * 0.0022 + p.phase) * (spread * 0.6);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.78;
        ctx.fillRect(p.baseX * w + ox, p.baseY * h + oy, p.size, p.size);
      }
      ctx.globalAlpha = 1;

      // Right: crisp geometric/stippled reaching hand
      ctx.strokeStyle = "#f2f2f0";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(w * 0.96, h * 0.42);
      ctx.lineTo(w * 0.68, h * 0.46);
      ctx.lineTo(w * 0.58, h * 0.48);
      ctx.lineTo(w * 0.68, h * 0.54);
      ctx.lineTo(w * 0.74, h * 0.68);
      ctx.lineTo(w * 0.96, h * 0.64);
      ctx.stroke();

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
      <div className="nav-spacer" aria-hidden="true" />
      <section className="hero" style={{ position: "relative", overflow: "hidden" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            padding: "56px 24px 24px",
            gap: "18px",
          }}
        >
          <p className="label-text hero-kicker" style={{ justifyContent: "center" }}>
            <span className="hero-kicker-sq" />
            {HERO.kicker}
          </p>
          <h1 style={{ maxWidth: "15ch", margin: 0 }}>{HERO.headline}</h1>
          <div className="ctas" style={{ justifyContent: "center" }}>
            <PixelHover href="/events" className="cta cta-primary" fill="#f2f2f0" hoverText="#0c0c0c">
              {HERO.primary.label}
            </PixelHover>
            <PixelHover href="/events/hack-and-forge" className="cta cta-secondary" fill="#e0492a" hoverText="#fff">
              Hack &amp; Forge
            </PixelHover>
          </div>
        </div>

        <div
          onMouseEnter={() => {
            hoverRef.current = true;
          }}
          onMouseLeave={() => {
            hoverRef.current = false;
          }}
          style={{ width: "100%", height: "clamp(180px, 24vw, 280px)", cursor: "crosshair" }}
        >
          <canvas ref={canvasRef} aria-hidden="true" style={{ width: "100%", height: "100%", display: "block" }} />
        </div>

        <ProgressLine />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", borderTop: "1px solid var(--line)" }}>
          {HERO.stats.map(([v, l], i) => (
            <div
              key={l}
              style={{
                padding: "20px 24px",
                textAlign: "center",
                borderRight: i < 2 ? "1px solid var(--line)" : undefined,
              }}
            >
              <p className="hero-stat-value">{v}</p>
              <p className="label-text">{l}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
