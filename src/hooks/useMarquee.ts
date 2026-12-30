"use client";

import { useEffect, useRef, type RefObject } from "react";

// Two identical sets let the native scroller wrap without a visible jump.
// Keep the fractional position because browsers can round scrollLeft to pixels.
export function useMarquee(
  speed: number,
  stopped: boolean,
  scrollTarget?: RefObject<{ offset: number; autoplay: boolean }>,
) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = ref.current;
    if (!row || stopped) return;
    let frame = 0;
    let last = 0;
    let position = row.scrollLeft;
    let written = position;
    let resumeAt = 0;
    let held = false;
    let period = 0;
    let followed = scrollTarget?.current.offset ?? 0;
    let velocity = scrollTarget ? 0 : speed;

    const measure = () => {
      const first = row.children[0];
      const copy = row.children[row.children.length / 2];
      if (first && copy) period = copy.getBoundingClientRect().left - first.getBoundingClientRect().left;
    };
    const resize = new ResizeObserver(measure);
    resize.observe(row);
    measure();

    function advance(now: number) {
      if (!row) return;
      const elapsed = Math.min(50, now - last);
      last = now;
      if (row.scrollLeft !== written) {
        // Allow arrow buttons, swipes and trackpad momentum to finish.
        written = position = row.scrollLeft;
        resumeAt = now + 900;
      }
      const target = scrollTarget?.current;
      const offset = target?.offset ?? 0;
      const focused = row.querySelector(":focus-visible");
      // Keep one fractional position for scrolling and autoplay. Exponential
      // damping gives the same response on 60 Hz and high-refresh displays.
      const blend = 1 - Math.exp(-elapsed / 105);
      const drift = !held && (!target || target.autoplay) ? speed : 0;
      velocity += (drift - velocity) * blend;
      if (focused || now < resumeAt) {
        followed = offset;
      } else if (period) {
        const delta = (offset - followed) * blend;
        followed += delta;
        position = (position + delta + elapsed * velocity / 1000 + period) % period;
        row.scrollLeft = position;
        written = row.scrollLeft;
      }
      frame = requestAnimationFrame(advance);
    }
    const enter = (event: PointerEvent) => { held = event.pointerType === "mouse"; };
    const hold = () => { held = true; };
    const release = () => { held = false; };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(advance);
    });
    observer.observe(row);
    row.addEventListener("pointerenter", enter);
    row.addEventListener("touchstart", hold, { passive: true });
    row.addEventListener("touchend", release);
    row.addEventListener("touchcancel", release);
    row.addEventListener("pointerleave", release);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      row.removeEventListener("pointerenter", enter);
      row.removeEventListener("touchstart", hold);
      row.removeEventListener("touchend", release);
      row.removeEventListener("touchcancel", release);
      row.removeEventListener("pointerleave", release);
    };
  }, [speed, stopped, scrollTarget]);
  return ref;
}
