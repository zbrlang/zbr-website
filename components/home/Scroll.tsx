"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Scroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (document.querySelector(".home .windows")) {
        gsap.fromTo(".win.code", { rotateY: 18, rotateX: 12 }, { rotateY: 0, rotateX: 0, ease: "none", scrollTrigger: { trigger: ".windows", start: "top bottom", end: "top 25%", scrub: true } });
        gsap.fromTo(".win.chat", { rotateY: -18, rotateX: 12 }, { rotateY: 0, rotateX: 0, ease: "none", scrollTrigger: { trigger: ".windows", start: "top bottom", end: "top 25%", scrub: true } });

        gsap.fromTo(".manifesto .w", { opacity: 0.12, y: 14 }, { opacity: 1, y: 0, stagger: 0.1, ease: "none",
          scrollTrigger: { trigger: ".manifesto", start: "top 75%", end: "bottom 75%", scrub: true } });
      }

      gsap.utils.toArray<HTMLElement>("[data-wipe]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(50% 50% 50% 50%)", scale: 1.15 }, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, ease: "none",
          scrollTrigger: { trigger: el, start: "top 95%", end: "top 35%", scrub: 0.5 } });
      });

      gsap.utils.toArray<HTMLElement>(".invert").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(0% 12% 0% 12%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "top 20%", scrub: true } });
      });
    });

    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".home [data-rise]").forEach((el) => io.observe(el));

    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    const ro = new ResizeObserver(() => refresh());
    ro.observe(document.querySelector(".home")!);
    return () => { io.disconnect(); ro.disconnect(); mm.revert(); };
  }, []);
  return null;
}
