"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pixel } from "@/components/icons/Pixel";
import { FOOTER } from "@/content/site";
import type { EventDossier } from "@/lib/data/types";

export default function EventDetailClient({ event }: { event: EventDossier }) {
  const [preview, setPreview] = useState<{ name: string; email: string } | null>(null);

  function register(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setPreview({ name: String(form.get("name")), email: String(form.get("email")) });
  }

  return (
    <div className="wrap inner-page">
      <Link href="/events" className="text-link prev back-link"><Pixel name="right" /> All events</Link>
      <div className="two-col">
        <article className="detail">
          <p className="eyebrow">{event.num} / {event.tag}</p>
          <h1 className="heading">{event.title}</h1>
          <p className="body-copy">{event.description}</p>
          <dl>{event.specs.map(({ label, value }) => (
            <div key={label}><dt className="micro">{label}</dt><dd>{value}</dd></div>
          ))}</dl>
          <a className="text-link form-jump" href="#registration">Registration <Pixel name="down" size={14} /></a>
          <figure className="detail-poster">
            <Image src="/images/event-poster-placeholder.jpg" alt="" width={735} height={416} />
            <figcaption className="micro">{event.panelLabel} <span>{event.status}</span></figcaption>
          </figure>
        </article>
        <form className="form" id="registration" onSubmit={register} onChange={() => setPreview(null)}>
          <p className="eyebrow">{event.category === "LEGACY" ? "Past edition" : "DSS ’27"} / Preview</p>
          <h2>Registration</h2>
          <p>Preview only. This form does not save your details or reserve a place. For registration help, <a href={FOOTER.contact.href}>email SDS</a>.</p>
          <label>Participant / lead name<input name="name" autoComplete="name" required pattern=".*\S.*" placeholder="Enter your full name" /></label>
          <label>Email address<input type="email" name="email" autoComplete="email" required placeholder="you@domain.com" /></label>
          <label>Team name (optional)<input name="team" placeholder="Solo or team name" /></label>
          <label>Institute / organization<input name="college" autoComplete="organization" pattern=".*\S.*" required defaultValue="BIT Mesra" /></label>
          <button type="submit" className="button">Preview registration <Pixel name="right" /></button>
          <div role="status">{preview && <p>Preview ready for {preview.name} ({preview.email}) · {event.title}. No registration was sent.</p>}</div>
        </form>
      </div>
    </div>
  );
}
