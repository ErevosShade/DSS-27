"use client";

import { useState } from "react";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import PixelHover from "@/components/effects/PixelHover";
import { DrawLine, FadeUp, WordsAppear } from "@/components/effects/Reveal";
import LinesAppear from "@/components/effects/LinesAppear";

type TrackCategory = "ALL" | "HACKATHON" | "CONTESTS" | "SESSIONS" | "LEGACY";

interface EventDossier {
  id: string;
  num: string;
  title: string;
  category: Exclude<TrackCategory, "ALL">;
  tag: string;
  accent: string;
  panelLabel: string;
  status: string;
  description: string;
  specs: { label: string; value: string }[];
}

const DOSSIERS: EventDossier[] = [
  {
    id: "hack-and-forge",
    num: "01",
    title: "Hack & Forge",
    category: "HACKATHON",
    tag: "24H FLAGSHIP HACKATHON",
    accent: "#3b5bd9",
    panelLabel: "HACK & FORGE · 24H",
    status: "OPEN SOURCE",
    description:
      "24-hour flagship hackathon built around open-ended real-world problem statements, rapid experimentation, and open-source prototype shipping. Opens with a 50-question qualifier covering Linear Algebra, Probability, ML, and Deep Learning before the 2-day final build.",
    specs: [
      { label: "DURATION", value: "24 HRS" },
      { label: "INIT ROUND", value: "50 Qs" },
      { label: "PRIZE POOL", value: "₹50K" },
      { label: "FLOW", value: "IDEATE → BUILD → SHIP" },
    ],
  },
  {
    id: "coders-cup",
    num: "02",
    title: "Coder's Cup",
    category: "CONTESTS",
    tag: "CP CONTEST · BRACKET",
    accent: "#f5c518",
    panelLabel: "CP CONTEST · BRACKET",
    status: "ELITE DUELS",
    description:
      "Individual competitive programming contest structured in 4×10 groups battling on speed and accuracy. The top 2 performers from each group (Top 8) advance into head-to-head 1v1 coding duels.",
    specs: [
      { label: "FORMAT", value: "4 × 10 GROUPS" },
      { label: "FINALS", value: "TOP 8 → 1v1 DUELS" },
      { label: "MODE", value: "INDIVIDUAL" },
      { label: "FOCUS", value: "SPEED & ACCURACY" },
    ],
  },
  {
    id: "speakers-session",
    num: "03",
    title: "Speaker's Session",
    category: "SESSIONS",
    tag: "KEYNOTE · Q&A",
    accent: "#d8ff00",
    panelLabel: "KEYNOTE · Q&A",
    status: "500+ EXPECTED",
    description:
      "Industry and AI pioneers share applied engineering perspectives, production lessons, and live audience Q&A on campus at BIT Mesra.",
    specs: [
      { label: "ATTENDANCE", value: "500+ EXPECTED" },
      { label: "FORMAT", value: "KEYNOTE + LIVE Q&A" },
      { label: "ACCESS", value: "OPEN TO SUMMIT" },
      { label: "VENUE", value: "BIT MESRA" },
    ],
  },
  {
    id: "render-replicas",
    num: "04",
    title: "Render Replicas",
    category: "CONTESTS",
    tag: "AI PROMPTING",
    accent: "#e0492a",
    panelLabel: "RENDER REPLICAS · 1H",
    status: "TEAMS 1–2",
    description:
      "A 1-hour AI prompt engineering contest where solo participants or pairs iterate on prompts to recreate an original target image with precision.",
    specs: [
      { label: "DURATION", value: "1 HOUR" },
      { label: "TEAM SIZE", value: "1–2 MEMBERS" },
      { label: "DISCIPLINE", value: "PROMPT ENGINEERING" },
      { label: "GOAL", value: "TARGET FIDELITY" },
    ],
  },
  {
    id: "feature-selection-relay",
    num: "05",
    title: "Feature Selection Relay",
    category: "CONTESTS",
    tag: "STRATEGY RELAY",
    accent: "#3b5bd9",
    panelLabel: "FEATURE RELAY · 2 ROUNDS",
    status: "SQUADS 3–5",
    description:
      "Two-round physical strategy challenge combining a high-speed dash for high-impact features with objective matching under team coordination.",
    specs: [
      { label: "ROUNDS", value: "2 ROUNDS" },
      { label: "TEAM SIZE", value: "3–5 SQUAD" },
      { label: "FORMAT", value: "PHYSICAL + STRATEGY" },
      { label: "FOCUS", value: "FEATURE IMPACT" },
    ],
  },
  {
    id: "legacy-benchmarks",
    num: "06",
    title: "Past Edition Benchmarks",
    category: "LEGACY",
    tag: "DSS '23 – '24 ARCHIVE",
    accent: "#f5c518",
    panelLabel: "DSS ARCHIVE · BENCHMARKS",
    status: "VERIFIED",
    description:
      "Companion formats from previous editions at BIT Mesra: Power Plot (12-hour dataset storytelling sprint, ₹10K prizes, Venue 233/237), Data Hunt & Charades (200+ players, CAT Hall, ₹9K combined), Tech Quiz, and Treasure Trail (Mehak Canteen).",
    specs: [
      { label: "POWER PLOT", value: "12H · ₹10K PRIZES" },
      { label: "DATA HUNT", value: "200+ PLAYERS · ₹4K" },
      { label: "DATA CHARADES", value: "CAT HALL · ₹5K" },
      { label: "COMPANION", value: "TECH QUIZ & TRAIL" },
    ],
  },
];

const FILTERS: { key: TrackCategory; label: string; color: string }[] = [
  { key: "ALL", label: "ALL TRACKS", color: "#f2f2f0" },
  { key: "HACKATHON", label: "HACKATHON", color: "#3b5bd9" },
  { key: "CONTESTS", label: "CONTESTS", color: "#f5c518" },
  { key: "SESSIONS", label: "SESSIONS", color: "#d8ff00" },
  { key: "LEGACY", label: "LEGACY", color: "#e0492a" },
];

export default function EventsPageClient() {
  const [filter, setFilter] = useState<TrackCategory>("ALL");

  const visible = filter === "ALL" ? DOSSIERS : DOSSIERS.filter((d) => d.category === filter);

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
              SHOWING {String(visible.length).padStart(2, "0")} / {String(DOSSIERS.length).padStart(2, "0")} TRACKS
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
