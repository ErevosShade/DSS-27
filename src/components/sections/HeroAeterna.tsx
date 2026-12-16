"use client";

import { useState } from "react";
import Image from "next/image";
import ProgressLine from "@/components/hero/ProgressLine";
import PixelHover from "@/components/effects/PixelHover";
import { HERO } from "@/content/site";

/* Aeterna-inspired Hero: headline + CTAs above a high-contrast stippled reaching-hands stage. */
export default function HeroAeterna() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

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
            padding: "56px 24px 20px",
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
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const x = ((e.clientX - r.left) / r.width - 0.5) * 18;
            const y = ((e.clientY - r.top) / r.height - 0.5) * 10;
            setOffset({ x, y });
          }}
          onPointerLeave={() => setOffset({ x: 0, y: 0 })}
          style={{
            position: "relative",
            width: "100%",
            height: "clamp(200px, 28vw, 340px)",
            overflow: "hidden",
            cursor: "crosshair",
          }}
        >
          <Image
            src="/images/hero-aeterna-hands.jpg"
            alt="Stippled hands reaching toward each other"
            fill
            priority
            sizes="100vw"
            style={{
              objectFit: "cover",
              objectPosition: "center",
              transform: `scale(1.04) translate3d(${offset.x}px, ${offset.y}px, 0)`,
              transition: "transform 0.25s ease-out",
            }}
          />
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
