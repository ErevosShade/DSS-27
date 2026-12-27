"use client";

import { useEffect, useRef, type RefObject } from "react";

export const range = (t: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (t - from) / (to - from)));

export function ease(x: number) {
  return x * x * (3 - 2 * x);
}

/** A sticky scene is driven entirely by the native scroll position. */
export function useScene(
  ref: RefObject<HTMLElement | null>,
  draw: (progress: number, element: HTMLElement) => void
) {
  const render = useRef(draw);
  useEffect(() => { render.current = draw; });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stage = el.firstElementChild as HTMLElement;
    let frame = 0;
    let visible = true;
    let last = -1;
    const update = () => {
      frame = 0;
      const distance = el.offsetHeight - stage.offsetHeight;
      const progress = distance > 1 ? range(-el.getBoundingClientRect().top, 0, distance) : 0;
      if (progress !== last) render.current(progress, el);
      last = progress;
    };
    const queue = () => {
      if (visible && !frame) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(() => { last = -1; queue(); });
    resize.observe(el);
    resize.observe(stage);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) queue();
      else update();
    }, { rootMargin: "100px" });
    observer.observe(el);
    window.addEventListener("scroll", queue, { passive: true });
    update();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", queue);
    };
  }, [ref]);
}
