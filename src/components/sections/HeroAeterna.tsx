"use client";

import { useEffect, useRef } from "react";
import ProgressLine from "@/components/hero/ProgressLine";
import PixelHover from "@/components/effects/PixelHover";
import MaskedHeading from "@/components/ui/MaskedHeading";
import FluidMaskReveal from "@/components/ui/FluidMaskReveal";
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

    const particles = Array.from({ length: 220 }, () => ({
      x: Math.random() * canvas.clientWidth,
      y: Math.random() * canvas.clientHeight,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      baseVx: (Math.random() - 0.5) * 0.45,
      baseVy: (Math.random() - 0.5) * 0.45,
      size: Math.random() > 0.5 ? 4 : 7,
      weight: 0.4 + Math.random() * 0.6,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }));

    const mouse = { x: -9999, y: -9999, active: false };
    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = mouse.x >= 0 && mouse.y >= 0 && mouse.x <= r.width && mouse.y <= r.height;
    };
    const onLeave = () => {
      mouse.active = false;
    };
    const onDown = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const bx = e.clientX - r.left;
      const by = e.clientY - r.top;
      if (bx < 0 || by < 0 || bx > r.width || by > r.height) return;
      for (const p of particles) {
        const dx = p.x - bx;
        const dy = p.y - by;
        const dist = Math.hypot(dx, dy);
        if (dist < 240) {
          const force = (1 - dist / 240) * 14 + 3;
          const angle = dist > 0.1 ? Math.atan2(dy, dx) : Math.random() * Math.PI * 2;
          p.vx += Math.cos(angle) * force;
          p.vy += Math.sin(angle) * force;
        }
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });

    const frame = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        let glow = 0;
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const mdist = Math.hypot(dx, dy);
          if (mdist < 200) {
            glow = 1 - mdist / 200;
            // Magnetic convergence toward cursor
            if (mdist > 8) {
              p.vx += (dx / mdist) * 0.22 * glow;
              p.vy += (dy / mdist) * 0.22 * glow;
            }
          }
        }

        // Damp back toward calm base drift
        p.vx += (p.baseVx - p.vx) * 0.04;
        p.vy += (p.baseVy - p.vy) * 0.04;
        p.x = (p.x + p.vx + w) % w;
        p.y = (p.y + p.vy + h) % h;

        const inTitleZone = true;
        if (inTitleZone) glow = Math.max(glow, 0.55);

        ctx.save();
        if (glow > 0.05) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 18 * glow;
          ctx.globalAlpha = 0.2 + glow * 0.8;
        } else {
          ctx.globalAlpha = 0.14;
        }
        ctx.fillStyle = p.color;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      // Mask fireflies directly inside "DATA SCIENCE / SUMMIT 2027."
      ctx.globalCompositeOperation = "destination-in";
      ctx.fillStyle = "#000";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const fs = Math.min(Math.max(w * 0.088, 40), 92);
      ctx.font = `600 ${fs}px "Pixelify Sans", sans-serif`;
      ctx.fillText("DATA SCIENCE", w / 2, h * 0.34);
      ctx.fillText("SUMMIT 2027.", w / 2, h * 0.72);
      ctx.globalCompositeOperation = "source-over";

      // Crisp outline around the masked letters
      ctx.strokeStyle = "rgba(242, 242, 240, 0.32)";
      ctx.lineWidth = 1;
      ctx.strokeText("DATA SCIENCE", w / 2, h * 0.34);
      ctx.strokeText("SUMMIT 2027.", w / 2, h * 0.72);

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    const ro = new ResizeObserver(() => {
      resize();
      for (const p of particles) {
        p.x = Math.random() * Math.max(1, canvas.clientWidth);
        p.y = Math.random() * Math.max(1, canvas.clientHeight);
      }
    });
    ro.observe(canvas);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <div className="hero-pin">
      <div className="nav-spacer" aria-hidden="true" />
      <section className="hero" style={{ position: "relative", overflow: "hidden" }}>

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
          <div style={{ position: "relative", width: "100%", maxWidth: "1050px", height: "clamp(110px, 14vw, 170px)", cursor: "crosshair" }}>
            <h1
              style={{
                position: "absolute",
                width: "1px",
                height: "1px",
                overflow: "hidden",
                clip: "rect(0, 0, 0, 0)",
                whiteSpace: "nowrap",
              }}
            >
              {HERO.headline}
            </h1>
            <FluidMaskReveal
              src="/images/hero-contora-texture.jpg"
              background="#0c0c0c"
              maskText={HERO.headline}
              fluidStrength={0.14}
              fluidRadius={0.28}
              fluidWave={0.65}
              chromaticSplit={0.85}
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
