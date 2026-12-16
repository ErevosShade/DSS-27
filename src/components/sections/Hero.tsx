"use client";

import HeroCountdown from "@/components/hero/HeroCountdown";
import ProgressLine from "@/components/hero/ProgressLine";
import InfoRows from "@/components/hero/InfoRows";
import PixelHover from "@/components/effects/PixelHover";
import { WordsAppear } from "@/components/effects/Reveal";
import LinesAppear from "@/components/effects/LinesAppear";
import Squares from "@/components/ui/Squares";
import GhostCursor from "@/components/ui/GhostCursor";
import { PixelArrow } from "@/components/icons/Icons";
import { HERO } from "@/content/site";

export default function Hero() {
  return (
    <div className="hero-pin">
      <div className="nav-spacer" aria-hidden="true" />
      <section className="hero" style={{ position: "relative", overflow: "hidden", background: "#0c0c0c" }}>
        <Squares direction="diagonal" speed={0.3} squareSize={44} borderColor="#1b1b18" hoverFillColor="#e0492a" />
        <GhostCursor
          color="#e0492a"
          size={90}
          trailLength={45}
          inertia={0.55}
          turbulence={0.5}
          drift={0.25}
          bloomStrength={0.5}
          grainIntensity={0.04}
          zIndex={1}
        />

        <div className="hero-top" style={{ position: "relative", zIndex: 2, gridTemplateColumns: "1.3fr 0.7fr" }}>
          <div className="headline-cell">
            <p className="label-text hero-kicker">
              <span className="hero-kicker-sq" />
              {HERO.kicker}
            </p>
            <h1
              style={{
                margin: 0,
                fontFamily: '"Pixelify Sans", sans-serif',
                fontWeight: 500,
                fontSize: "clamp(46px, 5.8vw, 80px)",
                lineHeight: 0.96,
                letterSpacing: "-0.02em",
                color: "var(--ink)",
              }}
            >
              {HERO.headline}
            </h1>
            <LinesAppear text={HERO.intro} className="intro" />
            <div className="ctas">
              <PixelHover href="/events" className="cta cta-primary" fill="#f2f2f0" hoverText="#0c0c0c">
                {HERO.primary.label}
              </PixelHover>
              <PixelHover href="/events/hack-and-forge" className="cta cta-secondary" fill="#e0492a" hoverText="#fff">
                Hack &amp; Forge
              </PixelHover>
            </div>
          </div>

          <div
            className="terminal-cell"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              background: "rgba(20, 20, 18, 0.92)",
              borderLeft: "1px solid var(--line)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px 20px",
                background: "#242424",
                borderBottom: "1px solid var(--line)",
                fontFamily: "var(--mono)",
                fontSize: "11px",
                letterSpacing: "0.12em",
                color: "var(--muted)",
              }}
            >
              <span>DSS &apos;27 // TELEMETRY</span>
              <span style={{ color: "var(--lime)" }}>● BIT MESRA</span>
            </div>

            <div
              className="hero-stats"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                borderBottom: "1px solid var(--line)",
              }}
            >
              {HERO.stats.map(([v, l], i) => (
                <div
                  key={l}
                  className="hero-stat"
                  style={{
                    padding: "24px 16px",
                    borderRight: i < 2 ? "1px solid var(--line)" : undefined,
                  }}
                >
                  <p className="hero-stat-value">{v}</p>
                  <p className="label-text">{l}</p>
                </div>
              ))}
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                borderBottom: "1px solid var(--line)",
              }}
            >
              {[
                { num: "01", name: "Hack & Forge · 24H", href: "/events/hack-and-forge", color: "#3b5bd9" },
                { num: "02", name: "Coder's Cup · Bracket", href: "/events/coders-cup", color: "#f5c518" },
                { num: "03", name: "Speaker's Session", href: "/events/speakers-session", color: "#d8ff00" },
              ].map((t) => (
                <a
                  key={t.num}
                  href={t.href}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 20px",
                    borderBottom: "1px solid var(--line)",
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                    textDecoration: "none",
                  }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ width: "7px", height: "7px", background: t.color, display: "inline-block" }} />
                    <span>{t.num} · {t.name}</span>
                  </span>
                  <span style={{ color: "var(--orange)" }}>→</span>
                </a>
              ))}
            </div>

            <div style={{ padding: "16px 20px" }}>
              <HeroCountdown />
            </div>
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 2 }}>
          <ProgressLine />
        </div>

        <div className="hero-bottom" style={{ position: "relative", zIndex: 2, gridTemplateColumns: "1fr auto" }}>
          <div className="info-cell" style={{ borderRight: "1px solid var(--line)" }}>
            <InfoRows />
          </div>
          <div className="cue-cell" style={{ minWidth: "120px" }}>
            {[0, 0.22, 0.44].map((d) => (
              <span key={d} className="cue-arrow" style={{ animationDelay: `${d}s` }}>
                <PixelArrow color="#e0492a" down />
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
