"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pixel } from "@/components/icons/Pixel";
import { EVENTS, WHATS_ON } from "@/content/site";
import { ease, range, useScene } from "@/hooks/useScene";
import type { EventDossier } from "@/lib/data/types";

const details: Record<string, { anchor?: string; body: string; metrics?: string[][] }> = {
  "hack-and-forge": { ...EVENTS.datathon, anchor: "use-case-01" },
  "coders-cup": { ...EVENTS.viz, anchor: "use-case-03" },
  "speakers-session": { ...EVENTS.workshops, metrics: EVENTS.workshops.rows, anchor: "use-case-02" },
  "render-replicas": { ...EVENTS.more, anchor: "use-case-04" },
};

export default function Events({ events }: { events: EventDossier[] }) {
  const root = useRef<HTMLElement>(null);
  const slides = useRef<(HTMLElement | null)[]>([]);
  const [selected, setSelected] = useState(0);
  const last = events.length - 1;
  useScene(root, (t, el) => {
    const position = t * last;
    setSelected(Math.round(position));
    el.style.setProperty("--progress", String(t));
    slides.current.forEach((slide, index) => {
      if (!slide) return;
      const shift = position - index;
      const enter = ease(range(-shift, .17, .84));
      const exit = ease(range(shift, .17, .84));
      const layer = Math.min(2, Math.max(0, index - position));
      slide.style.setProperty("--behind", layer.toFixed(4));
      slide.style.setProperty("--in", enter.toFixed(4));
      slide.style.setProperty("--out", exit.toFixed(4));
      slide.style.setProperty("--fade", String(1 - Math.max(enter, exit)));
    });
  });

  if (!events.length) return null;
  return (
    <section ref={root} className="lineup" id="events" aria-labelledby="events-title"
      style={{ "--count": events.length } as CSSProperties}>
      <div className="lineup-stage">
        <div className="wrap lineup-inner">
          <div className="lineup-head">
            <h2 className="eyebrow" id="events-title">03 / What’s on</h2>
            <Link className="text-link" href="/events">{EVENTS.more.button} <Pixel name="arrow" /></Link>
          </div>
          <div className="deck" id="event-stage">
            {events.map((event, i) => {
              const entry = details[event.id];
              const summary = WHATS_ON.find((item) => item.n === event.num);
              const rows = entry?.metrics ?? event.specs.slice(0, 3).map(({ label, value }) => [label, value]);
              return (
                <article ref={(el) => { slides.current[i] = el; }} key={event.id}
                  className={`stage-slide ${i === selected ? "active" : ""}`}
                  style={{ "--stack": events.length - i } as CSSProperties}>
                  <div className="poster" aria-hidden="true">
                    <div className="poster-shell">
                      <Image src="/images/event-poster-placeholder.jpg" alt="" width={735} height={416} />
                      <div className="poster-caption micro">
                        <span>{event.panelLabel}</span><i /><span>{event.num}</span>
                      </div>
                    </div>
                  </div>
                  <div className="deck-copy">
                    <span className="micro">{event.num} &nbsp;/&nbsp; {event.tag}</span>
                    <h3>{event.title}</h3>
                    <p className="body-copy">{summary?.body ?? entry?.body ?? event.description}</p>
                    <dl>{rows.map(([label, value]) => (
                      <div key={label}><dt className="micro">{label}</dt><dd>{value}</dd></div>
                    ))}</dl>
                    <Link className="button" href={`/events/${event.id}`}>View &amp; register <Pixel name="arrow" /></Link>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="deck-nav">
            <nav aria-label="Jump to an event">
              {events.map((event, i) => (
                <a href={`#event-${event.num}`} key={event.id} aria-current={selected === i ? "step" : undefined}
                  aria-label={event.title} title={event.title}>{event.num}</a>
              ))}
            </nav>
            <a href="#testimonials" className="text-link">Past speakers <Pixel name="down" size={14} /></a>
          </div>
        </div>
        <div className="deck-progress" aria-hidden="true" />
      </div>
      <div className="event-stop" id="whats-on" style={{ top: "var(--nav)" }} />
      {events.map((event, i) => (
        <div key={event.id} id={`event-${event.num}`} className="event-stop" style={{ "--stop": i / Math.max(1, last) } as CSSProperties}>
          <span id={details[event.id]?.anchor} />
        </div>
      ))}
    </section>
  );
}
