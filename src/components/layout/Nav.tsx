"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Pixel } from "@/components/icons/Pixel";
import { NAV, HERO } from "@/content/site";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Data Science Summit 2027 home">
      <Image src="/pixel/mark.svg" width={51} height={32} alt="" />
      <span>Society for Data Science<br />BIT Mesra</span>
    </Link>
  );
}

export default function Nav() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32);
    const resize = () => {
      if (window.innerWidth > 960) menu.current?.close();
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const links = Object.values(NAV).map(({ label, href }) => (
    <Link key={label} href={href} aria-current={pathname === href ? "page" : undefined}
      onClick={() => menu.current?.close()}>
      {label}
    </Link>
  ));

  return (
    <header className={`site-header ${scrolled || pathname !== "/" ? "is-solid" : ""}`}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="nav-inner">
        <Brand />
        <nav className="nav-links" aria-label="Main">{links}</nav>
        <div className="nav-actions">
          <Link href={HERO.primary.href} className="button small">{HERO.primary.label}<Pixel name="arrow" /></Link>
          <button className="menu-toggle" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu"
            onClick={() => { menu.current?.showModal(); setOpen(true); }}>
            <Pixel name="menu" size={23} />
          </button>
        </div>
      </div>
      <dialog id="mobile-menu" aria-label="Menu" ref={menu} onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === e.currentTarget) menu.current?.close(); }}>
        <div className="menu-inner">
          <div className="menu-head">
            <span className="display">DSS &apos;27</span>
            <button aria-label="Close menu" onClick={() => menu.current?.close()}><Pixel name="plus" size={28} /></button>
          </div>
          <nav aria-label="Mobile">
            <Link href="/" onClick={() => menu.current?.close()}>Home</Link>
            {links}
          </nav>
          <Link className="button" href="/events" onClick={() => menu.current?.close()}>Register <Pixel name="arrow" /></Link>
        </div>
      </dialog>
    </header>
  );
}
