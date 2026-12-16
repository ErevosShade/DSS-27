"use client";

import { useEffect, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_#/";

export default function ScrambleText({
  text,
  className = "",
  triggerOnHover = true,
}: {
  text: string;
  className?: string;
  triggerOnHover?: boolean;
}) {
  const [display, setDisplay] = useState(text);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!active) {
      queueMicrotask(() => setDisplay(text));
      return;
    }
    let frame = 0;
    const total = Math.max(10, text.length);
    const id = window.setInterval(() => {
      frame += 1;
      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " ") return " ";
          if (idx < (frame / total) * text.length) return ch;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");
      setDisplay(next);
      if (frame >= total) {
        window.clearInterval(id);
        setDisplay(text);
        setActive(false);
      }
    }, 28);
    return () => window.clearInterval(id);
  }, [active, text]);

  return (
    <span
      className={className}
      onMouseEnter={triggerOnHover ? () => setActive(true) : undefined}
    >
      {display}
    </span>
  );
}
