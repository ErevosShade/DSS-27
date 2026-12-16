"use client";

import { useEffect, useRef, useState } from "react";
import FluidMaskReveal from "@/components/ui/FluidMaskReveal";
import { prefersReducedMotion } from "@/lib/motion";

export default function HeroAeterna() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setProgress(1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / total));
      setProgress(p);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={sectionRef} style={{ position: "relative", height: "240vh", background: "#0c0c0c" }}>
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          width: "100%",
          overflow: "hidden",
        }}
      >
        <h1
          style={{
            position: "absolute",
            width: "1px",
            height: "1px",
            overflow: "hidden",
            clip: "rect(0, 0, 0, 0)",
            whiteSpace: "nowrap",
          }}
        >
          Data Science Summit 2027
        </h1>
        <FluidMaskReveal
          videoSrc="/videos/hero-reveal.mp4"
          poster="/images/hero-contora-texture.jpg"
          background="#0c0c0c"
          maskText="Data Science Summit 2027"
          scrollProgress={progress}
          fluidStrength={0.12}
          fluidRadius={0.28}
          fluidWave={0.65}
          chromaticSplit={0.8}
        />
      </div>
    </div>
  );
}
