"use client";

import ProgressLine from "@/components/hero/ProgressLine";
import PixelHover from "@/components/effects/PixelHover";
import LinesAppear from "@/components/effects/LinesAppear";
import Squares from "@/components/ui/Squares";
import GhostCursor from "@/components/ui/GhostCursor";
import { Magnet, ShinyText } from "@/components/ui/ReactBitsPrimitives";
import { HERO } from "@/content/site";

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
        <Squares direction="diagonal" speed={0.22} squareSize={44} borderColor="#1c1c18" hoverFillColor="#e0492a" />
        <GhostCursor
          color="#e0492a"
          size={95}
          trailLength={50}
          inertia={0.55}
          turbulence={0.5}
          drift={0.25}
          bloomStrength={0.55}
          grainIntensity={0.04}
          zIndex={1}
        />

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
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              background: "#141412",
              border: "1px solid var(--line)",
              fontFamily: "var(--mono)",
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            <span style={{ width: "7px", height: "7px", background: "#d8ff00", display: "inline-block" }} />
            <ShinyText text="SDS · BIT MESRA · JAN 22–24, 2027" />
          </div>

          <h1
            style={{
              margin: 0,
              maxWidth: "14ch",
              fontFamily: '"Pixelify Sans", sans-serif',
              fontWeight: 500,
              fontSize: "clamp(48px, 7.2vw, 104px)",
              lineHeight: 0.92,
              letterSpacing: "-0.02em",
              color: "var(--ink)",
            }}
          >
            {HERO.headline}
          </h1>

          <LinesAppear
            text="Three days of talks, workshops, and competitions on data, machine learning, and AI."
            className="intro"
          />

          <div className="ctas" style={{ justifyContent: "center", marginTop: "8px" }}>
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

        <div style={{ position: "relative", zIndex: 2 }}>
          <ProgressLine />
        </div>
      </section>
    </div>
  );
}
