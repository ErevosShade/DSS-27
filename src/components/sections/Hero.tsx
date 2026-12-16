import HeroCountdown from "@/components/hero/HeroCountdown";
import ProgressLine from "@/components/hero/ProgressLine";
import InfoRows from "@/components/hero/InfoRows";
import PixelHover from "@/components/effects/PixelHover";
import { PixelArrow } from "@/components/icons/Icons";
import { HERO } from "@/content/site";

/* Contora-inspired editorial split Hero adapted to DSS-27. */
export default function Hero() {
  return (
    <div className="hero-pin">
      <div className="dots" aria-hidden="true" />
      <div className="nav-spacer" aria-hidden="true" />
      <section className="hero">
        <div className="hero-top" style={{ gridTemplateColumns: "1.25fr 0.75fr" }}>
          <div className="headline-cell">
            <p className="label-text hero-kicker">
              <span className="hero-kicker-sq" />
              {HERO.kicker}
            </p>
            <h1>{HERO.headline}</h1>
            <p className="intro">{HERO.intro}</p>
            <div className="ctas">
              <PixelHover href="/events" className="cta cta-primary" fill="#f2f2f0" hoverText="#0c0c0c">
                {HERO.primary.label}
              </PixelHover>
              <PixelHover href="/events/hack-and-forge" className="cta cta-secondary" fill="#e0492a" hoverText="#fff">
                Hack &amp; Forge
              </PixelHover>
            </div>
          </div>

          <div
            className="terminal-cell"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "28px",
              gap: "20px",
              background: "#141412",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "var(--mono)", fontSize: "11px", letterSpacing: "0.12em", color: "var(--dots)" }}>
              <span>SUMMIT // DOSSIER</span>
              <span style={{ color: "var(--lime)" }}>● BIT MESRA</span>
            </div>

            <div className="hero-stats" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", padding: "20px 0" }}>
              {HERO.stats.map(([v, l]) => (
                <div key={l} className="hero-stat">
                  <p className="hero-stat-value">{v}</p>
                  <p className="label-text">{l}</p>
                </div>
              ))}
            </div>

            <HeroCountdown />
          </div>
        </div>

        <ProgressLine />

        <div className="hero-bottom" style={{ gridTemplateColumns: "1fr auto" }}>
          <div className="info-cell" style={{ borderRight: "1px solid var(--line)" }}>
            <InfoRows />
          </div>
          <div className="cue-cell" style={{ minWidth: "120px" }}>
            {[0, 0.22, 0.44].map((d) => (
              <span key={d} className="cue-arrow" style={{ animationDelay: `${d}s` }}>
                <PixelArrow color="#e0492a" down />
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
