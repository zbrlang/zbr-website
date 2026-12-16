"use client";

import { useEffect, useRef } from "react";

export default function Rail({ triggerCount }: { triggerCount: number }) {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const panels = [
    { title: "Rust Core", text: "Blazing fast execution and memory safety.", art: <div className="art bars">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ animationDelay: `${-i * 0.13}s` }} />)}</div> },
    { title: "Hot Reload", text: "Live updates without engine restarts.", art: <div className="art spin">↻</div> },
    { title: "SQLite Native", text: "Native state management with ZsetVar and ZgetVar.", art: <div className="art disks"><i /><i /><i /><i /></div> },
    { title: "In-Process", text: "Code executes directly in the gateway process, no separate server needed.", art: <div className="art rings"><i /><i /><i /><i /></div> },
    { title: "Slash Commands", text: "Slash, prefix, interaction and event commands.", art: <div className="art slash">/</div> },
    { title: "Event Driven", text: `${triggerCount} triggers, from onMessage to onAutomodAction.`, art: <div className="art count">{triggerCount}</div> },
  ];

  useEffect(() => {
    const section = ref.current, strip = track.current;
    if (!section || !strip) return;
    let max = 0;
    const move = () => {
      const x = Math.min(max, Math.max(0, -section.getBoundingClientRect().top));
      strip.style.transform = `translate3d(${-x}px,0,0)`;
    };
    const size = () => {
      max = strip.scrollWidth - window.innerWidth;
      section.style.height = `${max + window.innerHeight}px`;
      move();
    };
    const ro = new ResizeObserver(size);
    ro.observe(strip);
    size();
    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", size);
    return () => { ro.disconnect(); window.removeEventListener("scroll", move); window.removeEventListener("resize", size); };
  }, []);

  return (
    <section ref={ref} className="rail">
      <div className="window">
        <div ref={track} className="strip">
          {panels.map((p) => (
            <article key={p.title}>
              {p.art}
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
