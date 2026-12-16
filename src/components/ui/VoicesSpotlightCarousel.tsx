"use client";

import { useState } from "react";
import Image from "next/image";
import PixelHover from "@/components/effects/PixelHover";
import type { SpeakerVoice } from "@/lib/data/types";

export default function VoicesSpotlightCarousel({ speakers }: { speakers: SpeakerVoice[] }) {
  const [index, setIndex] = useState(0);
  if (!speakers.length) return null;

  const current = speakers[index];
  const prev = () => setIndex((i) => (i - 1 + speakers.length) % speakers.length);
  const next = () => setIndex((i) => (i + 1) % speakers.length);

  return (
    <section className="vsc-shell" aria-label="Featured speaker spotlight">
      <div className="vsc-bar">
        <div className="vsc-bar-left">
          <span className="sub-filter-sq" style={{ background: current.accent }} aria-hidden="true" />
          <span>
            SPOTLIGHT // {String(index + 1).padStart(2, "0")} OF {String(speakers.length).padStart(2, "0")}
          </span>
        </div>
        <div className="vsc-controls">
          <PixelHover as="button" fill="#e0492a" hoverText="#fff" className="vsc-btn" onClick={prev}>
            ← PREV
          </PixelHover>
          <PixelHover as="button" fill="#e0492a" hoverText="#fff" className="vsc-btn" onClick={next}>
            NEXT →
          </PixelHover>
        </div>
      </div>

      <div className="vsc-body">
        <div className="vsc-quote-col">
          <span className="testi-accent" style={{ background: current.accent }} />
          <blockquote className="vsc-quote">&ldquo;{current.quote}&rdquo;</blockquote>
          <div className="vsc-meta">
            <p className="vsc-name">{current.name}</p>
            <p className="vsc-role">{current.role}</p>
          </div>
        </div>

        <div className="vsc-photo-col">
          <div className="vsc-photo">
            <Image
              src={current.photo}
              alt={current.alt}
              fill
              sizes="(max-width: 960px) 100vw, 420px"
              style={{ objectPosition: "center 20%" }}
            />
          </div>
        </div>
      </div>

      <div className="vsc-dots" role="tablist" aria-label="Select featured speaker">
        {speakers.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Show ${s.name}`}
            onClick={() => setIndex(i)}
            className={`vsc-dot ${i === index ? "is-active" : ""}`}
            style={{ background: i === index ? current.accent : undefined }}
          />
        ))}
      </div>
    </section>
  );
}
