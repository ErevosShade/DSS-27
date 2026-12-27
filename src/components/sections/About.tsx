import Image from "next/image";
import { HERO, STATEMENT } from "@/content/site";
import { Pixel } from "@/components/icons/Pixel";

export default function About() {
  return (
    <section className="about" aria-labelledby="about-title">
      <div className="campus">
        <Image src="/images/bit-mesra-hero.png" width={1344} height={756} alt="The main building and gardens of BIT Mesra" />
      </div>
      <div className="wrap about-copy">
        <p className="eyebrow">01 / The summit</p>
        <h2 className="heading" id="about-title">
          {STATEMENT.one}{STATEMENT.word}<br /><span>{STATEMENT.infinite} {STATEMENT.last}.</span>
        </h2>
        <p className="body-copy">{HERO.intro}</p>
        <p className="body-copy">{STATEMENT.about}</p>
        <a className="text-link" href="#society">Meet the organizers <Pixel name="right" /></a>
      </div>
    </section>
  );
}
