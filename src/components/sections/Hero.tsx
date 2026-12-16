"use client";

import { useEffect, useRef } from "react";
import HeroCountdown from "@/components/hero/HeroCountdown";
import ProgressLine from "@/components/hero/ProgressLine";
import InfoRows from "@/components/hero/InfoRows";
import PixelHover from "@/components/effects/PixelHover";
import { HERO } from "@/content/site";
import { prefersReducedMotion } from "@/lib/motion";

/* Contora-inspired Hero: live animated multi-layer Orb masked inside the DSS '27 typography. */
export default function Hero() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0.5, y: 0.5, hover: false });

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;

    let raf = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(wrap.clientWidth * dpr);
      canvas.height = Math.round(wrap.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = (t: number) => {
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      const reduce = prefersReducedMotion();
      const time = reduce ? 0 : t * 0.0014;

      ctx.clearRect(0, 0, w, h);

      // Base fill so letters are always legible
      ctx.fillStyle = "#1f1f1c";
      ctx.fillRect(0, 0, w, h);

      // Live rotating / pulsing multi-lobe Orb
      const px = pointer.current.hover ? pointer.current.x : 0.5 + Math.sin(time * 0.7) * 0.14;
      const py = pointer.current.hover ? pointer.current.y : 0.5 + Math.cos(time * 0.6) * 0.12;
      const cx = w * px;
      const cy = h * py;
      const r = Math.max(w, h) * 0.42;

      const g1 = ctx.createRadialGradient(
        cx + Math.cos(time) * 36,
        cy + Math.sin(time) * 24,
        r * 0.05,
        cx,
        cy,
        r
      );
      g1.addColorStop(0, "#d8ff00");
      g1.addColorStop(0.28, "#e0492a");
      g1.addColorStop(0.62, "#3b5bd9");
      g1.addColorStop(0.88, "#f5c518");
      g1.addColorStop(1, "rgba(12, 12, 12, 0)");

      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      // Mask the live Orb strictly inside "DSS '27"
      ctx.globalCompositeOperation = "destination-in";
      ctx.fillStyle = "#000";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const fontSize = Math.min(Math.max(w * 0.21, 64), 210);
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
      <section className="hero" style={{ background: "#0c0c0c" }}>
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
              pointer.current = {
                x: (e.clientX - r.left) / Math.max(1, r.width),
                y: (e.clientY - r.top) / Math.max(1, r.height),
                hover: true,
              };
            }}
            onPointerLeave={() => {
              pointer.current.hover = false;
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
