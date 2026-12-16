"use client";

import { useState } from "react";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import PixelHover from "@/components/effects/PixelHover";
import { FadeUp, WordsAppear } from "@/components/effects/Reveal";
import LinesAppear from "@/components/effects/LinesAppear";
import PixelCard from "@/components/ui/PixelCard";
import ScrambleText from "@/components/ui/ScrambleText";
import EventTimelineMatrix from "@/components/ui/EventTimelineMatrix";
import type { EventDossier, TrackCategory as BaseTrackCategory } from "@/lib/data/types";

type TrackCategory = "ALL" | BaseTrackCategory;

const FILTERS: { key: TrackCategory; label: string; color: string }[] = [
  { key: "ALL", label: "ALL TRACKS", color: "#f2f2f0" },
  { key: "HACKATHON", label: "HACKATHON", color: "#3b5bd9" },
  { key: "CONTESTS", label: "CONTESTS", color: "#f5c518" },
  { key: "SESSIONS", label: "SESSIONS", color: "#d8ff00" },
  { key: "LEGACY", label: "LEGACY", color: "#e0492a" },
];

export default function EventsPageClient({ initialEvents }: { initialEvents: EventDossier[] }) {
  const [filter, setFilter] = useState<TrackCategory>("ALL");

  const visible = filter === "ALL" ? initialEvents : initialEvents.filter((d) => d.category === filter);

  return (
    <>
      <SmoothScroll />
      <Nav />
      <main className="page">
        <section className="sub-hero">
          <div className="sub-kicker">
            <span className="sub-kicker-sq" aria-hidden="true" />
            <span>DSS &apos;27 · BIT MESRA · EVENT DIRECTORY</span>
          </div>
          <WordsAppear text="EVENTS & TRACKS." className="sub-title" />
          <LinesAppear
            text="Select any event below to view full specifications, rules, and register your team for Data Science Summit '27."
            className="sub-lead"
          />
        </section>

        <EventTimelineMatrix />

        <div className="sub-filter-bar">
          <div className="sub-filter-group" role="tablist" aria-label="Filter events by track">
            {FILTERS.map((f) => (
              <PixelHover
                key={f.key}
                as="button"
                fill="#e0492a"
                hoverText="#fff"
                className={`sub-filter-btn ${filter === f.key ? "is-active" : ""}`}
                onClick={() => setFilter(f.key)}
              >
                <span className="sub-filter-sq" style={{ background: f.color }} aria-hidden="true" />
                <span>{f.label}</span>
              </PixelHover>
            ))}
          </div>
          <div className="sub-filter-meta">
            <span>
              SHOWING {String(visible.length).padStart(2, "0")} / {String(initialEvents.length).padStart(2, "0")} EVENTS
            </span>
          </div>
        </div>

        <section className="evp-grid" aria-label="Events directory">
          {visible.map((d, idx) => (
            <FadeUp key={d.id} delay={(idx % 2) * 60}>
              <PixelCard id={d.id} className="evp-card" colors={`${d.accent},#f2f2f0,#33332a`}>
                <div className="evp-card-top">
                  <span className="evp-card-idx">
                    <span className="sub-filter-sq" style={{ background: d.accent }} aria-hidden="true" />
                    <ScrambleText text={`${d.num} // ${d.tag}`} />
                  </span>
                  <span className="evp-card-status">{d.status}</span>
                </div>

                <h2 className="evp-dossier-title">{d.title}</h2>
                <p className="evp-dossier-desc">{d.description}</p>

                <div className="evp-specs evp-card-specs">
                  {d.specs.slice(0, 4).map((s) => (
                    <div key={s.label} className="evp-spec">
                      <span className="evp-spec-label">{s.label}</span>
                      <span className="evp-spec-val">{s.value}</span>
                    </div>
                  ))}
                </div>

                <PixelHover
                  href={`/events/${d.id}`}
                  fill="#e0492a"
                  hoverText="#fff"
                  className="evp-card-cta"
                >
                  VIEW &amp; REGISTER →
                </PixelHover>
              </PixelCard>
            </FadeUp>
          ))}
        </section>

        <Footer />
      </main>
    </>
  );
}
