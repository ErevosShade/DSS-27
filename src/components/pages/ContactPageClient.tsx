"use client";

import { useState, type FormEvent } from "react";
import { Pixel } from "@/components/icons/Pixel";
import { FOOTER, PARTNERS } from "@/content/site";

const topics = ["Sponsorship", "Speaking", "Registrations", "General"];
const contacts = [
  { name: "Vedant Pasari", phone: "7488775047" },
  { name: "Aditi Kumari", phone: "9835274907" },
  { name: "Vatsalya Brahmatmaj", phone: "8235168840" },
];

export default function ContactPageClient() {
  const [topic, setTopic] = useState("General");
  const [prepared, setPrepared] = useState(false);

  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`[DSS '27 · ${topic.toUpperCase()}] Inquiry from ${data.get("name")}`);
    const body = encodeURIComponent(
      `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nTopic: ${topic.toUpperCase()}\n\n${data.get("message")}`
    );
    window.location.href = `mailto:${FOOTER.email}?subject=${subject}&body=${body}`;
    setPrepared(true);
  }

  return (
    <div className="wrap inner-page two-col contact">
      <section>
        <p className="eyebrow">Society for Data Science / BIT Mesra</p>
        <h1 className="heading">Contact<span>.</span></h1>
        <p className="body-copy">Reach the organizing team about sponsorships, speaker invitations, registration or campus logistics.</p>
        <div className="contact-info">
          <div>
            <h2 className="micro">Official email</h2>
            <a href={FOOTER.contact.href}>{FOOTER.email}<Pixel name="arrow" /></a>
          </div>
          <div>
            <h2 className="micro">Campus venue</h2>
            <p>Birla Institute of Technology, Mesra<br />Ranchi, Jharkhand, India</p>
          </div>
          <div>
            <h2 className="micro">Student points of contact</h2>
            {contacts.map(({ name, phone }) => <a key={phone} href={`tel:+91${phone}`}>{name}<span>{phone}</span></a>)}
          </div>
          <div>
            <h2 className="micro">Official channels</h2>
            {FOOTER.socials.map(({ href, label }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label}<Pixel name="arrow" /></a>)}
          </div>
        </div>
        <details className="partnerships">
          <summary>2027 partners <Pixel name="plus" /></summary>
          <ul id="partnerships">
            {PARTNERS.slots.map(({ tier, status }) => <li key={tier} className="micro">{tier}<span>{status}</span></li>)}
          </ul>
          <a href="#inquiry" className="text-link" onClick={() => setTopic("Sponsorship")}>Partner with DSS <Pixel name="arrow" /></a>
        </details>
      </section>
      <form className="form" id="inquiry" onSubmit={prepare} onChange={() => setPrepared(false)}>
        <h2>Write to SDS</h2>
        <p>Prepare a draft, then send it in your email app.</p>
        <fieldset>
          <legend>Select topic</legend>
          <div className="filters">
            {topics.map((item) => (
              <button key={item} type="button" aria-pressed={topic === item} onClick={() => { setTopic(item); setPrepared(false); }}>{item}</button>
            ))}
          </div>
        </fieldset>
        <label>Your name<input name="name" autoComplete="name" required pattern=".*\S.*" placeholder="Enter your full name" /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@domain.com" /></label>
        <label>Message<textarea name="message" required placeholder="Write your inquiry for SDS BIT Mesra..." rows={5} /></label>
        <button type="submit" className="button">Open email draft <Pixel name="arrow" /></button>
        <div role="status">{prepared && <p>Draft prepared for {FOOTER.email}. Complete sending in your email app.</p>}</div>
      </form>
    </div>
  );
}
