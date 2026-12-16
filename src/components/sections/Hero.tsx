"use client";

import { useState } from "react";
import HeroCountdown from "@/components/hero/HeroCountdown";
import ProgressLine from "@/components/hero/ProgressLine";
import InfoRows from "@/components/hero/InfoRows";
import PixelHover from "@/components/effects/PixelHover";
import { HERO } from "@/content/site";

/* Contora-inspired Hero: 3D neural cluster masked inside the D S S '27 typography on #0c0c0c. */
export default function Hero() {
  const [pos, setPos] = useState({ x: 50, y: 50 });

  return (
    <div className="hero-pin">
      <div className="dots" aria-hidden="true" />
      <div className="nav-spacer" aria-hidden="true" />
      <section className="hero" style={{ position: "relative", overflow: "hidden", background: "#0c0c0c" }}>
        <div
          style={{
            position: "relative",
            zIndex: 1,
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

          <h1
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setPos({
                x: ((e.clientX - r.left) / r.width) * 100,
                y: ((e.clientY - r.top) / r.height) * 100,
              });
            }}
            onPointerLeave={() => setPos({ x: 50, y: 50 })}
            style={{
              margin: 0,
              fontFamily: '"Pixelify Sans", sans-serif',
              fontWeight: 600,
              fontSize: "clamp(64px, 16vw, 200px)",
              lineHeight: 0.92,
              letterSpacing: "0.04em",
              backgroundImage: "url('/images/hero-contora-texture.jpg')",
              backgroundSize: "150% auto",
              backgroundPosition: `${pos.x}% ${pos.y}%`,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextStroke: "1px rgba(242, 242, 240, 0.25)",
              color: "transparent",
              transition: "background-position 0.2s ease-out",
              cursor: "crosshair",
              userSelect: "none",
            }}
          >
            D S S &apos;27
          </h1>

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
