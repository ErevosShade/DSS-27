import Link from "next/link";
import PixelPaint from "@/components/effects/PixelPaint";
import { Pixel } from "@/components/icons/Pixel";
import { CTA, FOOTER } from "@/content/site";

export default function CallToAction() {
  return (
    <section className="closing">
      <div className="wrap">
        <h2 className="heading">{CTA.headline}</h2>
        <p className="body-copy">{CTA.body}</p>
        <div>
          <a className="button" href={CTA.primary.href}>{CTA.primary.label}<Pixel name="right" /></a>
          <Link className="text-link" href="/contact">{CTA.secondary.label}<Pixel name="arrow" /></Link>
        </div>
      </div>
      <div className="closing-mark" aria-hidden="true">
        <PixelPaint paint="#090909" lines="#ffffff" linesOpacity={12}
          colors={["#c5ff41", "#f2f2eb", "#c5ff41"]} cellSize={21} brush={2} growth={1}
          trail={.995} seed={27} resetWhenHidden textSelector=".closing-word" />
        <div className="display closing-word">{FOOTER.wordmark}</div>
      </div>
    </section>
  );
}
