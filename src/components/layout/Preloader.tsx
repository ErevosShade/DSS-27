"use client";

import { useEffect, useRef } from "react";
import { Pixel } from "@/components/icons/Pixel";
import { drawPacking, duration } from "@/components/hero/packing";

const seen = "dss27:packed";
const replay = "dss27:replay";

export function ReplayIntro() {
  return <button type="button" onClick={() => window.dispatchEvent(new Event(replay))}>Replay intro <Pixel name="play" size={13} /></button>;
}

export default function Preloader() {
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const status = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const modal = dialog.current;
    const stage = canvas.current;
    const bar = progress.current;
    const text = status.current;
    if (!modal || !stage || !bar || !text) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let timeout = 0;
    let run = 0;
    let assets: HTMLImageElement[] | undefined;
    const stop = () => {
      run++;
      window.clearTimeout(timeout);
      cancelAnimationFrame(frame);
      if (modal.open) modal.close();
    };
    const resize = () => {
      const scale = Math.min(1, 1440 / Math.max(window.innerWidth, window.innerHeight));
      stage.width = Math.round(window.innerWidth * scale);
      stage.height = Math.round(window.innerHeight * scale);
    };
    const play = async () => {
      if (modal.open) return;
      const id = ++run;
      modal.dataset.scene = "start";
      text.textContent = "Packing for DSS ’27";
      bar.style.transform = "scaleX(0)";
      resize();
      modal.showModal();
      // An unavailable asset must never hold up navigation.
      timeout = window.setTimeout(stop, 2400);
      assets ??= ["room", "boy", "girl"].map((name) => {
        const image = new Image();
        image.src = `/pixel/${name}.webp`;
        return image;
      });
      try { await Promise.all(assets.map((image) => image.decode())); }
      catch { if (run === id) stop(); return; }
      if (id !== run || !modal.open) return;
      window.clearTimeout(timeout);
      const start = performance.now();
      let last = -100;
      const draw = (now: number) => {
        if (id !== run || !modal.open || !assets) return;
        const elapsed = now - start;
        if (elapsed >= duration) { stop(); return; }
        frame = requestAnimationFrame(draw);
        if (elapsed - last < 1000 / 30) return;
        last = elapsed;
        drawPacking(stage, assets, elapsed);
        bar.style.transform = `scaleX(${Math.min(1, elapsed / (duration - 550))})`;
        const scene = elapsed < 200 ? "start" : elapsed < 1340 ? "pack" : elapsed < 1510 ? "zip" :
          elapsed < 2500 ? "ready" : elapsed < duration - 560 ? "walk" : "exit";
        if (modal.dataset.scene !== scene) {
          modal.dataset.scene = scene;
          if (scene === "ready") text.textContent = "Passes ready";
          if (scene === "walk") text.textContent = "Off to the summit";
        }
      };
      draw(start);
    };
    const auto = requestAnimationFrame(() => {
      if (window.location.pathname !== "/" || window.location.hash || window.scrollY > 0 || reduced.matches) return;
      try {
        if (sessionStorage.getItem(seen)) return;
        sessionStorage.setItem(seen, "1");
      } catch { /* The intro can still be skipped when storage is unavailable. */ }
      void play();
    });
    window.addEventListener(replay, play);
    window.addEventListener("resize", resize);
    window.addEventListener("pagehide", stop);
    window.addEventListener("hashchange", stop);
    reduced.addEventListener("change", stop);
    modal.addEventListener("cancel", stop);
    modal.addEventListener("close", stop);
    return () => {
      cancelAnimationFrame(auto);
      stop();
      window.removeEventListener(replay, play);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pagehide", stop);
      window.removeEventListener("hashchange", stop);
      reduced.removeEventListener("change", stop);
      modal.removeEventListener("cancel", stop);
      modal.removeEventListener("close", stop);
    };
  }, []);

  return (
    <dialog ref={dialog} className="intro-film" aria-label="Two students pack their bags for Data Science Summit 2027">
      <canvas ref={canvas} aria-hidden="true" />
      <div className="intro-hud">
        <span className="display">DSS<span>&apos;27</span></span>
        <button type="button" onClick={() => dialog.current?.close()}>Skip intro <Pixel name="right" size={17} /></button>
      </div>
      <span className="speech one micro" aria-hidden="true">Got your pass?</span>
      <span className="speech two micro" aria-hidden="true">Yep. Let’s go!</span>
      <div className="packing-progress">
        <span ref={status} className="micro">Packing for DSS ’27</span>
        <div><span ref={progress} /></div>
      </div>
    </dialog>
  );
}
