"use client";

import { useEffect, useRef, useState } from "react";
import PixelAutomata from "@/components/panels/PixelAutomata";
import PartnerCarousel from "@/components/panels/PartnerCarousel";
import DebugTerminal from "@/components/panels/DebugTerminal";
import { attachTextMorph, cubicBezier } from "@/lib/textMorph";
import { clamp, prefersReducedMotion } from "@/lib/motion";
import { PARTNERS, STATEMENT } from "@/content/site";


function TrustBy({ phase2, partnerProgress, morphProgress }: { phase2: boolean; partnerProgress: number; morphProgress: React.RefObject<number> }) {
  const textRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = textRef.current;
    if (!el || prefersReducedMotion()) return;
    return attachTextMorph(el, {
      px: 3,
      ms: 2600,
      delay: 0,
      ease: cubicBezier(0.65, 0, 0.35, 1),
      stagger: 1.25,
      scatter: 1.5,
      flashShare: 0.4,
      flashes: ["#f5c518", "#3b5bd9"],
      scrollProgress: morphProgress,
    });
  }, [morphProgress]);
  return (
    <section aria-label={PARTNERS.label} className={`trust ${phase2 ? "is-p2" : "is-p1"}`}>
      <div className="trust-wrap">
        <div className="trust-left">
          <DebugTerminal />
        </div>
        <div className="trust-right">
          <div className="trust-content">
            <div ref={textRef} className="trust-text">
              <p>
                {STATEMENT.about} <strong>{STATEMENT.aboutStrong}</strong>
              </p>
            </div>
          </div>
          <div className="trust-logos">
            <PartnerCarousel scrollProgress={partnerProgress} />
          </div>
        </div>
      </div>
      <div className="trust-borders" aria-hidden="true">
        <div className="trust-borders-inner">
          <div className="trust-col" />
          <div className="trust-col" />
          <div className="trust-col" />
        </div>
      </div>
    </section>
  );
}

/* Sticky "One Agent, / Infinite Leverage." stage, driven by scroll trigger blocks. */
export default function About() {
  const rootRef = useRef<HTMLElement>(null);
  const t1 = useRef<HTMLParagraphElement>(null);
  const t2 = useRef<HTMLParagraphElement>(null);
  const trust = useRef<HTMLDivElement>(null);
  const morphProgress = useRef(0);
  const [phase2, setPhase2] = useState(false);
  const [partnerProgress, setPartnerProgress] = useState(0);

  useEffect(() => {
    const band = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
    const set = (el: HTMLElement | null, opacity: number, scale: number, visible: boolean) => {
      if (!el) return;
      el.style.display = visible ? "" : "none";
      if (!visible) return;
      el.style.opacity = String(opacity);
      el.style.transform = `translate(-50%, -50%) scale(${scale})`;
    };
    let raf = 0;
    const update = () => {
      raf = 0;
      const root = rootRef.current;
      if (!root) return;
      const r = root.getBoundingClientRect();
      const total = Math.max(1, r.height - window.innerHeight);
      const p = clamp(-r.top / total);

      // 0.00..0.14: t1 fades out
      const a = band(p, 0, 0.14);
      set(t1.current, 1 - a, 1 - 0.2 * a, p < 0.14);

      // 0.14..0.28: t2 fades in, 0.28..0.42: t2 fades out
      const t2In = band(p, 0.14, 0.28);
      const t2Out = band(p, 0.28, 0.42);
      const t2Vis = p >= 0.14 && p < 0.42;
      if (p < 0.28) set(t2.current, t2In, 1.2 - 0.2 * t2In, t2Vis);
      else set(t2.current, 1 - t2Out, 1 - 0.2 * t2Out, t2Vis);

      // 0.42..0.56: trust fades in (and fades out cleanly in reverse)
      const tb = band(p, 0.42, 0.56);
      if (trust.current) {
        trust.current.style.display = p >= 0.42 ? "" : "none";
        trust.current.style.opacity = String(tb);
        trust.current.style.transform = `scale(${1.2 - 0.2 * tb})`;
        trust.current.style.pointerEvents = tb > 0.5 ? "auto" : "none";
      }

      // 0.56..0.76: textMorph scrubs 0..1 forward and 1..0 in reverse
      setPhase2(p >= 0.56);
      morphProgress.current = band(p, 0.56, 0.76);

      // 0.76..1.00: PartnerCarousel scrubs 4 horizontal steps
      setPartnerProgress(band(p, 0.76, 1));
    };
    const onScroll = () => {
      raf ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={rootRef} className="statement" id="about">
      <div className="statement-stage">
        <div className="statement-automata">
          <PixelAutomata />
        </div>
        <p ref={t1} className="statement-text">
          <span style={{ color: "#f2f2f0" }}>{STATEMENT.one}</span>
          <span style={{ color: "#5b81ff" }}>{STATEMENT.word}</span>
        </p>
        <p ref={t2} className="statement-text" style={{ opacity: 0 }}>
          <span style={{ color: "#ed5637" }}>{STATEMENT.infinite}</span> <span style={{ color: "#f2f2f0" }}>{STATEMENT.last}</span>.
        </p>
        <div ref={trust} className="statement-trust" style={{ opacity: 0 }}>
          <TrustBy phase2={phase2} partnerProgress={partnerProgress} morphProgress={morphProgress} />
        </div>
      </div>
      <div className="statement-triggers" aria-hidden="true" style={{ height: "420svh" }} />
    </section>
  );
}
