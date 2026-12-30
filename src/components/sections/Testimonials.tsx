"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useMarquee } from "@/hooks/useMarquee";
import Portrait from "@/components/ui/Portrait";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { WordsAppear } from "@/components/effects/Reveal";
import { usePixelFill } from "@/hooks/usePixelFill";
import { TESTIMONIALS, TESTIMONIALS_META, TESTIMONIALS_TITLE } from "@/content/site";

const ACCENTS = ["#3b5bd9", "#f5c518", "#e0492a", "#d8ff00"];
const ITEMS = TESTIMONIALS.map((t, i) => ({
  ...t,
  accent: ACCENTS[i % ACCENTS.length],
}));
const TOTAL = String(ITEMS.length).padStart(2, "0");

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

function move(row: HTMLDivElement | null, direction: number) {
  if (!row || row.children.length < 2) return;
  const step = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
  const end = row.scrollWidth - row.clientWidth;
  if (row.children.length === ITEMS.length) {
    const next = row.scrollLeft + direction * step;
    row.scrollLeft = row.scrollLeft >= end - 2 && direction > 0 ? 0 :
      row.scrollLeft < 2 && direction < 0 ? end : next;
    return;
  }
  const period = step * ITEMS.length;
  if (direction < 0 && row.scrollLeft < step) row.scrollLeft += period;
  if (direction > 0 && row.scrollLeft + step > end) row.scrollLeft -= period;
  row.scrollBy({ left: direction * step, behavior: "smooth" });
}

export default function Testimonials() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const scrollTarget = useRef({ offset: 0, autoplay: false });
  const viewportRef = useMarquee(46, paused || reduced, scrollTarget);

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const row = viewportRef.current;
    if (!section || !row || reduced) return;
    const pin = row.parentElement!;
    let top = 0;
    let travel = 0;
    let step = 0;
    const target = scrollTarget.current;
    const update = () => {
      const distance = top - section.getBoundingClientRect().top;
      const progress = travel ? Math.max(0, Math.min(1, distance / travel)) : 1;
      // Move from the first to the fourth speaker without snapping at card edges.
      target.offset = travel ? progress * 3 * step : 0;
      target.autoplay = progress >= 1;
    };
    const measure = () => {
      const height = pin.offsetHeight;
      top = Math.max(0, (window.innerHeight - height) / 2);
      travel = height <= window.innerHeight ? Math.round(window.innerHeight * 1.44) : 0;
      step = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
      section.style.setProperty("--travel", travel + "px");
      pin.style.top = top + "px";
      update();
    };
    const resize = new ResizeObserver(measure);
    resize.observe(pin);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    measure();
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      section.style.removeProperty("--travel");
      pin.style.removeProperty("top");
      target.offset = 0;
      target.autoplay = false;
    };
  }, [viewportRef, reduced]);

  return (
    <section ref={sectionRef} className="testi" id="testimonials">
      <div className="testi-pin">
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
            <PixelControlButton label="Previous speaker" onClick={() => move(viewportRef.current, -1)} className="testi-ctrl-arrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" />
              </svg>
            </PixelControlButton>
            {!reduced && <PixelControlButton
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
            </PixelControlButton>}
            <PixelControlButton label="Next speaker" onClick={() => move(viewportRef.current, 1)} className="testi-ctrl-arrow">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" />
              </svg>
            </PixelControlButton>
          </div>
        </header>

        <div ref={viewportRef} className="testi-viewport">
          {(reduced ? ITEMS : [...ITEMS, ...ITEMS]).map((item, index) => (
            <button
              key={index}
              tabIndex={index >= ITEMS.length ? -1 : 0}
              aria-hidden={index >= ITEMS.length || undefined}
              type="button"
              className="testi-card"
              style={{ "--card-accent": item.accent } as CSSProperties}
              aria-pressed={selected === item.name}
              aria-label={`Show full color portrait of ${item.name}, ${item.role}`}
              onClick={() => setSelected(selected === item.name ? null : item.name)}
            >
              <Portrait photo={item.photo} alt={item.alt} />
              <span className="testi-meta">
                <span className="testi-name">{item.name}</span>
                <span className="testi-role">{item.role.replace(" · Past Speaker", "")}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
