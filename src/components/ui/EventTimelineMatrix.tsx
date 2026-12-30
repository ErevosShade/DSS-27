"use client";

import { useState } from "react";
import Link from "next/link";

const DAYS = [
  {
    key: "DAY 01",
    date: "JAN 22, 2027",
    accent: "#3b5bd9",
    slots: [
      { eventId: "speakers-session", time: "09:30", title: "Opening Keynote & Speaker's Session", track: "MAIN AUDITORIUM" },
      { eventId: "hack-and-forge", time: "14:00", title: "Hack & Forge: 50-Q ML/DL Qualifier", track: "ONLINE / LABS" },
      { eventId: "render-replicas", time: "17:30", title: "Render Replicas (1H AI Prompting)", track: "DESIGN LAB" },
    ],
  },
  {
    key: "DAY 02",
    date: "JAN 23, 2027",
    accent: "#f5c518",
    slots: [
      { eventId: "hack-and-forge", time: "10:00", title: "Hack & Forge: 24H Open-Source Build Kickoff", track: "INNOVATION HALL" },
      { eventId: "coders-cup", time: "13:30", title: "Coder's Cup: 4×10 Group Brackets", track: "CP ARENA" },
      { eventId: "feature-selection-relay", time: "18:00", title: "Feature Selection Relay (Squads 3–5)", track: "CAMPUS GROUNDS" },
    ],
  },
  {
    key: "DAY 03",
    date: "JAN 24, 2027",
    accent: "#d8ff00",
    slots: [
      { eventId: "hack-and-forge", time: "10:00", title: "Hack & Forge: Final Demos & Jury Pitch", track: "INNOVATION HALL" },
      { eventId: "coders-cup", time: "14:00", title: "Coder's Cup: Top 8 → 1v1 Coding Duels", track: "CP ARENA" },
      { eventId: "", time: "17:00", title: "Valedictory & Prize Distribution (₹1L+)", track: "MAIN AUDITORIUM" },
    ],
  },
];

export default function EventTimelineMatrix() {
  const [dayIdx, setDayIdx] = useState(0);
  const activeDay = DAYS[dayIdx];

  return (
    <section id="schedule" className="etm-shell" aria-label="Summit schedule">
      <div className="etm-head">
        <div className="etm-head-left">
          <span className="sub-filter-sq" style={{ background: activeDay.accent }} aria-hidden="true" />
          <span>SUMMIT SCHEDULE // {activeDay.date}</span>
        </div>
        <div className="etm-tabs" role="group" aria-label="Select summit day">
          {DAYS.map((d, i) => (
            <button
              key={d.key}
              type="button"
              aria-pressed={dayIdx === i}
              className={`sub-filter-btn ${dayIdx === i ? "is-active" : ""}`}
              onClick={() => setDayIdx(i)}
            >
              <span>{d.key}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="etm-rows" aria-live="polite" key={activeDay.key}>
        {activeDay.slots.map((slot) => (
          <div key={slot.time + slot.title} className="etm-row">
            <span className="etm-time">{slot.time}</span>
            <span className="etm-title">
              {slot.eventId ? (
                <Link href={`/events/${slot.eventId}`}>
                  {slot.title}<span aria-hidden="true">&nbsp;↗</span>
                </Link>
              ) : slot.title}
            </span>
            <span className="etm-track">{slot.track}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
