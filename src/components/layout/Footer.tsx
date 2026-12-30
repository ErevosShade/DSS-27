import PixelHover from "@/components/effects/PixelHover";
import PixelPaint from "@/components/effects/PixelPaint";
import { PixelArrow } from "@/components/icons/Icons";
import { FOOTER } from "@/content/site";

export default function Footer() {
  return (
    <footer className="ft" id="contact">
      <div className="ft-main">
        <div className="ft-brand">
          <p className="ft-tagline">{FOOTER.tagline}</p>
          <a href={FOOTER.contact.href} className="ft-mail">{FOOTER.email}</a>
          <p className="ft-address">{FOOTER.address}</p>
        </div>
        <nav aria-label="Footer" className="ft-nav">
          {[...FOOTER.pages, ...FOOTER.resources, { label: "Contact", href: "/contact" }].map(({ label, href }) => (
            <PixelHover key={label} href={href.startsWith("#") ? `/${href}` : href}
              className="ft-link" fill="#e0492a" hoverText="#fff"
              after={<PixelArrow color="currentColor" className="ft-arrow" />}>
              {label}
            </PixelHover>
          ))}
        </nav>
      </div>
      <div className="ft-wordmark">
        <PixelPaint
          paint="#0c0c0c"
          lines="#33332a"
          linesOpacity={20}
          colors={["#3b5bd9", "#d8ff00", "#f5c518", "#e0492a"]}
          cellSize={24}
          brush={2}
          growth={1}
          trail={0.995}
          seed={3}
          resetWhenHidden
          textSelector=".ft-word"
        />
        <p className="ft-word">{FOOTER.wordmark}</p>
      </div>
      <div className="ft-bottom">
        <p>{FOOTER.copyright}</p>
        <p>
          {FOOTER.socials.map((s, i) => (
            <span key={s.label}>
              {i > 0 && " · "}
              <a href={s.href} className="ft-mail" target="_blank" rel="noreferrer">
                {s.label}
              </a>
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
