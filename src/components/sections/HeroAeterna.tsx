"use client";

import { useEffect, useRef } from "react";
import ProgressLine from "@/components/hero/ProgressLine";
import PixelHover from "@/components/effects/PixelHover";
import { HERO } from "@/content/site";
import { prefersReducedMotion } from "@/lib/motion";

const COLORS = ["#e0492a", "#3b5bd9", "#f5c518", "#d8ff00"];

export default function HeroAeterna() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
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

    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * canvas.clientWidth,
      y: Math.random() * canvas.clientHeight,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: Math.random() > 0.5 ? 4 : 6,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));

    const frame = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x = (p.x + p.vx + w) % w;
        p.y = (p.y + p.vy + h) % h;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.35;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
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
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0 }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "88px 24px 64px",
            gap: "24px",
          }}
        >
          <p className="label-text hero-kicker" style={{ justifyContent: "center" }}>
            <span className="hero-kicker-sq" />
            {HERO.kicker}
          </p>
          <h1 style={{ maxWidth: "14ch", margin: 0 }}>{HERO.headline}</h1>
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

        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            borderTop: "1px solid var(--line)",
          }}
        >
          {HERO.stats.map(([v, l], i) => (
            <div
              key={l}
              style={{
                padding: "24px",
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
