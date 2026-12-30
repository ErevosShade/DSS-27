"use client";

import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { FAQS, FAQ_TITLE } from "@/content/site";

export default function Faq() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section className="faq" id="faqs" aria-labelledby="faq-title">
      <header className="faq-intro">
        <h2 id="faq-title">{FAQ_TITLE}</h2>
        <a href="/contact">Ask the team <ArrowUpRight size={16} aria-hidden="true" /></a>
      </header>
      <div className="faq-questions">
        {FAQS.map(([question, answer], index) => {
          const open = index === active;
          return (
            <div key={question} className="faq-item">
              <h3>
                <button type="button" aria-expanded={open} aria-controls={`answer-${index}`}
                  onClick={() => setActive(open ? null : index)}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  {question}
                  <Plus size={20} aria-hidden="true" />
                </button>
              </h3>
              <div className="faq-answer" id={`answer-${index}`} aria-hidden={!open}>
                <div><p>{answer}</p></div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
