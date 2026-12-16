"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import PixelHover from "@/components/effects/PixelHover";
import { DrawLine, WordsAppear } from "@/components/effects/Reveal";
import LinesAppear from "@/components/effects/LinesAppear";
import type { EventDossier } from "@/lib/data/types";

export default function EventDetailClient({ event }: { event: EventDossier }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [team, setTeam] = useState("");
  const [college, setCollege] = useState("BIT Mesra");
  const [submitted, setSubmitted] = useState(false);

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <SmoothScroll />
      <Nav />
      <main className="page">
        <section className="sub-hero">
          <div className="sub-kicker">
            <span className="sub-kicker-sq" style={{ background: event.accent }} aria-hidden="true" />
            <span>
              {event.num} {"//"} {event.tag}
            </span>
          </div>
          <WordsAppear text={event.title.toUpperCase()} className="sub-title" />
          <LinesAppear text={event.description} className="sub-lead" />
          <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
            <PixelHover href="/events" fill="#f2f2f0" hoverText="#0c0c0c" className="sub-filter-btn">
              ← ALL EVENTS
            </PixelHover>
          </div>
        </section>

        <section className="cp-grid">
          <div className="cp-info">
            <div className="cp-cell">
              <span className="cp-cell-label">
                <span className="sub-filter-sq" style={{ background: event.accent }} aria-hidden="true" />
                <span>EVENT SPECIFICATIONS</span>
              </span>
              <div className="evp-panel" style={{ marginTop: "12px" }}>
                <div className="evp-panel-bar">
                  <span>{event.panelLabel}</span>
                  <span className="evp-panel-status">
                    <span className="sub-filter-sq" style={{ background: event.accent }} aria-hidden="true" />
                    <span>{event.status}</span>
                  </span>
                </div>
                <div className="evp-specs">
                  {event.specs.map((s) => (
                    <div key={s.label} className="evp-spec">
                      <span className="evp-spec-label">{s.label}</span>
                      <span className="evp-spec-val">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="cp-cell">
              <DrawLine side="top" />
              <span className="cp-cell-label">
                <span className="sub-filter-sq" style={{ background: "#d8ff00" }} aria-hidden="true" />
                <span>REGISTRATION STATUS</span>
              </span>
              <span className="cp-cell-val">
                Open for DSS &apos;27 · BIT Mesra, Ranchi
              </span>
            </div>

            <div className="cp-cell">
              <DrawLine side="top" />
              <span className="cp-cell-label">
                <span className="sub-filter-sq" style={{ background: "#e0492a" }} aria-hidden="true" />
                <span>NEED HELP?</span>
              </span>
              <Link href="/contact" className="cp-cell-val">
                Contact SDS Organizing Desk →
              </Link>
            </div>
          </div>

          <div className="cp-form-wrap">
            <form className="cp-console" onSubmit={handleRegister}>
              <div className="evp-panel-bar">
                <span>REGISTER // {event.id.toUpperCase()}</span>
                <span className="evp-panel-status">
                  <span
                    className="sub-filter-sq"
                    style={{ background: submitted ? "#3b5bd9" : "#d8ff00" }}
                    aria-hidden="true"
                  />
                  <span>{submitted ? "RECORDED (PREVIEW)" : "OPEN"}</span>
                </span>
              </div>

              <label className="cp-field">
                <span className="cp-field-label">01 // PARTICIPANT / LEAD NAME</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="cp-input"
                />
              </label>

              <label className="cp-field">
                <span className="cp-field-label">02 // EMAIL ADDRESS</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="cp-input"
                />
              </label>

              <label className="cp-field">
                <span className="cp-field-label">03 // TEAM NAME (IF APPLICABLE)</span>
                <input
                  type="text"
                  value={team}
                  onChange={(e) => setTeam(e.target.value)}
                  placeholder="Solo or team name"
                  className="cp-input"
                />
              </label>

              <label className="cp-field">
                <span className="cp-field-label">04 // INSTITUTE / ORGANIZATION</span>
                <input
                  type="text"
                  required
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  placeholder="BIT Mesra"
                  className="cp-input"
                />
              </label>

              <button type="submit" className="cp-submit">
                {submitted ? "REGISTRATION RECORDED ✓" : `REGISTER FOR ${event.title.toUpperCase()} →`}
              </button>

              {submitted && (
                <div className="cp-status-msg">
                  Preview registration captured for {name} ({email}). Backend submission will be wired here.
                </div>
              )}
            </form>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
