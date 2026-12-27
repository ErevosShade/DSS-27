"use client";

import { useState } from "react";
import { PASSES } from "@/content/site";
import { Pixel } from "@/components/icons/Pixel";

const [hunt, build, quiz] = PASSES.plans;
const plot = {
  ...build,
  name: build.earlyName,
  price: build.earlyPrice,
  description: build.earlyDescription,
  features: build.earlyFeatures,
};

export default function Passes() {
  const [early, setEarly] = useState(false);
  return (
    <section className="section archive" id="past-competitions" aria-labelledby="archive-title">
      <div className="wrap">
        <div className="section-top">
          <div>
            <p className="eyebrow">DSS archive / Past editions</p>
            <h2 className="heading" id="archive-title">{PASSES.title}</h2>
          </div>
          <div role="group" aria-label="Select summit edition" className="filters">
            {[PASSES.toggleOff, PASSES.toggleOn].map((edition, i) => (
              <button type="button" key={edition} aria-pressed={early === Boolean(i)} onClick={() => setEarly(Boolean(i))}>{edition}</button>
            ))}
          </div>
        </div>
        <p className="body-copy">{PASSES.sub}</p>
        <div className="archive-grid" aria-live="polite">
          {(early ? [plot, hunt] : [build, quiz]).map((plan) => (
            <article key={plan.name}>
              <div className="legacy-metric"><strong>{plan.price}</strong><span className="micro">{plan.period}</span></div>
              <div>
                <h3>{plan.name}</h3>
                <p>{plan.description}</p>
                <ul>{plan.features?.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
        <a className="text-link" href="#events">{build.button}<Pixel name="right" /></a>
      </div>
    </section>
  );
}
