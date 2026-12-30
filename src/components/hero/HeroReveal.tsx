"use client";

import { useEffect, useRef, useState } from "react";
import HeroNotebook, { notebookColors } from "@/components/hero/HeroNotebook";
import PixelHover from "@/components/effects/PixelHover";
import { clamp, easeInOutCubic, easeOutCubic, pad3, prefersReducedMotion, whenPreloaderDone } from "@/lib/motion";
import { HERO, REVEAL } from "@/content/site";

/* Scroll budget, in screens: the zoom, then a hold on the full notebook. */
const ZOOM = 1;
/* Mask size, as a % of the stage width, at the start and end of the zoom. */
const START_SCALE = 90;
const END_SCALE = 6000;
const FONT = '"Pixelify Sans", sans-serif';
const FONT_WEIGHT = 700;
/* Padding around the auto-fitted word, as a fraction of each side. */
const TEXT_PAD = 0.06;

type Mask = { url: string; focusX: number; focusY: number };

/**
 * Turns the word into a stage-sized SVG mask and finds a point well inside one
 * of its strokes. The word is drawn on a canvas, then traced into rectangles,
 * so the mask stays sharp at any zoom (a bitmap mask blurs when scaled 60x).
 * The zoom is centred on the chosen point, so the letters open onto the field
 * rather than onto a gap.
 */
async function buildMask(width: number, height: number, word: string): Promise<Mask | null> {
  try {
    await document.fonts?.load(`${FONT_WEIGHT} 200px ${FONT}`, word);
  } catch {
    /* fall back to whatever font is available */
  }
  const probe = document.createElement("canvas").getContext("2d");
  if (!probe) return null;
  probe.font = `${FONT_WEIGHT} 200px ${FONT}`;
  const m = probe.measureText(word);
  const textW = Math.max(1, m.width);
  const textH = Math.max(1, m.actualBoundingBoxAscent + m.actualBoundingBoxDescent);
  const size = 200 * Math.min((width * (1 - TEXT_PAD * 2)) / textW, (height * 0.32) / textH);

  // Trace at ~260px of text height: fine enough for the glyph pixels, cheap to read back.
  const k = Math.min(2, Math.max(0.5, 260 / ((textH * size) / 200)));
  const cw = Math.max(1, Math.round(width * k));
  const ch = Math.max(1, Math.round(height * k));
  const c = document.createElement("canvas");
  c.width = cw;
  c.height = ch;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.scale(k, k);
  ctx.font = `${FONT_WEIGHT} ${size}px ${FONT}`;
  const fm = ctx.measureText(word);
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(word, width / 2, height * (width < 680 ? 0.4 : 0.44) + (fm.actualBoundingBoxAscent - fm.actualBoundingBoxDescent) / 2);

  const data = ctx.getImageData(0, 0, cw, ch).data;
  const solid = (x: number, y: number) => x >= 0 && y >= 0 && x < cw && y < ch && data[(y * cw + x) * 4 + 3] > 128;

  // Row runs, merged downwards while they keep the same span.
  const rects: [number, number, number, number][] = [];
  let open = new Map<string, number>(); // "x0,x1" -> index in rects
  for (let y = 0; y < ch; y++) {
    const next = new Map<string, number>();
    for (let x = 0; x < cw; ) {
      if (!solid(x, y)) {
        x++;
        continue;
      }
      const x0 = x;
      while (x < cw && solid(x, y)) x++;
      const key = `${x0},${x}`;
      const i = open.get(key);
      if (i !== undefined) {
        rects[i][3]++;
        next.set(key, i);
      } else {
        next.set(key, rects.push([x0, y, x - x0, 1]) - 1);
      }
    }
    open = next;
  }
  const f = (v: number) => +(v / k).toFixed(2);
  const d = rects.map(([x, y, w, h]) => `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${-f(w)}z`).join("");
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
    `<path fill="#fff" shape-rendering="crispEdges" d="${d}"/></svg>`;
  const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  const step = Math.max(2, Math.round(Math.min(cw, ch) / 180));
  const reach = Math.round(Math.min(cw, ch) * 0.25);
  let best = { x: cw / 2, y: ch / 2, score: -Infinity };
  for (let y = 0; y < ch; y += step) {
    for (let x = 0; x < cw; x += step) {
      if (!solid(x, y)) continue;
      let thick = reach;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        let d = step;
        while (d < thick && solid(x + dx * d, y + dy * d)) d += step;
        thick = Math.min(thick, d);
      }
      const off = Math.hypot(x - cw / 2, y - ch * 0.42);
      const score = thick - off * 0.6;
      if (score > best.score) best = { x, y, score };
    }
  }

  return { url, focusX: best.x / cw, focusY: best.y / ch };
}

const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/*
 * First screen. The summit's name is a window onto the live data notebook;
 * scrolling zooms through the letters until the notebook fills the screen,
 * and the notebook dims from light "paper" to the site's dark panel as it does.
 */
export default function HeroReveal() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const uiRef = useRef<HTMLDivElement>(null);
  const darkUiRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const mixRef = useRef(0);
  const progressRef = useRef(0);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const media = mediaRef.current;
    const ui = uiRef.current;
    if (!root || !stage || !media || !ui) return;

    const reduced = prefersReducedMotion();
    let mask: Mask | null = null;
    let maskOn = false;
    let intro = 0; // 0..1 entrance after the preloader
    let introT0 = -1;
    let preloaderDone = false;
    let raf = 0;
    let build = 0;
    let alive = true;
    let frameOffset = 20; // page frame above the stage; follows --frame in reveal.css
    const readFrame = () => {
      frameOffset = parseFloat(getComputedStyle(root).getPropertyValue("--frame")) || 20;
    };
    readFrame();

    const setMask = (on: boolean) => {
      if (on === maskOn || !mask) return;
      maskOn = on;
      const img = on ? `url("${mask.url}")` : "none";
      media.style.maskImage = img;
      media.style.webkitMaskImage = img;
    };

    const frame = (now: number) => {
      raf = 0;
      if (!alive) return;

      // Entrance: fade and grow the word in once the preloader has gone.
      if (preloaderDone && mask) {
        if (introT0 < 0) introT0 = now;
        intro = reduced ? 1 : easeOutCubic(clamp((now - introT0) / 850));
      }

      // Scroll progress through the zoom, 0..1.
      const vh = window.innerHeight;
      const scrolled = frameOffset - root.getBoundingClientRect().top;
      const totalScroll = Math.max(1, root.offsetHeight - vh);
      const delay = vh * 0.55;
      progressRef.current = reduced ? 0 : clamp((scrolled - delay) / Math.max(1, totalScroll - delay));
      const p = reduced ? 0 : clamp(scrolled / (vh * ZOOM));
      const e = easeInOutCubic(p);

      if (mask) {
        const start = START_SCALE * (0.82 + 0.18 * intro);
        const s = start * Math.pow(END_SCALE / start, e);
        media.style.maskSize = media.style.webkitMaskSize = `${s}% auto`;
        setMask(p < 0.998);
      }

      // Light letters at rest; the notebook goes dark once it covers the screen.
      const mix = smoothstep(0.62, 0.95, p);
      mixRef.current = mix;
      const nb = notebookColors(mix);
      media.style.setProperty("--nb-ink", nb.ink);
      media.style.backgroundColor = nb.panel;
      media.style.opacity = String(intro);

      const uiOpacity = intro * (1 - clamp(p / 0.25));
      ui.style.opacity = String(uiOpacity);
      ui.style.visibility = uiOpacity < 0.02 ? "hidden" : "";
      ui.style.transform = `translateY(${-p * 40}px)`;
      if (darkUiRef.current) {
        const darkOpacity = smoothstep(0.7, 0.92, p);
        darkUiRef.current.style.opacity = String(darkOpacity);
        darkUiRef.current.style.visibility = darkOpacity < 0.02 ? "hidden" : "";
      }
      if (pctRef.current) pctRef.current.textContent = pad3(p * 100);

      if (preloaderDone && intro < 1) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf && alive) raf = requestAnimationFrame(frame);
    };

    const rebuild = () => {
      const id = ++build;
      readFrame();
      const r = media.getBoundingClientRect();
      // The notebook is laid out for ~700px; draw it larger on wide screens.
      setScale(Math.round(clamp(r.width / 700, 1, 2.4) * 4) / 4);
      buildMask(r.width, r.height, REVEAL.word).then((m) => {
        if (!alive || id !== build || !m) return;
        mask = m;
        maskOn = false;
        media.style.maskPosition = media.style.webkitMaskPosition = `${m.focusX * 100}% ${m.focusY * 100}%`;
        setMask(true);
        kick();
      });
    };

    let resizeRaf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(rebuild);
    });
    ro.observe(media);

    const cancelPre = whenPreloaderDone(() => {
      preloaderDone = true;
      kick();
    });
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick, { passive: true });
    kick();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeRaf);
      cancelPre();
      ro.disconnect();
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, []);

  return (
    <section ref={rootRef} className="reveal" aria-labelledby="reveal-title">
      <div className="reveal-pin">
        <div className="nav-spacer" aria-hidden="true" />
        <div ref={stageRef} className="reveal-stage">
          <div className="dots" aria-hidden="true" />
          <div ref={mediaRef} className="reveal-media" aria-hidden="true">
            <div className="reveal-notebook">
              <HeroNotebook scale={scale} mix={mixRef} progress={progressRef} />
            </div>
          </div>
          <div ref={uiRef} className="reveal-ui">
            <h1 id="reveal-title" className="summit-title">
              {HERO.headline}
            </h1>
            <p className="label-text reveal-kicker">
              <span className="hero-kicker-sq" />
              {HERO.kicker}
            </p>
            <p className="label-text reveal-date">{REVEAL.date}</p>
            <div className="reveal-foot">
              <p className="intro reveal-intro">{HERO.intro}</p>
              <div className="ctas">
                <PixelHover href={HERO.primary.href} className="cta cta-primary" fill="#f2f2f0" hoverText="#0c0c0c">
                  {HERO.primary.label}
                </PixelHover>
                <PixelHover href={HERO.secondary.href} className="cta cta-secondary" fill="#e0492a" hoverText="#fff">
                  {HERO.secondary.label}
                </PixelHover>
              </div>
            </div>
            <p className="label-text reveal-cue" aria-hidden="true">
              {REVEAL.cue} <span className="reveal-pct"><span ref={pctRef}>000</span>%</span>
            </p>
          </div>
          <div ref={darkUiRef} className="reveal-dark-ui">
            <p className="label-text reveal-kicker">
              <span className="hero-kicker-sq" />
              {HERO.kicker} · {REVEAL.date}
            </p>
            <div className="ctas">
              <PixelHover href={HERO.primary.href} className="cta cta-primary" fill="#f2f2f0" hoverText="#0c0c0c">
                {HERO.primary.label}
              </PixelHover>
              <PixelHover href={HERO.secondary.href} className="cta cta-secondary" fill="#e0492a" hoverText="#fff">
                {HERO.secondary.label}
              </PixelHover>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
