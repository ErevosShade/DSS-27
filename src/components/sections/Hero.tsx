"use client";

import HeroCountdown from "@/components/hero/HeroCountdown";
import ProgressLine from "@/components/hero/ProgressLine";
import InfoRows from "@/components/hero/InfoRows";
import PixelHover from "@/components/effects/PixelHover";
import GhostCursor from "@/components/ui/GhostCursor";
import { HERO } from "@/content/site";

/* Contora-inspired Hero: white DSS '27 typography with React Bits GhostCursor fluid smoke on hover. */
export default function Hero() {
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
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "1100px",
              padding: "16px 0",
              cursor: "crosshair",
            }}
          >
            <h1
              style={{
                margin: 0,
                fontFamily: '"Pixelify Sans", sans-serif',
                fontWeight: 600,
                fontSize: "clamp(64px, 16vw, 200px)",
                lineHeight: 0.92,
                letterSpacing: "-0.02em",
                color: "#f2f2f0",
                userSelect: "none",
              }}
            >
              DSS &apos;27
            </h1>
            <GhostCursor
              color="#d8ff00"
              size={100}
              trailLength={55}
              inertia={0.5}
              turbulence={0.6}
              drift={0.3}
              bloomStrength={0.65}
              grainIntensity={0.05}
              mixBlendMode="multiply"
              zIndex={2}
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
