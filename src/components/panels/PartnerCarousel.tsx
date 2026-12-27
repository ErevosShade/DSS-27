"use client";

import { useState } from "react";
import { Pixel } from "@/components/icons/Pixel";
import { PARTNERS } from "@/content/site";

export default function PartnerCarousel() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="partners" aria-labelledby="sponsors-title">
      <h2 className="eyebrow" id="sponsors-title">{PARTNERS.previousLabel}</h2>
      <div className="sponsor-rail" tabIndex={0} role="region" aria-label="Previous DSS sponsors">
        <div className="sponsor-track" data-paused={paused}>
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} aria-hidden={duplicate || undefined}>
              {PARTNERS.previous.map(({ status, tier }) => (
                <li key={status} title={tier}>{status}<span className="sr-only">, {tier}</span></li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button type="button" className="icon-button" onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play sponsor marquee" : "Pause sponsor marquee"}>
        <Pixel name={paused ? "play" : "pause"} size={13} />
      </button>
    </section>
  );
}
