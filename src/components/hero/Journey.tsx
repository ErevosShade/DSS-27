"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ease, range, useScene } from "@/hooks/useScene";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import HeroReveal from "./HeroReveal";
import { terrain } from "./terrain";

export default function Journey({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<ReturnType<typeof terrain>>(undefined);
  const progress = useRef(0);
  const [fieldMode, setFieldMode] = useState<"pending" | "live" | "still">("pending");
  const reduced = useReducedMotion();
  const ready = fieldMode === "live" && !reduced;

  useScene(track, (t, el) => {
    progress.current = t;
    renderer.current?.moveTo(t);
    const set = (key: string, value: number) => el.style.setProperty(key, value.toFixed(4));
    set("--launch", ease(range(t, .035, .207)));
    set("--phase", ease(range(t, .125, .245)));
    set("--departure", ease(range(t, .495, .635)));
    set("--landing", ease(range(t, .545, .78)));
    set("--arrival", ease(range(t, .592, .83)));
    el.dataset.chapter = t < .19 ? "summit" : t < .592 ? "pixel" : "campus";
  });

  useEffect(() => {
    if (reduced) return;
    const field = canvas.current;
    if (!field) return;
    let cancelled = false;
    const setup = async () => {
      await document.fonts.load('111px "Mesra Pixel"');
      if (cancelled) return;
      const cloud = terrain(field);
      if (!cloud) { setFieldMode("still"); return; }
      renderer.current = cloud;
      cloud.moveTo(progress.current);
      setFieldMode("live");
    };
    const lost = () => setFieldMode("still");
    field.addEventListener("webglcontextlost", lost);
    // Keep the static scene and the accessible text if WebGL is unavailable.
    setup().catch(lost);
    return () => {
      cancelled = true;
      field.removeEventListener("webglcontextlost", lost);
      renderer.current?.destroy();
      renderer.current = undefined;
    };
  }, [reduced]);

  return (
    <div className={`journey${ready ? " is-live" : ""}`} data-field={reduced ? "still" : fieldMode} ref={track}>
      <div className="journey-stage">
        <HeroReveal onPause={(value) => renderer.current?.pause(value)} live={ready} />
        <div className="theme">
          <span className="eyebrow">2027 theme &nbsp; / &nbsp; Pixel</span>
          <span className="theme-logo display" aria-hidden="true">DSS&apos;27</span>
          <p>Every pixel is a data point.<br />Every data point tells a story.</p>
        </div>
        {children}
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      <div className="about-stop" id="about" aria-hidden="true" />
    </div>
  );
}
