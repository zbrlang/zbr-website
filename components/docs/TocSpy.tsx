"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function TocSpy() {
  const path = usePathname();
  useEffect(() => {
    const heads = Array.from(document.querySelectorAll<HTMLElement>(".docs article h2[id], .docs article h3[id]"));
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".docs .toc a, .docs .toc-small a"));
    if (!heads.length) return;
    const update = () => {
      let current = heads[0];
      for (const h of heads) if (h.getBoundingClientRect().top <= 120) current = h;
      if (scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = heads[heads.length - 1];
      for (const a of links) {
        const on = a.getAttribute("href") === `#${current.id}`;
        a.classList.toggle("on", on);
        const box = a.closest<HTMLElement>(".toc");
        if (on && box) {
          const r = a.getBoundingClientRect(), b = box.getBoundingClientRect();
          if (r.top < b.top || r.bottom > b.bottom) box.scrollTop += r.top - b.top - box.clientHeight / 2;
        }
      }
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, [path]);
  return null;
}
