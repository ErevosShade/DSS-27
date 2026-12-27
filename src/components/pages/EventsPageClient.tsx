"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Pixel } from "@/components/icons/Pixel";
import ToolDemo from "@/components/sections/WhatsOn";
import Passes from "@/components/sections/Passes";
import EventTimelineMatrix from "@/components/ui/EventTimelineMatrix";
import type { EventDossier, TrackCategory } from "@/lib/data/types";

const filters = { ALL: "All tracks", HACKATHON: "Hackathon", CONTESTS: "Contests", SESSIONS: "Sessions", LEGACY: "Legacy" };

export default function EventsPageClient({ initialEvents }: { initialEvents: EventDossier[] }) {
  const [filter, setFilter] = useState<"ALL" | TrackCategory>("ALL");
  const visible = initialEvents.filter((event) => filter === "ALL" || event.category === filter);

  return (
    <>
    <div className="wrap inner-page">
      <header className="page-intro">
        <p className="eyebrow">DSS &apos;27 / Jan 22–24 / BIT Mesra</p>
        <h1 className="heading">Events &amp; tracks<span>.</span></h1>
        <p className="body-copy">Choose an event to see the format, team requirements and registration preview.</p>
        <a className="text-link" href="#schedule">Summit schedule <Pixel name="down" size={15} /></a>
      </header>
      <div className="filter-bar" id="events">
        <div className="filters" role="group" aria-label="Filter events by track">
          {(Object.keys(filters) as (keyof typeof filters)[]).map((key) => (
            <button key={key} onClick={() => setFilter(key)} aria-pressed={filter === key}>
              {filters[key]} <sup>{key === "ALL" ? initialEvents.length : initialEvents.filter((e) => e.category === key).length}</sup>
            </button>
          ))}
        </div>
        <span aria-live="polite" className="micro">{visible.length} / {initialEvents.length} events</span>
      </div>
      <div className="directory" aria-label="Events directory">
        {visible.map((event) => (
          <Link key={event.id} className="directory-item" href={`/events/${event.id}`}>
            <div className="directory-picture">
              <Image src="/images/event-poster-placeholder.jpg" width={735} height={416} alt="" />
              <span className="display">{event.num}</span>
            </div>
            <div>
              <div className="micro">{event.tag}</div>
              <h2>{event.title}</h2>
              <p className="body-copy">{event.description}</p>
              <dl>
                {event.specs.slice(0, 2).map(({ label, value }) => <div key={label}><dt className="micro">{label}</dt><dd>{value}</dd></div>)}
              </dl>
            </div>
            <div className="icon-button"><Pixel name="arrow" size={22} /></div>
          </Link>
        ))}
      </div>
      <EventTimelineMatrix />
      <ToolDemo />
    </div>
    <Passes />
    </>
  );
}
