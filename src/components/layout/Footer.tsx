import { ReplayIntro } from "./Preloader";
import Link from "next/link";
import { Pixel } from "@/components/icons/Pixel";
import { FOOTER } from "@/content/site";
import { Brand } from "./Nav";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <div className="foot-main">
          <div>
            <Brand />
            <p>Data Science Summit 2027<br />Organized by the Society for Data Science<br />{FOOTER.address}</p>
          </div>
          <nav aria-label="Footer">
            <h2 className="micro">Summit</h2>
            <Link href="/#about">About DSS</Link>
            <Link href="/events">Events</Link>
            <Link href="/events#schedule">Schedule</Link>
            <Link href="/voices">Voices</Link>
          </nav>
          <nav aria-label="Resources">
            <h2 className="micro">Resources</h2>
            <Link id="past-competitions" href="/events#past-competitions">Past competitions</Link>
            <Link href="/#faqs">FAQs</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/contact#partnerships">Partner with DSS</Link>
            <ReplayIntro />
          </nav>
          <div>
            <h2 className="micro">Connect</h2>
            <a href={FOOTER.contact.href}>{FOOTER.email}</a>
            {FOOTER.socials.map(({ href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer">{label} <Pixel name="arrow" size={13} /></a>
            ))}
          </div>
        </div>
        <div className="foot-end micro">
          <span>{FOOTER.copyright}</span>
          <a href="#top">Back to top <Pixel name="right" size={16} /></a>
        </div>
      </div>
    </footer>
  );
}
