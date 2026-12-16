"use client";

import { useState, type FormEvent } from "react";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import PixelHover from "@/components/effects/PixelHover";
import { DrawLine, WordsAppear } from "@/components/effects/Reveal";
import LinesAppear from "@/components/effects/LinesAppear";
import { FOOTER } from "@/content/site";

const TOPICS = ["SPONSORSHIP", "SPEAKING", "REGISTRATIONS", "GENERAL"] as const;
type Topic = (typeof TOPICS)[number];

const POCS = [
  { name: "Vedant Pasari", phone: "7488775047" },
  { name: "Aditi Kumari", phone: "9835274907" },
  { name: "Vatsalya Brahmatmaj", phone: "8235168840" },
];

export default function ContactPageClient() {
  const [topic, setTopic] = useState<Topic>("GENERAL");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[DSS '27 · ${topic}] Inquiry from ${name || "Participant"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`
    );
    window.location.href = `mailto:sds@bitmesra.ac.in?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <>
      <SmoothScroll />
      <Nav />
      <main className="page">
        <section className="sub-hero">
          <div className="sub-kicker">
            <span className="sub-kicker-sq" aria-hidden="true" />
            <span>SOCIETY FOR DATA SCIENCE · BIT MESRA</span>
          </div>
          <WordsAppear text="CONTACT & DESK." className="sub-title" />
          <LinesAppear
            text="Reach the Society for Data Science organizing desk for sponsorships, speaker invitations, event registrations, and campus logistics at BIT Mesra, Ranchi."
            className="sub-lead"
          />
        </section>

        <section className="cp-grid">
          <div className="cp-info">
            <div className="cp-cell">
              <span className="cp-cell-label">
                <span className="sub-filter-sq" style={{ background: "#e0492a" }} aria-hidden="true" />
                <span>OFFICIAL EMAIL</span>
              </span>
              <a href="mailto:sds@bitmesra.ac.in" className="cp-cell-val">
                sds@bitmesra.ac.in
              </a>
            </div>

            <div className="cp-cell">
              <DrawLine side="top" />
              <span className="cp-cell-label">
                <span className="sub-filter-sq" style={{ background: "#3b5bd9" }} aria-hidden="true" />
                <span>CAMPUS VENUE</span>
              </span>
              <span className="cp-cell-val">Birla Institute of Technology, Mesra — Ranchi, Jharkhand</span>
            </div>

            <div className="cp-cell">
              <DrawLine side="top" />
              <span className="cp-cell-label">
                <span className="sub-filter-sq" style={{ background: "#f5c518" }} aria-hidden="true" />
                <span>STUDENT POINTS OF CONTACT</span>
              </span>
              <div className="cp-poc-list">
                {POCS.map((p) => (
                  <div key={p.phone} className="cp-poc-row">
                    <strong>{p.name}</strong>
                    <span>{p.phone}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="cp-cell">
              <DrawLine side="top" />
              <span className="cp-cell-label">
                <span className="sub-filter-sq" style={{ background: "#d8ff00" }} aria-hidden="true" />
                <span>OFFICIAL CHANNELS</span>
              </span>
              <div className="cp-poc-list">
                {FOOTER.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cp-cell-val"
                  >
                    {s.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="cp-form-wrap">
            <form className="cp-console" onSubmit={handleSubmit}>
              <div className="evp-panel-bar">
                <span>DISPATCH // CONSOLE</span>
                <span className="evp-panel-status">
                  <span
                    className="sub-filter-sq"
                    style={{ background: sent ? "#3b5bd9" : "#d8ff00" }}
                    aria-hidden="true"
                  />
                  <span>{sent ? "MAIL CLIENT OPENED" : "READY"}</span>
                </span>
              </div>

              <div className="cp-field">
                <span className="cp-field-label">01 // SELECT TOPIC</span>
                <div className="cp-topics">
                  {TOPICS.map((t) => (
                    <PixelHover
                      key={t}
                      as="button"
                      fill="#e0492a"
                      hoverText="#fff"
                      className={`sub-filter-btn ${topic === t ? "is-active" : ""}`}
                      onClick={() => setTopic(t)}
                    >
                      <span>{t}</span>
                    </PixelHover>
                  ))}
                </div>
              </div>

              <label className="cp-field">
                <span className="cp-field-label">02 // YOUR NAME</span>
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
                <span className="cp-field-label">03 // EMAIL ADDRESS</span>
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
                <span className="cp-field-label">04 // MESSAGE</span>
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your inquiry for SDS BIT Mesra..."
                  className="cp-textarea"
                />
              </label>

              <button type="submit" className="cp-submit">
                DISPATCH MESSAGE →
              </button>

              {sent && (
                <div className="cp-status-msg">
                  Draft prepared for sds@bitmesra.ac.in. Complete sending in your mail client.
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
