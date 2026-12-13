import Image from "next/image";
import { WordsAppear } from "@/components/effects/Reveal";
import LinesAppear from "@/components/effects/LinesAppear";
import { TESTIMONIALS, TESTIMONIALS_TITLE } from "@/content/site";

const ACCENTS = ["#3b5bd9", "#f5c518", "#e0492a"];
const ITEMS = TESTIMONIALS.map((t, i) => ({ ...t, accent: ACCENTS[i] }));

export default function Testimonials() {
  return (
    <section className="testi" id="testimonials">
      <header className="testi-head">
        <WordsAppear text={TESTIMONIALS_TITLE} className="section-title" />
      </header>
      <div className="testi-cards">
        {ITEMS.map((t, i) => (
          <div key={t.name} style={{ display: "contents" }}>
            {i > 0 && <div className="testi-line" />}
            <article className="testi-card">
              <span className="testi-accent" style={{ background: t.accent }} />
              <LinesAppear text={t.quote} className="testi-quote" />
              <div className="testi-photo">
                <Image src={t.photo} alt={t.alt} fill sizes="(max-width: 810px) 100vw, 33vw" style={{ objectPosition: "center 20%" }} />
              </div>
              <div className="testi-meta">
                <p className="testi-name">{t.name}</p>
                <p className="testi-role">{t.role}</p>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
