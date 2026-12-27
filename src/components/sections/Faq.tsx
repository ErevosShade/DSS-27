import Link from "next/link";
import HowItWorks from "./HowItWorks";
import { FAQS, FAQ_TITLE } from "@/content/site";
import { Pixel } from "@/components/icons/Pixel";

export default function Faq() {
  return (
    <section className="wrap section faq" id="faqs" aria-labelledby="faq-title">
      <div>
        <p className="eyebrow">05 / FAQs</p>
        <h2 className="heading" id="faq-title">{FAQ_TITLE}</h2>
        <Link className="text-link" href="/contact">Contact the team <Pixel name="arrow" size={16} /></Link>
      </div>
      <div className="questions">
        <HowItWorks />
        {FAQS.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}<Pixel name="plus" size={19} /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
