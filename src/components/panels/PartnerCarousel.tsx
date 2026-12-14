"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { usePixelFill } from "@/hooks/usePixelFill";
import { PARTNERS } from "@/content/site";

/* "Partners" strip with pixel-hover arrow buttons, drag/swipe, DSS'27 slots, and previous sponsors. */
type Mode = "slots" | "previous";

const C = {
  label: PARTNERS.label,
  caption: PARTNERS.caption,
  previousLabel: PARTNERS.previousLabel,
  perView: 4,
  minCellWidth: 165,
  rowHeight: 112,
  bg: "#0c0c0c",
  border: "#33332a",
  divider: "#77776f",
  text: "#aeaea8",
  logo: "#aeaea8",
  hoverFill: "#e0492a",
  hoverIcon: "#fff",
};
const MONO = `"Chivo Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
const LINE = `1px solid ${C.border}`;

function Arrow({ dir, color }: { dir: "left" | "right"; color: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} stroke={color} style={{ transition: "stroke 0.3s ease" }} strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

function NavButton({ dir, onClick, enabled, style }: { dir: "left" | "right"; onClick: () => void; enabled: boolean; style: CSSProperties }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hover, setHover] = useState(false);
  const [touch, setTouch] = useState(false);
  usePixelFill(canvasRef, hover && enabled, C.hoverFill, { cell: 8, speed: 0.5, fast: touch });
  return (
    <button
      type="button"
      aria-label={dir === "left" ? "Previous" : "Next"}
      onClick={onClick}
      style={{ ...style, position: "relative", overflow: "hidden" }}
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
      {enabled && <canvas ref={canvasRef} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", imageRendering: "pixelated" }} />}
      <span style={{ position: "relative", display: "flex" }}>
        <Arrow dir={dir} color={enabled && hover ? C.hoverIcon : C.text} />
      </span>
    </button>
  );
}

export default function PartnerCarousel({ frameRight = true }: { frameRight?: boolean }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [mode, setMode] = useState<Mode>("slots");
  const activeList = mode === "slots" ? PARTNERS.slots : PARTNERS.previous;
  const count = activeList.length;
  const per = width > 0 ? Math.max(1, Math.min(C.perView, count, Math.floor(width / Math.max(60, C.minCellWidth)))) : Math.min(C.perView, count);
  const loops = count > per;
  const cell = width > 0 ? (width + 1) / per : 0;
  const items = loops ? [...activeList, ...activeList, ...activeList, ...activeList] : activeList;
  const home = loops ? count : 0;
  const [index, setIndex] = useState(home);
  const [animate, setAnimate] = useState(false);

  // Jump back to the home slot without animating when tab or layout changes.
  const resetKey = `${mode}|${count}|${per}|${loops}|${home}`;
  const [lastReset, setLastReset] = useState(resetKey);
  if (lastReset !== resetKey) {
    setLastReset(resetKey);
    setAnimate(false);
    setIndex(home);
  }

  const indexRef = useRef(index);
  const drag = useRef({ active: false, startX: 0, startY: 0, dx: 0 });
  const [dragX, setDragX] = useState(0);
  const cellRef = useRef(cell);
  const loopsRef = useRef(loops);
  useLayoutEffect(() => {
    indexRef.current = index;
    cellRef.current = cell;
    loopsRef.current = loops;
  });

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const move = (n: number) => {
    if (!loops || n === 0) return;
    setAnimate(true);
    setIndex((i) => i + n);
  };
  const wrap = () => {
    if (!loops) return;
    const i = indexRef.current;
    if (i >= 2 * count) {
      setAnimate(false);
      setIndex(i - count);
    } else if (i < count) {
      setAnimate(false);
      setIndex(i + count);
    }
  };

  useEffect(() => {
    if (!animate) {
      const r = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
      return () => cancelAnimationFrame(r);
    }
  }, [animate, index]);

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const begin = (x: number, y: number) => {
      if (!loopsRef.current || cellRef.current <= 0) return;
      drag.current = { active: true, startX: x, startY: y, dx: 0 };
      setAnimate(false);
    };
    const update = (x: number) => {
      if (!drag.current.active) return;
      drag.current.dx = x - drag.current.startX;
      setDragX(drag.current.dx);
    };
    const end = () => {
      if (!drag.current.active) return;
      const c = cellRef.current;
      const steps = c > 0 ? Math.round(drag.current.dx / c) : 0;
      drag.current.active = false;
      drag.current.dx = 0;
      setDragX(0);
      if (steps !== 0) {
        setAnimate(true);
        setIndex((i) => i - steps);
      }
    };
    const pd = (e: PointerEvent) => {
      if (!e.pointerType || e.pointerType === "mouse") begin(e.clientX, e.clientY);
    };
    const pm = (e: PointerEvent) => {
      if (drag.current.active && (!e.pointerType || e.pointerType === "mouse")) update(e.clientX);
    };
    const pu = () => end();
    const ts = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) begin(t.clientX, t.clientY);
    };
    const tm = (e: TouchEvent) => {
      if (!drag.current.active) return;
      const t = e.touches[0];
      if (!t) return;
      const dx = t.clientX - drag.current.startX;
      const dy = t.clientY - drag.current.startY;
      if (Math.abs(dx) > Math.abs(dy)) {
        if (e.cancelable) e.preventDefault();
        update(t.clientX);
      }
    };
    el.addEventListener("pointerdown", pd);
    window.addEventListener("pointermove", pm);
    window.addEventListener("pointerup", pu);
    el.addEventListener("touchstart", ts, { passive: true });
    el.addEventListener("touchmove", tm, { passive: false });
    el.addEventListener("touchend", pu);
    el.addEventListener("touchcancel", pu);
    return () => {
      el.removeEventListener("pointerdown", pd);
      window.removeEventListener("pointermove", pm);
      window.removeEventListener("pointerup", pu);
      el.removeEventListener("touchstart", ts);
      el.removeEventListener("touchmove", tm);
      el.removeEventListener("touchend", pu);
      el.removeEventListener("touchcancel", pu);
    };
  }, []);

  const offset = cell > 0 ? index * cell - dragX : 0;
  const basis = cell > 0 ? `${cell}px` : `${100 / per}%`;
  const btn: CSSProperties = {
    width: 48,
    alignSelf: "stretch",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "transparent",
    border: "none",
    borderLeft: LINE,
    cursor: loops ? "pointer" : "default",
    opacity: loops ? 1 : 0.35,
    padding: 0,
    color: C.text,
  };

  return (
    <div style={{ position: "relative", width: "100%", background: C.bg, borderTop: LINE, borderRight: frameRight ? LINE : "none", boxSizing: "border-box", overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "stretch", justifyContent: "space-between", borderBottom: LINE, minHeight: 44 }}>
        <div style={{ display: "flex", alignItems: "center", padding: "0 20px", fontFamily: MONO, fontSize: 12, letterSpacing: "0.18em", lineHeight: "1em", textTransform: "uppercase", color: C.text }}>
          {C.label}
        </div>
        <div style={{ display: "flex", alignItems: "stretch" }}>
          <div className="partner-tabs" role="tablist" aria-label="Sponsor views">
            <button
              type="button"
              role="tab"
              aria-selected={mode === "slots"}
              className={`partner-tab ${mode === "slots" ? "is-active" : ""}`}
              onClick={() => setMode("slots")}
            >
              <span style={{ width: 5, height: 5, background: mode === "slots" ? "#e0492a" : C.divider, flex: "none" }} />
              <span>DSS &apos;27</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "previous"}
              className={`partner-tab ${mode === "previous" ? "is-active" : ""}`}
              onClick={() => setMode("previous")}
            >
              <span style={{ width: 5, height: 5, background: mode === "previous" ? "#d8ff00" : C.divider, flex: "none" }} />
              <span>PREVIOUS ({PARTNERS.previous.length})</span>
            </button>
          </div>
          <NavButton dir="left" onClick={() => move(-per)} enabled={loops} style={btn} />
          <NavButton dir="right" onClick={() => move(per)} enabled={loops} style={btn} />
        </div>
      </div>
      <div ref={viewport} style={{ position: "relative", width: "100%", overflow: "hidden", touchAction: "pan-y", cursor: loops ? "grab" : "default" }}>
        <div
          onTransitionEnd={wrap}
          style={{
            display: "flex",
            transform: `translateX(-${offset}px)`,
            transition: animate ? "transform 600ms cubic-bezier(0.4, 0, 0.2, 1)" : "none",
            willChange: "transform",
          }}
        >
          {items.map((slot, i) => (
            <div key={`${mode}-${i}`} style={{ flex: `0 0 ${basis}`, display: "flex" }}>
              <div
                style={{
                  flex: "1 1 auto",
                  minWidth: 0,
                  height: C.rowHeight,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  padding: "0 14px",
                  boxSizing: "border-box",
                  userSelect: "none",
                  pointerEvents: "none",
                  textAlign: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 6, height: 6, background: slot.dot, flex: "none" }} />
                  <span style={{ fontFamily: MONO, fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", color: C.divider, whiteSpace: "nowrap" }}>
                    {slot.tier}
                  </span>
                </div>
                <span style={{ fontFamily: MONO, fontSize: 12, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase", color: mode === "previous" ? "#f2f2f0" : C.text, whiteSpace: "nowrap" }}>
                  {slot.status}
                </span>
              </div>
              <div style={{ flex: "0 0 1px", alignSelf: "stretch", boxSizing: "border-box", borderLeft: `1px dashed ${C.divider}`, pointerEvents: "none" }} />
            </div>
          ))}
        </div>
      </div>
      <div className="partner-prev-bar">
        <button
          type="button"
          className="partner-prev-tag"
          onClick={() => setMode((m) => (m === "previous" ? "slots" : "previous"))}
          title="Toggle full previous sponsors view"
        >
          <span style={{ width: 5, height: 5, background: "#f5c518", flex: "none" }} />
          <span>{C.previousLabel}</span>
        </button>
        <div className="partner-prev-marquee">
          <div className="partner-prev-track">
            <div className="partner-prev-group">
              {PARTNERS.previous.map((s) => (
                <button
                  type="button"
                  key={s.status}
                  className="partner-prev-item"
                  onClick={() => setMode("previous")}
                >
                  <span style={{ width: 5, height: 5, background: s.dot, flex: "none" }} />
                  <span>{s.status}</span>
                </button>
              ))}
            </div>
            <div className="partner-prev-group partner-prev-dup" aria-hidden="true">
              {PARTNERS.previous.map((s) => (
                <span key={`${s.status}-dup`} className="partner-prev-item">
                  <span style={{ width: 5, height: 5, background: s.dot, flex: "none" }} />
                  <span>{s.status}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div style={{ borderTop: LINE, padding: "11px 20px", fontFamily: MONO, fontSize: 10.5, fontWeight: 400, letterSpacing: "0.1em", lineHeight: "1.4em", textTransform: "uppercase", color: C.logo }}>
        {C.caption}
      </div>
    </div>
  );
}
