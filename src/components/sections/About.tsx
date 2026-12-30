"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { attachCampusMorph } from "@/lib/campusMorph";
import Image from "next/image";
import PartnerCarousel from "@/components/panels/PartnerCarousel";
import PixelAutomata from "@/components/panels/PixelAutomata";
import { REVEAL, STATEMENT } from "@/content/site";

export default function About() {
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (track.current && !reduced) return attachCampusMorph(track.current);
  }, [reduced]);

  return (
    <section className="campus" id="about" aria-labelledby="campus-title">
      <div ref={track} className="campus-track">
        <div className="campus-pin">
          {!reduced && <div className="campus-trail" aria-hidden="true"><PixelAutomata /></div>}
          <div className="campus-motto" aria-hidden="true">
            <div>{STATEMENT.one}<span>{STATEMENT.word}</span></div>
            <div className="campus-source"><span>{STATEMENT.infinite}</span> {STATEMENT.last}.</div>
          </div>
          <canvas className="campus-particles" aria-hidden="true" />
          <div className="campus-layout">
            <div className="campus-copy">
              <p className="label-text">{REVEAL.date}</p>
              <h2 id="campus-title">Three days at <span>BIT Mesra.</span></h2>
              <p>The Society for Data Science brings students, researchers and engineers to Ranchi for DSS&rsquo;27. Spend a day building at Hack &amp; Forge, go head-to-head in Coder&rsquo;s Cup or ask a question during a live Q&A.</p>
              <a href="#events">Explore the lineup <span aria-hidden="true">&darr;</span></a>
            </div>
            <div className="campus-view">
              <Image src="/images/bit-mesra-hero.png" alt="Illustration of the BIT Mesra campus in Ranchi" fill sizes="(max-width: 760px) 100vw, 55vw" />
            </div>
          </div>
        </div>
      </div>
      <PartnerCarousel />
    </section>
  );
}
