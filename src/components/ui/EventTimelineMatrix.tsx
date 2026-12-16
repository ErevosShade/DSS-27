"use client";

import { useState } from "react";
import PixelHover from "@/components/effects/PixelHover";

const DAYS = [
  {
    key: "DAY 01",
    date: "JAN 22, 2027",
    accent: "#3b5bd9",
    slots: [
      { time: "09:30", title: "Opening Keynote & Speaker's Session", track: "MAIN AUDITORIUM" },
      { time: "14:00", title: "Hack & Forge: 50-Q ML/DL Qualifier", track: "ONLINE / LABS" },
      { time: "17:30", title: "Render Replicas (1H AI Prompting)", track: "DESIGN LAB" },
    ],
  },
  {
    key: "DAY 02",
    date: "JAN 23, 2027",
    accent: "#f5c518",
    slots: [
      { time: "10:00", title: "Hack & Forge: 24H Open-Source Build Kickoff", track: "INNOVATION HALL" },
      { time: "13:30", title: "Coder's Cup: 4×10 Group Brackets", track: "CP ARENA" },
      { time: "18:00", title: "Feature Selection Relay (Squads 3–5)", track: "CAMPUS GROUNDS" },
    ],
  },
  {
    key: "DAY 03",
    date: "JAN 24, 2027",
    accent: "#d8ff00",
    slots: [
      { time: "10:00", title: "Hack & Forge: Final Demos & Jury Pitch", track: "INNOVATION HALL" },
      { time: "14:00", title: "Coder's Cup: Top 8 → 1v1 Coding Duels", track: "CP ARENA" },
      { time: "17:00", title: "Valedictory & Prize Distribution (₹1L+)", track: "MAIN AUDITORIUM" },
    ],
  },
];

export default function EventTimelineMatrix() {
  const [dayIdx, setDayIdx] = useState(0);
  const activeDay = DAYS[dayIdx];

  return (
    <section className="etm-shell" aria-label="Summit schedule and format matrix">
      <div className="etm-head">
        <div className="etm-head-left">
          <span className="sub-filter-sq" style={{ background: activeDay.accent }} aria-hidden="true" />
          <span>SUMMIT SCHEDULE // {activeDay.date}</span>
        </div>
        <div className="etm-tabs" role="tablist" aria-label="Select summit day">
          {DAYS.map((d, i) => (
            <PixelHover
              key={d.key}
              as="button"
              fill="#e0492a"
              hoverText="#fff"
              className={`sub-filter-btn ${dayIdx === i ? "is-active" : ""}`}
              onClick={() => setDayIdx(i)}
            >
              <span>{d.key}</span>
            </PixelHover>
          ))}
        </div>
      </div>

      <div className="etm-rows">
        {activeDay.slots.map((slot) => (
          <div key={slot.time + slot.title} className="etm-row">
            <span className="etm-time">{slot.time}</span>
            <span className="etm-title">{slot.title}</span>
            <span className="etm-track">{slot.track}</span>
          </div>
        ))}
      </div>

      <div className="etm-flows">
        <div className="etm-flow-box">
          <span className="etm-flow-label">HACK &amp; FORGE // 24H PIPELINE</span>
          <div className="etm-steps">
            <span>01. 50-Q QUALIFIER</span>
            <span>→</span>
            <span>02. IDEATE</span>
            <span>→</span>
            <span>03. 24H BUILD</span>
            <span>→</span>
            <span>04. OPEN-SOURCE SHIP</span>
          </div>
        </div>
        <div className="etm-flow-box">
          <span className="etm-flow-label">CODER&apos;S CUP // BRACKET</span>
          <div className="etm-steps">
            <span>4 × 10 GROUPS</span>
            <span>→</span>
            <span>TOP 8</span>
            <span>→</span>
            <span>1v1 DUELS</span>
            <span>→</span>
            <span>CHAMPION</span>
          </div>
        </div>
      </div>
    </section>
  );
}
