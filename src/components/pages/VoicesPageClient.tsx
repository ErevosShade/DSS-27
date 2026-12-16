"use client";

import { useState } from "react";
import Image from "next/image";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import PixelHover from "@/components/effects/PixelHover";
import { FadeUp, WordsAppear } from "@/components/effects/Reveal";
import LinesAppear from "@/components/effects/LinesAppear";
import { TESTIMONIALS, TESTIMONIALS_META } from "@/content/site";

type VoiceFilter = "ALL" | "FOUNDERS" | "LEADERS" | "EDUCATORS";

const ACCENTS = ["#3b5bd9", "#f5c518", "#e0492a", "#d8ff00"];

function classifySpeaker(role: string): Exclude<VoiceFilter, "ALL"> {
  const r = role.toLowerCase();
  if (r.includes("educator") || r.includes("author")) return "EDUCATORS";
  if (r.includes("founder") || r.includes("ceo") || r.includes("cto")) return "FOUNDERS";
  return "LEADERS";
}

const SPEAKERS = TESTIMONIALS.map((t, i) => ({
  ...t,
  accent: ACCENTS[i % ACCENTS.length],
  group: classifySpeaker(t.role),
}));

const FILTERS: { key: VoiceFilter; label: string; color: string }[] = [
  { key: "ALL", label: "ALL VOICES", color: "#f2f2f0" },
  { key: "FOUNDERS", label: "FOUNDERS & EXECS", color: "#3b5bd9" },
  { key: "LEADERS", label: "AI & ML LEADS", color: "#f5c518" },
  { key: "EDUCATORS", label: "EDUCATORS & AUTHORS", color: "#d8ff00" },
];

export default function VoicesPageClient() {
  const [filter, setFilter] = useState<VoiceFilter>("ALL");

  const visible = filter === "ALL" ? SPEAKERS : SPEAKERS.filter((s) => s.group === filter);

  return (
    <>
      <SmoothScroll />
      <Nav />
      <main className="page">
        <section className="sub-hero">
          <div className="sub-kicker">
            <span className="sub-kicker-sq" aria-hidden="true" />
            <span>{TESTIMONIALS_META.kicker}</span>
          </div>
          <WordsAppear text="VOICES FROM DSS." className="sub-title" />
          <LinesAppear
            text="Founders, principal engineers, Kaggle Grandmasters, and educators who have taken the Data Science Summit stage at BIT Mesra."
            className="sub-lead"
          />
        </section>

        <div className="sub-filter-bar">
          <div className="sub-filter-group" role="tablist" aria-label="Filter speakers">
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
            <span className="sub-filter-sq" style={{ background: "#d8ff00" }} aria-hidden="true" />
            <span>
              {String(visible.length).padStart(2, "0")} / {String(SPEAKERS.length).padStart(2, "0")} ARCHIVED SPEAKERS
            </span>
          </div>
        </div>

        <section className="vp-grid" aria-label="Past speakers directory">
          {visible.map((item, idx) => (
            <FadeUp key={item.name} delay={(idx % 3) * 60}>
              <article className="testi-card">
                <span className="testi-accent" style={{ background: item.accent }} />
                <p className="testi-quote">{item.quote}</p>
                <div className="testi-photo">
                  <Image
                    src={item.photo}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 960px) 100vw, 33vw"
                    style={{ objectPosition: "center 20%" }}
                  />
                </div>
                <div className="testi-meta">
                  <p className="testi-name">{item.name}</p>
                  <p className="testi-role">{item.role}</p>
                </div>
              </article>
            </FadeUp>
          ))}
        </section>

        <Footer />
      </main>
    </>
  );
}
