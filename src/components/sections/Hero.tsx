"use client";

import HeroCountdown from "@/components/hero/HeroCountdown";
import ProgressLine from "@/components/hero/ProgressLine";
import PixelHover from "@/components/effects/PixelHover";
import Squares from "@/components/ui/Squares";
import { Magnet } from "@/components/ui/ReactBitsPrimitives";

export default function Hero() {
  return (
    <div className="hero-pin">
      <div className="nav-spacer" aria-hidden="true" />
      <section
        className="hero"
        style={{
          position: "relative",
          overflow: "hidden",
          background: "#0c0c0c",
          minHeight: "calc(100svh - 60px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Squares direction="diagonal" speed={0.25} squareSize={44} borderColor="#22221e" hoverFillColor="#3b5bd9" />

        <div
          style={{
            position: "relative",
            zIndex: 2,
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "64px 24px",
            gap: "24px",
          }}
        >
          <h1
            style={{
              margin: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              fontFamily: '"Pixelify Sans", sans-serif',
              fontWeight: 700,
              fontSize: "clamp(50px, 8.2vw, 118px)",
              lineHeight: 0.92,
              letterSpacing: "-0.02em",
            }}
          >
            <span
              style={{
                background: "linear-gradient(180deg, #f2f2f0 25%, #8a8a82 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              DATA SCIENCE
            </span>
            <span style={{ display: "inline-flex", alignItems: "flex-start" }}>
              <span
                style={{
                  background: "linear-gradient(180deg, #f2f2f0 25%, #8a8a82 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                SUMMIT
              </span>
              <sup
                style={{
                  fontSize: "clamp(20px, 2.8vw, 38px)",
                  lineHeight: 1,
                  color: "#e0492a",
                  marginLeft: "8px",
                  marginTop: "6px",
                }}
              >
                &apos;27
              </sup>
            </span>
          </h1>

          <p className="intro" style={{ maxWidth: "48ch", margin: 0, color: "var(--muted)" }}>
            Three days of talks, workshops, and{" "}
            <span style={{ color: "#3b5bd9", fontWeight: 500 }}>AI-generated possibilities.</span>
          </p>

          <div className="ctas" style={{ justifyContent: "center", marginTop: "8px" }}>
            <Magnet strength={6}>
              <PixelHover
                href="/events"
                className="cta cta-primary"
                fill="#f2f2f0"
                hoverText="#0c0c0c"
                style={{ background: "#e0492a", color: "#fff", borderColor: "#e0492a" }}
              >
                REGISTER NOW →
              </PixelHover>
            </Magnet>
            <PixelHover href="/events/hack-and-forge" className="cta cta-secondary" fill="#e0492a" hoverText="#fff">
              VIEW EVENTS
            </PixelHover>
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 2 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
              padding: "12px 24px",
              borderTop: "1px solid var(--line)",
              fontFamily: "var(--mono)",
              fontSize: "11px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--muted)",
            }}
          >
            <span>JAN 22–24, 2027 · BIT MESRA, RANCHI</span>
            <HeroCountdown />
          </div>
          <ProgressLine />
        </div>
      </section>
    </div>
  );
}
