"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { PARTNERS } from "@/content/site";
import { useMarquee } from "@/hooks/useMarquee";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const logos: Record<string, string> = {
  "ADROSONIC": "adrosonic.png",
  "AIMERZ.ai": "aimerz.webp",
  "VMWARE": "vmware.svg",
  "JETBRAINS": "jetbrains.svg",
  "GEEKSFORGEEKS": "gfg.svg",
  "UNSTOP": "unstop-brand.svg",
  "CODING NINJAS": "coding.svg",
  "BALSAMIQ": "balsamiq-mark.svg",
  "TASKADE": "taskade.svg",
  "PHOENIX GLOBAL": "phoenix.png",
  "FLOXUS": "floxus.png",
  "GIVE MY CERTIFICATE": "givemycertificate.png"
};

// Remaining marks from the supplied brochure, page 15.
const marks: Record<string, [number, number, number, number]> = {
  FOXMULA: [109, 336, 303, 70],
  TMLC: [141, 943, 86, 103],
  MINDYOURLOGIC: [274, 730, 162, 166],
  FOREIGNADMITS: [274, 909, 224, 115],
  DPHI: [537, 984, 42, 40],
  "CODE WARRIORS": [450, 554, 121, 118],
  "DEVS DUNGEON": [105, 549, 145, 163],
  INMOVIDU: [603, 811, 136, 49],
  "NERD FOR TECH": [552, 1080, 89, 48],
};

const lightBackdrops = new Set(["FOXMULA", "TMLC", "FOREIGNADMITS", "CODE WARRIORS", "INMOVIDU"]);

function PartnerMark({ name }: { name: string }) {
  if (logos[name]) {
    return <span aria-hidden="true" className="partner-mark" data-brand={name}>
      <span className="partner-logo" style={{ backgroundImage: `url("/images/partners/${logos[name]}")` }} />
    </span>;
  }
  const box = marks[name];
  if (!box) return null;
  const [x, y, w, h] = box;
  const scale = Math.min(124 / w, 48 / h);
  return (
    <span aria-hidden="true" className="partner-mark" data-light={lightBackdrops.has(name)} data-brand={name}>
      <span style={{
        width: w * scale, height: h * scale,
        backgroundSize: `${827 * scale}px ${3509 / 3 * scale}px`,
        backgroundPosition: `-${x * scale}px -${y * scale}px`,
      }} />
    </span>
  );
}

function PartnerRow({ reverse, paused }: { reverse: boolean; paused: boolean }) {
  const reduced = useReducedMotion();
  const row = useMarquee(reverse ? -36 : 36, paused || reduced);
  const partners = PARTNERS.previous.filter((_, i) => i % 2 === Number(reverse));

  return (
    <div className="partner-row" ref={row} role="list">
      {(reduced ? partners : [...partners, ...partners]).map((partner, i) => (
        <div key={i} className="partner-name" role="listitem" aria-hidden={i >= partners.length || undefined}>
          <PartnerMark name={partner.status} />
          <span className="sr-only">{partner.status}</span>
        </div>
      ))}
    </div>
  );
}

export default function PartnerCarousel() {
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  return (
    <section className="partners" aria-labelledby="partners-title">
      {/* Use the brochure's paper brightness as a transparency mask. */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
        <filter id="partner-paper" colorInterpolationFilters="sRGB">
          <feColorMatrix values="
            .75 0 0 0 .46
            0 .75 0 0 .46
            0 0 .75 0 .46
            -.62 -2.1 -.22 2.84 0" />
        </filter>
      </svg>
      <header>
        <h3 id="partners-title">Past sponsors &amp; partners</h3>
        {!reduced && (
          <button type="button" onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play sponsor marquee" : "Pause sponsor marquee"}>
            {paused ? <Play size={14} /> : <Pause size={14} />}
            {paused ? "Play" : "Pause"}
          </button>
        )}
      </header>
      <PartnerRow reverse={false} paused={paused} />
      <PartnerRow reverse paused={paused} />
    </section>
  );
}
