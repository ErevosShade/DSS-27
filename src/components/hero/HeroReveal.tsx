"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Pixel } from "@/components/icons/Pixel";
import { HERO } from "@/content/site";

const start = Date.parse("2027-01-22T09:30:00+05:30");
const end = Date.parse("2027-01-25T00:00:00+05:30");
const units = ["D", "H", "M", "S"];

function Countdown() {
  const [now, setNow] = useState<number>();
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  const seconds = now ? Math.max(0, Math.ceil((start - now) / 1000)) : 0;
  if (now && !seconds) return <span className="micro">{now < end ? "Summit in progress" : "DSS ’27 • BIT Mesra"}</span>;
  const parts = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];

  return (
    <div className="countdown" role="timer" aria-label="Time to the summit">
      <span className="micro">Summit starts in</span>
      {parts.map((value, i) => (
        <span key={units[i]}><b className="display">{now ? String(value).padStart(2, "0") : "--"}</b>{units[i]}</span>
      ))}
    </div>
  );
}

export default function HeroReveal({ onPause, live }: { onPause: (value: boolean) => void; live: boolean }) {
  const [paused, setPaused] = useState(false);

  return (
    <section className="hero" aria-labelledby="summit-title">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-meta micro"><span>22–24 Jan 2027</span><span>BIT Mesra, Ranchi</span></p>
          <h1 id="summit-title" aria-label={HERO.headline}>
            <span>Data Science</span>
            <span>Summit <em className="display">&apos;27</em></span>
          </h1>
          <p className="hero-intro">The flagship event of the Society for Data Science, BIT Mesra.</p>
          <div className="hero-links">
            <a className="button" href="#about">Explore the summit <Pixel name="right" /></a>
            <Link className="text-link" href="/events">View events <Pixel name="arrow" size={16} /></Link>
          </div>
        </div>
      </div>
      <div className="hero-foot">
        <Countdown />
        <a className="scroll-cue micro" href="#about"><Pixel name="right" size={18} />Scroll</a>
        <div className="scene-actions">
          <span className="micro">Theme <b>/</b> Pixel</span>
          {live && <button className="icon-button" aria-label={paused ? "Play animation" : "Pause animation"} onClick={() => { onPause(!paused); setPaused(!paused); }}><Pixel name={paused ? "play" : "pause"} size={14} /></button>}
        </div>
      </div>
    </section>
  );
}
