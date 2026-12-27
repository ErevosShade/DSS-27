"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Pixel } from "@/components/icons/Pixel";
import { SOCIETY } from "@/content/site";

export default function Society() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: root, offset: ["start end", "end start"] });
  const zoom = useTransform(scrollYProgress, [0, .68], [1.23, 1]);
  const drift = useTransform(scrollYProgress, [0, .72], ["12%", "-8%"]);

  return (
    <section ref={root} className="society section" id="society" aria-labelledby="society-title">
      <div className="wrap organizer">
        <div>
          <p className="eyebrow">02 / The organizers</p>
          <h2 className="heading" id="society-title">{SOCIETY.name}</h2>
        </div>
        <div>
          <p className="body-copy">{SOCIETY.intro}</p>
          <p className="body-copy">{SOCIETY.body}</p>
          <Link className="text-link" href="/contact">Contact SDS <Pixel name="arrow" size={16} /></Link>
        </div>
      </div>
      <div className="team">
        <motion.div style={reduced ? undefined : { scale: zoom }}>
          <Image src="/pixel/sds-team.webp" width={1850} height={560} alt="Members of the Society for Data Science at BIT Mesra" />
        </motion.div>
      </div>
      <motion.div aria-hidden="true" className="ribbon" style={reduced ? undefined : { x: drift }}>
        {Array.from({ length: 3 }, (_, i) => <span key={i}>Data <i />Design <i />Discovery <i /></span>)}
      </motion.div>
    </section>
  );
}
