"use client";

import { useEffect, useState } from "react";
import Portrait from "@/components/ui/Portrait";
import VoicesSpotlightCarousel from "@/components/ui/VoicesSpotlightCarousel";
import type { SpeakerVoice, VoiceGroup } from "@/lib/data/types";

const filters = {
  ALL: "All voices",
  FOUNDERS: "Founders & execs",
  LEADERS: "AI & ML leads",
  EDUCATORS: "Educators & authors",
} as const;

export default function VoicesPageClient({ initialVoices }: { initialVoices: SpeakerVoice[] }) {
  const [filter, setFilter] = useState<"ALL" | VoiceGroup>("ALL");
  const [index, setIndex] = useState(0);
  const visible = initialVoices.filter((speaker) => filter === "ALL" || speaker.group === filter);

  useEffect(() => {
    function sync() {
      const i = Number(window.location.hash.match(/^#speaker-(\d+)$/)?.[1]) - 1;
      if (initialVoices[i]) setIndex(i);
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [initialVoices]);

  const select = (i: number) => {
    setIndex(i);
    window.history.replaceState(null, "", `#speaker-${i+1}`);
  };

  return (
    <div className="wrap inner-page">
      <header className="page-intro">
        <p className="eyebrow">DSS Archive / Past speakers</p>
        <h1 className="heading">Voices from DSS<span>.</span></h1>
        <p className="body-copy">Founders, principal engineers, Kaggle Grandmasters and educators who have taken the Data Science Summit stage at BIT Mesra.</p>
      </header>
      <VoicesSpotlightCarousel speakers={initialVoices} index={index} select={select} />
      <div className="filter-bar">
        <div className="filters" role="group" aria-label="Filter speakers">
          {(Object.keys(filters) as (keyof typeof filters)[]).map((key) => (
            <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>{filters[key]}</button>
          ))}
        </div>
        <span aria-live="polite" className="micro">{visible.length} / {initialVoices.length} speakers</span>
      </div>
      <div className="speaker-grid">
        {visible.map((speaker) => (
          <button key={speaker.id} className="speaker-card" onClick={() => {
            select(initialVoices.indexOf(speaker));
            document.getElementById("spotlight")?.scrollIntoView();
          }}>
            <Portrait photo={speaker.photo} alt={speaker.alt} />
            <span className="speaker-title">{speaker.name}</span>
            <span className="speaker-role">{speaker.role}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
