"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const SECTIONS = [["demo", "Demo"], ["about", "About"], ["features", "Features"], ["start", "Quick start"], ["try", "Try it"], ["engine", "Engine"], ["functions", "Functions"], ["triggers", "Triggers"], ["editors", "Editors"], ["faq", "FAQ"]];

export default function Nav({ home = false }: { home?: boolean }) {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const wide = window.matchMedia("(min-width: 901px)");
    const widened = () => { if (wide.matches) setOpen(false); };
    document.addEventListener("keydown", close);
    wide.addEventListener("change", widened);
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
      document.removeEventListener("keydown", close);
      wide.removeEventListener("change", widened);
    };
  }, [open]);

  useEffect(() => {
    if (!home) return;
    const onScroll = () => {
      let current = "";
      for (const [id] of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);

  useEffect(() => {
    const jump = (e: MouseEvent) => {
      const link = (e.target as Element).closest('a[href^="#"]');
      if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const id = link.getAttribute("href")!.slice(1);
      e.preventDefault();
      if (id === "top") window.scrollTo({ top: 0 });
      else document.getElementById(id)?.scrollIntoView();
    };
    document.addEventListener("click", jump);
    return () => document.removeEventListener("click", jump);
  }, []);

  useEffect(() => {
    const link = document.querySelector<HTMLElement>(`.nav a[href="#${active}"]`);
    const rail = link?.parentElement;
    if (link && rail) rail.scrollTo({ left: link.offsetLeft - (rail.clientWidth - link.offsetWidth) / 2 });
  }, [active]);

  const brand = (
    <>
      <Image src="/images/zbr-icon.png" alt="" width={26} height={26} />
      ZBR
    </>
  );

  return (
    <nav className={home ? "nav jump" : "nav"} aria-label="Main">
      {home ? <a href="#top" className="brand">{brand}</a> : <Link href="/" className="brand">{brand}</Link>}
      <button className="burger" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        <i /><i /><i />
      </button>
      <div id="menu" className={open ? "menu open" : "menu"} onClick={() => setOpen(false)}>
        {home ? (
          SECTIONS.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>{label}</a>
          ))
        ) : (
          <>
            <a href="https://app.zbrlang.tech">Webapp</a>
            <Link href="/extensions">Extensions</Link>
            <a href="https://github.com/zbrlang">GitHub</a>
            <Link href="/docs" className="cta">Get started</Link>
          </>
        )}
      </div>
    </nav>
  );
}
