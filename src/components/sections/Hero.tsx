"use client";

import Link from "next/link";
import ProgressLine from "@/components/hero/ProgressLine";
import PixelHover from "@/components/effects/PixelHover";
import LinesAppear from "@/components/effects/LinesAppear";
import Squares from "@/components/ui/Squares";
import SpotlightCard from "@/components/ui/SpotlightCard";
import PixelCard from "@/components/ui/PixelCard";
import HeroTerminal from "@/components/ui/HeroTerminal";
import { CountUp, Magnet, ShinyText } from "@/components/ui/ReactBitsPrimitives";
import { HERO } from "@/content/site";

export default function Hero() {
  return (
    <div className="hero-pin">
      <div className="nav-spacer" aria-hidden="true" />
      <section className="hero" style={{ position: "relative", overflow: "hidden", background: "#0c0c0c" }}>
        <Squares direction="diagonal" speed={0.2} squareSize={44} borderColor="#1c1c18" hoverFillColor="#e0492a" />

        {/* TOP 50 / 50 SPLIT */}
        <div className="hero-top" style={{ position: "relative", zIndex: 2, gridTemplateColumns: "1fr 1fr" }}>
          <div className="headline-cell" style={{ borderRight: "1px solid var(--line)" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "6px 12px",
                background: "#141412",
                border: "1px solid var(--line)",
                width: "fit-content",
                fontFamily: "var(--mono)",
                fontSize: "11px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
              }}
            >
              <span style={{ width: "7px", height: "7px", background: "#d8ff00", display: "inline-block" }} />
              <ShinyText text={HERO.kicker} />
            </div>

            <h1
              style={{
                margin: 0,
                fontFamily: '"Pixelify Sans", sans-serif',
                fontWeight: 500,
                fontSize: "clamp(42px, 5vw, 72px)",
                lineHeight: 0.94,
                letterSpacing: "-1px",
                color: "var(--ink)",
              }}
            >
              {HERO.headline}
            </h1>

            <LinesAppear text={HERO.intro} className="intro" />

            <div className="ctas">
              <Magnet strength={6}>
                <PixelHover href="/events" className="cta cta-primary" fill="#f2f2f0" hoverText="#0c0c0c">
                  {HERO.primary.label}
                </PixelHover>
              </Magnet>
              <PixelHover href="/events/hack-and-forge" className="cta cta-secondary" fill="#e0492a" hoverText="#fff">
                Explore Events
              </PixelHover>
            </div>
          </div>

          <div className="terminal-cell" style={{ padding: "32px" }}>
            <SpotlightCard spotlightColor="rgba(59, 91, 217, 0.16)">
              <HeroTerminal />
            </SpotlightCard>
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 2 }}>
          <ProgressLine />
        </div>

        {/* BOTTOM 50 / 25 / 25 GRID */}
        <div
          className="hero-bottom"
          style={{ position: "relative", zIndex: 2, gridTemplateColumns: "2fr 1fr 1fr" }}
        >
          {/* 50%: 3x SpotlightCard + CountUp */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              borderRight: "1px solid var(--line)",
            }}
          >
            {[
              { to: 3, pad: 2, suffix: "", label: "DAYS · JAN 22–24", color: "#3b5bd9", spot: "rgba(59, 91, 217, 0.16)" },
              { to: 10, pad: 0, suffix: "+", label: "TRACKS & EVENTS", color: "#f5c518", spot: "rgba(245, 197, 24, 0.14)" },
              { to: 1, pad: 0, prefix: "₹", suffix: "L+", label: "PRIZE POOL", color: "#d8ff00", spot: "rgba(216, 255, 0, 0.14)" },
            ].map((m, i) => (
              <SpotlightCard key={m.label} spotlightColor={m.spot}>
                <div
                  style={{
                    padding: "24px 20px",
                    height: "100%",
                    borderRight: i < 2 ? "1px solid var(--line)" : undefined,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: "12px",
                  }}
                >
                  <span style={{ width: "7px", height: "7px", background: m.color, display: "inline-block" }} />
                  <div>
                    <p
                      style={{
                        margin: 0,
                        fontFamily: '"Pixelify Sans", sans-serif',
                        fontSize: "40px",
                        lineHeight: 1,
                        color: "var(--ink)",
                      }}
                    >
                      <CountUp to={m.to} pad={m.pad} prefix={m.prefix} suffix={m.suffix} />
                    </p>
                    <p className="label-text" style={{ marginTop: "6px" }}>
                      {m.label}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* 25%: Logistics Dossier */}
          <div
            style={{
              padding: "20px 24px",
              borderRight: "1px solid var(--line)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "8px",
              fontFamily: "var(--mono)",
              fontSize: "11px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", color: "var(--muted)" }}>
              <span style={{ color: "var(--dots)" }}>DATES</span>
              <span>JAN 22–24, 2027</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", color: "var(--muted)" }}>
              <span style={{ color: "var(--dots)" }}>VENUE</span>
              <span>BIT MESRA, RANCHI</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", color: "var(--muted)" }}>
              <span style={{ color: "var(--dots)" }}>FORMAT</span>
              <span>3 DAYS · 10+ TRACKS</span>
            </div>
            <div style={{ marginTop: "4px" }}>
              <span
                style={{
                  display: "inline-block",
                  padding: "4px 8px",
                  background: "#141412",
                  border: "1px solid rgba(216, 255, 0, 0.4)",
                  color: "#d8ff00",
                  fontSize: "10px",
                }}
              >
                ● REGISTRATIONS OPEN
              </span>
            </div>
          </div>

          {/* 25%: React Bits PixelCard Flagship Portal */}
          <Link href="/events/hack-and-forge" style={{ textDecoration: "none", display: "block" }}>
            <PixelCard colors="#e0492a,#3b5bd9,#f5c518,#d8ff00" gap={6} speed={35}>
              <div
                style={{
                  padding: "20px 24px",
                  height: "100%",
                  background: "rgba(20, 20, 18, 0.85)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "10px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "10px",
                    letterSpacing: "0.12em",
                    color: "var(--orange)",
                  }}
                >
                  FLAGSHIP // 24H
                </span>
                <p
                  style={{
                    margin: 0,
                    fontFamily: '"Pixelify Sans", sans-serif',
                    fontSize: "24px",
                    color: "var(--ink)",
                  }}
                >
                  HACK &amp; FORGE
                </p>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "11px",
                    color: "var(--muted)",
                  }}
                >
                  ₹50K POOL · ENTER TRACK →
                </span>
              </div>
            </PixelCard>
          </Link>
        </div>
      </section>
    </div>
  );
}
