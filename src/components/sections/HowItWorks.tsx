import Link from "next/link";
import { Pixel } from "@/components/icons/Pixel";
import { STEPS } from "@/content/site";

export default function HowItWorks() {
  return (
    <details>
      <summary id="how-it-works">How do I take part?<Pixel name="plus" size={19} /></summary>
      <ol className="step-list" id="pricing">
        {STEPS.map(({ title, body }, i) => (
          <li key={title} id={`hiw-step-${i + 1}`}>
            <span className="display">0{i + 1}</span>
            <div><h3>{title}</h3><p>{body}</p></div>
          </li>
        ))}
      </ol>
      <Link className="text-link" href="/events#schedule">Three-day schedule <Pixel name="arrow" /></Link>
    </details>
  );
}
