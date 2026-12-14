"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { WordsAppear } from "@/components/effects/Reveal";
import { usePixelFill } from "@/hooks/usePixelFill";
import { TESTIMONIALS, TESTIMONIALS_META, TESTIMONIALS_TITLE } from "@/content/site";

const ACCENTS = ["#3b5bd9", "#f5c518", "#e0492a", "#d8ff00"];
const ITEMS = TESTIMONIALS.map((t, i) => ({
  ...t,
  accent: ACCENTS[i % ACCENTS.length],
  num: String(i + 1).padStart(2, "0"),
}));
const TOTAL = String(ITEMS.length).padStart(2, "0");
const MARQUEE_DURATION_MS = 68000;

function PixelControlButton({
  label,
  onClick,
  children,
  className = "",
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hover, setHover] = useState(false);
  const [touch, setTouch] = useState(false);
  usePixelFill(canvasRef, hover, "#e0492a", { cell: 8, speed: 0.55, fast: touch });

  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`testi-ctrl-btn ${hover ? "is-hover" : ""} ${className}`}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          setTouch(false);
          setHover(true);
        }
      }}
      onPointerLeave={() => setHover(false)}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") {
          setTouch(true);
          setHover(true);
        }
      }}
      onPointerUp={(e) => {
        if (e.pointerType !== "mouse") setHover(false);
      }}
      onPointerCancel={() => setHover(false)}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="testi-ctrl-canvas" />
      <span className="testi-ctrl-inner">{children}</span>
    </button>
  );
}

function SpeakerCard({
  item,
  duplicate = false,
}: {
  item: (typeof ITEMS)[number];
  duplicate?: boolean;
}) {
  return (
    <article
      className="testi-card"
      style={{ "--card-accent": item.accent } as CSSProperties}
      aria-hidden={duplicate || undefined}
    >
      <div className="testi-card-top">
        <div className="testi-card-idx">
          <span className="testi-accent" style={{ background: item.accent }} />
          <span>
            {item.num} / {TOTAL}
          </span>
        </div>
        <span className="testi-card-tag">KEYNOTE</span>
      </div>
      <div className="testi-photo">
        <Image
          src={item.photo}
          alt={duplicate ? "" : item.alt}
          fill
          loading="eager"
          sizes="(max-width: 640px) 80vw, 350px"
          style={{ objectPosition: "center 20%" }}
        />
        <span className="testi-photo-corner" style={{ background: item.accent }} aria-hidden="true" />
      </div>
      <p className="testi-quote">{item.quote}</p>
      <div className="testi-meta">
        <p className="testi-name">{item.name}</p>
        <p className="testi-role">{item.role}</p>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const [paused, setPaused] = useState(false);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const stepMarquee = (dir: -1 | 1) => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    const anim = track?.getAnimations?.()[0];
    if (anim) {
      const stepMs = MARQUEE_DURATION_MS / ITEMS.length;
      const cur = typeof anim.currentTime === "number" ? anim.currentTime : 0;
      anim.currentTime = (((cur + dir * stepMs) % MARQUEE_DURATION_MS) + MARQUEE_DURATION_MS) % MARQUEE_DURATION_MS;
      return;
    }
    if (viewport) {
      viewport.scrollBy({ left: dir * 340, behavior: "smooth" });
    }
  };

  return (
    <section className="testi" id="testimonials">
      <header className="testi-head">
        <div className="testi-head-main">
          <WordsAppear text={TESTIMONIALS_TITLE} className="section-title" />
          <p className="testi-kicker">{TESTIMONIALS_META.kicker}</p>
        </div>
        <div className="testi-controls">
          <div className="testi-status" aria-live="polite">
            <span className={`testi-status-dot ${paused ? "is-paused" : ""}`} aria-hidden="true" />
            <span>{paused ? "PAUSED" : `${TOTAL} SPEAKERS`}</span>
          </div>
          <PixelControlButton label="Previous speaker" onClick={() => stepMarquee(-1)} className="testi-ctrl-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" />
            </svg>
          </PixelControlButton>
          <PixelControlButton
            label={paused ? "Play speaker marquee" : "Pause speaker marquee"}
            onClick={() => setPaused((p) => !p)}
            className="testi-ctrl-toggle"
          >
            {paused ? (
              <>
                <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor" aria-hidden="true">
                  <path d="M1 1l8 5-8 5V1z" />
                </svg>
                <span>PLAY</span>
              </>
            ) : (
              <>
                <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor" aria-hidden="true">
                  <rect x="1" y="1" width="3" height="10" />
                  <rect x="6" y="1" width="3" height="10" />
                </svg>
                <span>PAUSE</span>
              </>
            )}
          </PixelControlButton>
          <PixelControlButton label="Next speaker" onClick={() => stepMarquee(1)} className="testi-ctrl-arrow">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" />
            </svg>
          </PixelControlButton>
        </div>
      </header>

      <div ref={viewportRef} className={`testi-viewport ${paused ? "is-paused" : ""}`}>
        <div className="testi-fade testi-fade-left" aria-hidden="true" />
        <div className="testi-fade testi-fade-right" aria-hidden="true" />
        <div ref={trackRef} className="testi-track">
          <div className="testi-group">
            {ITEMS.map((item) => (
              <SpeakerCard key={item.name} item={item} />
            ))}
          </div>
          <div className="testi-group testi-group-dup" aria-hidden="true">
            {ITEMS.map((item) => (
              <SpeakerCard key={`${item.name}-dup`} item={item} duplicate />
            ))}
          </div>
        </div>
      </div>

      <footer className="testi-foot">
        <div className="testi-foot-left">
          <span className="testi-blocks" aria-hidden="true">
            {ACCENTS.map((c) => (
              <span key={c} style={{ background: c }} />
            ))}
          </span>
          <span>{TESTIMONIALS_META.archiveTag}</span>
        </div>
        <span className="testi-foot-hint">HOVER CARD TO PAUSE · USE ARROWS TO STEP</span>
      </footer>
    </section>
  );
}
