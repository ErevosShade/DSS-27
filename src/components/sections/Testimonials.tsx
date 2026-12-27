"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Pixel } from "@/components/icons/Pixel";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { TESTIMONIALS, TESTIMONIALS_META, TESTIMONIALS_TITLE } from "@/content/site";
import Portrait from "@/components/ui/Portrait";

export default function Testimonials() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const rail = useRef<HTMLDivElement>(null);

  function move(direction: number) {
    const row = rail.current;
    if (!row) return;
    const step = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
    const end = row.scrollWidth - row.clientWidth;
    const next = row.scrollLeft + direction * step;
    row.scrollLeft = direction > 0 && row.scrollLeft >= end - 2 ? 0 :
      direction < 0 && row.scrollLeft < 2 ? end : next;
  }

  useEffect(() => {
    if (paused || reduced) return;
    const id = window.setInterval(() => {
      const row = rail.current;
      if (!row || document.hidden || row.matches(":hover, :focus-within")) return;
      const box = row.getBoundingClientRect();
      if (box.top < window.innerHeight && box.bottom > 0) move(1);
    }, 4800);
    return () => window.clearInterval(id);
  }, [paused, reduced]);

  return (
    <section className="section voices-home" id="testimonials" aria-labelledby="voices-title">
      <div className="wrap section-top">
        <div>
          <p className="eyebrow">04 / {TESTIMONIALS_META.kicker}</p>
          <h2 className="heading" id="voices-title">{TESTIMONIALS_TITLE[0] + TESTIMONIALS_TITLE.slice(1).toLowerCase()}</h2>
        </div>
        <div className="controls">
          <button className="icon-button prev" onClick={() => move(-1)} aria-label="Previous speaker"><Pixel name="right" /></button>
          {!reduced && <button className="icon-button" aria-label={paused ? "Play speaker carousel" : "Pause speaker carousel"}
            onClick={() => setPaused(!paused)}><Pixel name={paused ? "play" : "pause"} size={16} /></button>}
          <button className="icon-button" onClick={() => move(1)} aria-label="Next speaker"><Pixel name="right" /></button>
        </div>
      </div>
      <div className="portrait-rail" ref={rail} onTouchStart={() => setPaused(true)}>
        {TESTIMONIALS.map((speaker, index) => (
          <Link key={speaker.name} className="speaker-card" href={`/voices#speaker-${index + 1}`}>
            <Portrait photo={speaker.photo} alt={speaker.alt} />
            <span className="speaker-title">{speaker.name}</span>
            <span className="speaker-role">{speaker.role}</span>
          </Link>
        ))}
      </div>
      <div className="wrap"><Link className="text-link" href="/voices">View all {TESTIMONIALS.length} speakers <Pixel name="arrow" /></Link></div>
    </section>
  );
}
