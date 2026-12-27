"use client";

import Image from "next/image";
import { Pixel } from "@/components/icons/Pixel";
import type { SpeakerVoice } from "@/lib/data/types";

export default function VoicesSpotlightCarousel({ speakers, index, select }: {
  speakers: SpeakerVoice[];
  index: number;
  select: (index: number) => void;
}) {
  const current = speakers[index];
  if (!current) return null;
  return (
    <section className="spotlight" aria-label="Featured speakers" id="spotlight">
      <Image src={current.photo} alt={current.alt} width={420} height={462} key={current.photo} />
      <div className="spotlight-body">
        <div className="spotlight-nav">
          <span className="micro">Spotlight / {String(index + 1).padStart(2, "0")} of {speakers.length}</span>
          <div className="controls">
            <button className="icon-button prev" onClick={() => select((index + speakers.length - 1) % speakers.length)} aria-label="Previous speaker"><Pixel name="right" /></button>
            <button className="icon-button" onClick={() => select((index + 1) % speakers.length)} aria-label="Next speaker"><Pixel name="right" /></button>
          </div>
        </div>
        <div aria-live="polite">
          <h2 key={current.name}>{current.name}</h2>
          <p>{current.role}</p>
          <p className="body-copy">{current.quote}</p>
        </div>
        <div className="spotlight-picker">
          {speakers.map((speaker, i) => (
            <button key={speaker.id} onClick={() => select(i)} aria-label={`Show ${speaker.name}`} aria-pressed={index === i} />
          ))}
        </div>
      </div>
    </section>
  );
}
