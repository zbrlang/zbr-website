"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Flip } from "./Fx";

type Fn = { name: string; url: string; category: string };

export default function Toolkit({ functions }: { functions: Fn[] }) {
  const categories = useMemo(() => Array.from(new Set(functions.map((f) => f.category))).sort(), [functions]);
  const [picked, setPicked] = useState("embeds");
  const [query, setQuery] = useState("");
  const globe = useRef<HTMLDivElement>(null);
  const tags = useRef<(HTMLButtonElement | null)[]>([]);
  const spin = useRef({ x: -0.2, y: 0, vx: 0.0009, vy: 0.0035, drag: false, hover: false, moved: 0 });

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = categories.length;
    const base = categories.map((_, i) => {
      const y = 1 - ((i + 0.5) / n) * 2, r = Math.sqrt(1 - y * y), a = i * 2.39996;
      return [Math.cos(a) * r, y, Math.sin(a) * r];
    });
    let raf = 0;
    const frame = () => {
      const s = spin.current;
      if (!s.drag && !s.hover && !still) {
        s.x += s.vx; s.y += s.vy;
        s.vy += (0.0035 - s.vy) * 0.02; s.vx *= 0.97;
      }
      const R = (globe.current?.clientWidth ?? 500) * 0.42;
      base.forEach(([px, py, pz], i) => {
        const x1 = px * Math.cos(s.y) + pz * Math.sin(s.y), z1 = -px * Math.sin(s.y) + pz * Math.cos(s.y);
        const y2 = py * Math.cos(s.x) - z1 * Math.sin(s.x), z2 = py * Math.sin(s.x) + z1 * Math.cos(s.x);
        const el = tags.current[i];
        if (!el) return;
        el.style.transform = `translate(-50%,-50%) translate(${x1 * R}px, ${y2 * R}px) scale(${0.62 + (z2 + 1) * 0.3})`;
        el.style.opacity = String(0.22 + (z2 + 1) * 0.39);
        el.style.zIndex = String(Math.round((z2 + 1) * 100));
      });
      raf = requestAnimationFrame(frame);
    };
    frame();
    const move = (e: PointerEvent) => {
      const s = spin.current;
      if (!s.drag) return;
      s.moved += Math.abs(e.movementX) + Math.abs(e.movementY);
      s.vy = e.movementX * 0.005; s.vx = -e.movementY * 0.005;
      s.y += s.vy; s.x += s.vx;
    };
    const up = () => { spin.current.drag = false; };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, [categories]);

  const q = query.trim().toLowerCase();
  const shown = functions.filter((f) => (q ? f.name.toLowerCase().includes(q) : f.category === picked));

  return (
    <div className="invert">
    <section className="section toolkit">
      <Flip text="Batteries included." />
      <p className="lead">{functions.length} functions. Drag the globe, pick a category, or search.</p>
      <div className="split">
        <div
          ref={globe}
          className="globe"
          onPointerDown={() => { spin.current.drag = true; spin.current.moved = 0; }}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") spin.current.hover = true; }}
          onPointerLeave={() => { spin.current.hover = false; }}
        >
          {categories.map((c, i) => (
            <button
              key={c}
              ref={(el) => { tags.current[i] = el; }}
              aria-pressed={!q && picked === c}
              onClick={() => { if (spin.current.moved < 6) { setPicked(c); setQuery(""); } }}
            >
              {c.replace(/-/g, " ")}
            </button>
          ))}
        </div>
        <div className="finder">
          <input type="search" aria-label="Search functions" placeholder="Search all functions" value={query} onChange={(e) => setQuery(e.target.value)} />
          <div className="results" key={q ? "q" : picked}>
            {shown.map((f, i) => (
              <Link key={f.name} href={f.url} prefetch={false} style={{ animationDelay: `${Math.min(i, 40) * 14}ms` }}>{f.name}</Link>
            ))}
            {shown.length === 0 && <p>Nothing by that name. Try a shorter word.</p>}
          </div>
        </div>
      </div>
    </section>
    </div>
  );
}
