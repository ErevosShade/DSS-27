"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import EventArt from "@/components/ui/EventArt";
import EventTimelineMatrix from "@/components/ui/EventTimelineMatrix";
import type { EventDossier, TrackCategory } from "@/lib/data/types";
import { REVEAL } from "@/content/site";

const filters = [
  ["ALL", "All events"], ["HACKATHON", "Hackathon"], ["CONTESTS", "Contests"], ["SESSIONS", "Sessions"],
] as const;

const previews: Record<string, { summary: string; facts: number[] }> = {
  "hack-and-forge": { summary: "Clear the qualifier, then build an open-source prototype in 24 hours.", facts: [0, 2] },
  "coders-cup": { summary: "Finish in the top two of your group to enter the head-to-head coding rounds.", facts: [2, 1] },
  "speakers-session": { summary: "Hear how engineers put AI into production and ask your questions live.", facts: [1, 3] },
  "render-replicas": { summary: "Study a reference image and refine your prompts to recreate it in one hour.", facts: [0, 1] },
  "feature-selection-relay": { summary: "Race to collect features, then match them to the right objective with your team.", facts: [0, 1] },
};

function EventCard({ event }: { event: EventDossier }) {
  const preview = previews[event.id];
  return (
    <Link className="directory-card" href={`/events/${event.id}`} style={{ "--accent": event.accent } as CSSProperties}>
      <div className="directory-art">
        <EventArt id={event.id} />
        <span>{event.num} / {event.category}</span>
      </div>
      <div className="directory-copy">
        <h2>{event.title} <ArrowUpRight aria-hidden="true" /></h2>
        <p>{preview?.summary ?? event.description}</p>
        <dl>
          {(preview?.facts ?? [0, 1]).map(index => event.specs[index]).filter(Boolean).map(spec => (
            <div key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>
          ))}
        </dl>
      </div>
    </Link>
  );
}

export default function EventsPageClient({ initialEvents }: { initialEvents: EventDossier[] }) {
  const [filter, setFilter] = useState<"ALL" | TrackCategory>("ALL");
  const current = initialEvents.filter(event => event.category !== "LEGACY");
  const archive = initialEvents.filter(event => event.category === "LEGACY");
  const visible = current.filter(event => filter === "ALL" || event.category === filter);

  return (
    <>
      <SmoothScroll />
      <Nav />
      <main className="page">
        <div className="directory">
          <header className="directory-hero">
            <p>{REVEAL.date}</p>
            <h1>EVENTS <span>&amp;</span> TRACKS</h1>
            <a href="#schedule">View schedule <ArrowDown size={16} aria-hidden="true" /></a>
          </header>
          <div className="directory-filters" role="group" aria-label="Filter events">
            {filters.map(([key, label]) => (
              <button type="button" key={key} onClick={() => setFilter(key)} aria-pressed={filter === key}>
                {label} <span>{current.filter(e => key === "ALL" || e.category === key).length}</span>
              </button>
            ))}
          </div>
          <section key={filter} className="directory-grid" aria-label="Current events">
            {visible.map(event => <EventCard key={event.id} event={event} />)}
          </section>
        </div>
        <EventTimelineMatrix />
        {archive.map(event => (
          <Link className="directory-archive" key={event.id} href={`/events/${event.id}`}>
            <span>Archive</span> {event.title} <ArrowUpRight aria-hidden="true" />
          </Link>
        ))}
        <Footer />
      </main>
    </>
  );
}
