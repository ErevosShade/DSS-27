"use client";

import { useState } from "react";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import PixelHover from "@/components/effects/PixelHover";
import { DrawLine, FadeUp, WordsAppear } from "@/components/effects/Reveal";
import LinesAppear from "@/components/effects/LinesAppear";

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
            <span>DSS &apos;27 · BIT MESRA · EVENT DOSSIERS</span>
          </div>
          <WordsAppear text="EVENTS & TRACKS." className="sub-title" />
          <LinesAppear
            text="Three days of hackathons, competitive programming brackets, AI prompting sprints, and keynote sessions hosted by the Society for Data Science, BIT Mesra."
            className="sub-lead"
          />
        </section>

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
              SHOWING {String(visible.length).padStart(2, "0")} / {String(initialEvents.length).padStart(2, "0")} TRACKS
            </span>
          </div>
        </div>

        <section className="evp-shell">
          <aside className="evp-index" aria-label="Event index">
            <div className="evp-index-head">INDEX // {visible.length} ACTIVE</div>
            {visible.map((d) => (
              <a key={d.id} href={`#${d.id}`} className="evp-index-item">
                <span>
                  {d.num} · {d.title}
                </span>
                <span className="sub-filter-sq" style={{ background: d.accent }} aria-hidden="true" />
              </a>
            ))}
          </aside>

          <div className="evp-list">
            {visible.map((d, idx) => (
              <article key={d.id} id={d.id} className="evp-dossier">
                {idx > 0 && <DrawLine side="top" />}
                <FadeUp>
                  <div className="evp-dossier-head">
                    <h2 className="evp-dossier-title">
                      {d.num} / {d.title}
                    </h2>
                    <span className="evp-dossier-tag">{d.tag}</span>
                  </div>
                </FadeUp>

                <p className="evp-dossier-desc">{d.description}</p>

                <div className="evp-panel">
                  <div className="evp-panel-bar">
                    <span>{d.panelLabel}</span>
                    <span className="evp-panel-status">
                      <span className="sub-filter-sq" style={{ background: d.accent }} aria-hidden="true" />
                      <span>{d.status}</span>
                    </span>
                  </div>
                  <div className="evp-specs">
                    {d.specs.map((s) => (
                      <div key={s.label} className="evp-spec">
                        <span className="evp-spec-label">{s.label}</span>
                        <span className="evp-spec-val">{s.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
